import { CAMPAIGN_CASES } from '../data/cases';
import {
  getLocalizedPersonalChats,
  getLocalizedPersonalSocial,
  localizeCase,
} from '../i18n';
import type {
  CaseDefinition,
  CompletedCaseReport,
  GameLanguage,
  PhoneContactItem,
  PlayerProfile,
} from '../types/game';

interface DerivePhoneContactsParams {
  lang: GameLanguage;
  playerProfile: PlayerProfile;
  triggeredEventIds: string[];
  reports: Record<string, CompletedCaseReport>;
  caseDef?: CaseDefinition | null;
}

export function derivePhoneContacts({
  lang,
  playerProfile,
  triggeredEventIds,
  reports,
  caseDef,
}: DerivePhoneContactsParams): PhoneContactItem[] {
  const contacts: PhoneContactItem[] = [];
  const seenKeys = new Set<string>();

  const addContact = (item: PhoneContactItem) => {
    const key = `${item.name.toLowerCase()}::${(item.handle ?? '').toLowerCase()}`;
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    contacts.push(item);
  };

  if (caseDef) {
    const localized = localizeCase(caseDef, lang, playerProfile.displayName);
    const threads = localized.messagesData ?? [];
    const socialProfiles = localized.socialData ?? [];
    for (const ch of localized.characters) {
      if (ch.id === 'rafael-costa') continue;
      const matchingThread = threads.find(
        (th) =>
          th.characterId === ch.id ||
          th.contactName.toLowerCase().includes(ch.name.toLowerCase())
      );
      const matchingSocial = socialProfiles.find(
        (sp) =>
          sp.characterId === ch.id ||
          (ch.handle && sp.handle.toLowerCase() === ch.handle.toLowerCase())
      );
      addContact({
        id: `case-char-${ch.id}`,
        name: ch.name,
        subtitle: ch.role,
        handle: ch.handle ?? matchingSocial?.handle ?? matchingThread?.contactHandle,
        phoneNumber: ch.phoneNumber,
        verificationNote: ch.phoneVerificationNote,
        characterId: ch.id,
        avatarImage: ch.avatarImage ?? matchingThread?.avatarImage ?? matchingSocial?.avatarImage,
        chatId: matchingThread?.id,
        socialProfileId: matchingSocial?.id,
        evidenceId: ch.phoneEvidenceId,
        inspectTarget: ch.phoneInspectQuery,
        bio: ch.personality,
        source: 'case',
      });
    }
    return contacts;
  }

  // 1. Unlocked Free Roam chats
  const personalChats = getLocalizedPersonalChats(
    lang,
    playerProfile.displayName,
    playerProfile.handle
  ).filter(
    (th) =>
      !th.unlockConditionEventId || triggeredEventIds.includes(th.unlockConditionEventId)
  );

  for (const thread of personalChats) {
    addContact({
      id: `chat-contact-${thread.id}`,
      name: thread.contactName,
      subtitle: thread.contactSubtitle,
      handle: thread.contactHandle,
      characterId: thread.characterId ?? thread.id,
      avatarImage: thread.avatarImage,
      chatId: thread.id,
      source: 'chat',
    });
  }

  // 2. Social profiles (excluding player's own profile)
  const socialProfiles = getLocalizedPersonalSocial(
    lang,
    playerProfile.displayName,
    playerProfile.handle,
    playerProfile.bio
  );
  for (const sp of socialProfiles) {
    if (sp.id === 'social-player-self') continue;
    addContact({
      id: `social-contact-${sp.id}`,
      name: sp.displayName,
      subtitle: sp.location ?? sp.accountCreated,
      handle: sp.handle,
      characterId: sp.characterId ?? sp.id,
      avatarImage: sp.avatarImage,
      socialProfileId: sp.id,
      location: sp.location,
      bio: sp.bio,
      source: 'social',
    });
  }

  // 3. Reputable contacts met through completed campaign cases
  for (const baseCase of CAMPAIGN_CASES) {
    if (!reports[baseCase.id]) continue;
    const locCase = localizeCase(baseCase, lang, playerProfile.displayName);
    const caller = locCase.characters.find((c) => c.id === locCase.callerCharacterId);
    if (caller && caller.id !== 'rafael-costa') {
      addContact({
        id: `solved-caller-${caller.id}`,
        name: caller.name,
        subtitle: caller.role,
        characterId: caller.id,
        bio: caller.personality,
        source: 'case',
      });
    }
  }

  return contacts;
}
