import {
  Check,
  ChevronLeft,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { derivePhoneContacts } from '../../../engine/phoneContacts';
import { useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition } from '../../../types/game';
import { PixelPortrait } from '../../ui/PixelPortrait';

interface PhoneContactsAppProps {
  caseDef?: CaseDefinition | null;
}

export function PhoneContactsApp({ caseDef }: PhoneContactsAppProps) {
  const { lang, t } = useTranslation();
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const reports = useGameStore((s) => s.reports);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const selectedContactId = useGameStore((s) => s.phoneState.selectedContactId);
  const selectPhoneContact = useGameStore((s) => s.selectPhoneContact);
  const openPhoneChat = useGameStore((s) => s.openPhoneChat);
  const openPhoneApp = useGameStore((s) => s.openPhoneApp);
  const openPhoneSocialProfile = useGameStore((s) => s.openPhoneSocialProfile);
  const inspectPhoneContact = useGameStore((s) => s.inspectPhoneContact);
  const sendToTool = useGameStore((s) => s.sendToTool);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);

  const [query, setQuery] = useState('');

  const contacts = derivePhoneContacts({
    lang,
    playerProfile,
    triggeredEventIds,
    reports,
    caseDef,
  });

  const q = query.trim().toLowerCase();
  const filtered = q
    ? contacts.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.subtitle.toLowerCase().includes(q) ||
          (c.handle?.toLowerCase().includes(q) ?? false) ||
          (c.phoneNumber?.toLowerCase().includes(q) ?? false)
      )
    : contacts;

  const selected = selectedContactId
    ? contacts.find((c) => c.id === selectedContactId) ?? null
    : null;

  const isCaseMode = Boolean(caseDef && activeInvestigation);
  const inspectedContacts = activeInvestigation?.inspectedPhoneContactIds ?? [];

  const sourceLabel = (source: 'chat' | 'case' | 'social') => {
    if (source === 'chat') return t.phone.contacts.sourceChat;
    if (source === 'case') return t.phone.contacts.sourceCase;
    return t.phone.contacts.sourceSocial;
  };

  if (selected) {
    const contactMatchKey = selected.characterId ?? selected.id;
    const isContactVerified =
      inspectedContacts.includes(selected.id) || inspectedContacts.includes(contactMatchKey);

    return (
      <div className="h-full flex flex-col bg-[#111214]">
        <div className="shrink-0 px-3 py-2.5 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between">
          <button
            type="button"
            onClick={() => selectPhoneContact(null)}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.phone.backBtn}</span>
          </button>
          <span className="text-[10px] font-mono text-[#858A90]">
            {sourceLabel(selected.source)}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
          <div className="rounded-xl bg-[#191B1E] border border-[#383D42] p-3 flex items-center gap-3">
            <PixelPortrait
              characterId={selected.characterId ?? selected.id}
              name={selected.name}
              imageUrl={selected.avatarImage}
              size={52}
              rounded="full"
            />
            <div className="min-w-0">
              <h3 className="font-display text-sm font-bold text-[#F2F2F0]">{selected.name}</h3>
              <p className="text-xs text-[#858A90]">{selected.subtitle}</p>
              {selected.handle && (
                <p className="text-[11px] font-mono text-[#B4B7BA] mt-0.5">
                  {selected.handle}
                </p>
              )}
            </div>
          </div>

          {(selected.phoneNumber || selected.verificationNote) && (
            <div className="rounded-xl bg-[#191B1E] border border-[#383D42] divide-y divide-[#383D42]/60 text-xs overflow-hidden">
              {selected.phoneNumber && (
                <div className="p-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#858A90]">
                    <Phone className="w-3 h-3" aria-hidden="true" />
                    <span>{t.phone.contacts.phoneLabel}</span>
                  </span>
                  <span className="font-mono text-[11.5px] tabular-nums text-[#F2F2F0]">
                    {selected.phoneNumber}
                  </span>
                </div>
              )}
              {selected.verificationNote && (
                <div className="p-3 space-y-0.5">
                  <p className="inline-flex items-center gap-1 text-[10.5px] font-mono text-[#B4B7BA]">
                    <ShieldCheck className="w-3 h-3 text-[#6B94B8]" aria-hidden="true" />
                    <span>{t.phone.contacts.verificationLabel}</span>
                  </p>
                  <p className="text-[11px] text-[#B4B7BA] leading-relaxed">
                    {selected.verificationNote}
                  </p>
                </div>
              )}
            </div>
          )}

          {selected.bio && (
            <div className="p-3 rounded-xl bg-[#191B1E] border border-[#383D42] text-xs text-[#B4B7BA] leading-relaxed">
              {selected.bio}
            </div>
          )}

          <div className="space-y-2">
            {isCaseMode && (selected.verificationNote || selected.evidenceId || selected.phoneNumber) && (
              <button
                type="button"
                onClick={() => inspectPhoneContact(contactMatchKey, selected.evidenceId)}
                className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors border ${
                  isContactVerified
                    ? 'bg-[#4FA373]/18 border-[#4FA373]/35 text-[#4FA373]'
                    : 'bg-[#292D32] hover:bg-[#383D42] border-[#4A5058] text-[#F2F2F0]'
                }`}
              >
                {isContactVerified ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>
                  {isContactVerified
                    ? t.phone.contacts.contactVerified
                    : t.phone.contacts.inspectContact}
                </span>
              </button>
            )}

            {isCaseMode && selected.inspectTarget && (
              <button
                type="button"
                onClick={() => {
                  inspectPhoneContact(contactMatchKey);
                  sendToTool(selected.inspectTarget!.tool, selected.inspectTarget!.query);
                  setPhoneOpen(false);
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-medium text-[#F2F2F0] cursor-pointer"
              >
                <Wrench className="w-3.5 h-3.5 text-[#B4B7BA]" aria-hidden="true" />
                <span>{t.phone.contacts.verifyInTools}</span>
              </button>
            )}

            {selected.socialProfileId && (
              <button
                type="button"
                onClick={() => openPhoneSocialProfile(selected.socialProfileId!)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-xs font-medium text-[#F2F2F0] cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-[#6B94B8]" aria-hidden="true" />
                <span>{t.phone.contacts.openSocial}</span>
              </button>
            )}

            {selected.phoneNumber && (
              <button
                type="button"
                onClick={() => {
                  soundEngine.playPhoneDial();
                  openPhoneApp('calls');
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#4FA373]/18 hover:bg-[#4FA373]/28 border border-[#4FA373]/35 text-xs font-medium text-[#4FA373] cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.phone.calls.callAction}</span>
              </button>
            )}

            {selected.chatId ? (
              <button
                type="button"
                onClick={() => openPhoneChat(selected.chatId!)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-semibold cursor-pointer bg-[#E9EAEC] hover:bg-white text-[#17191C] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.phone.contacts.openChat}</span>
              </button>
            ) : (
              <p className="text-[11px] text-[#858A90] font-mono text-center py-2 border border-[#383D42] rounded-lg">
                {t.phone.contacts.noChatLinked}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#111214]">
      <div className="p-2.5 border-b border-[#383D42] bg-[#191B1E]">
        <div className="relative">
          <Search
            className="w-3.5 h-3.5 text-[#858A90] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.phone.contacts.searchPlaceholder}
            className="w-full bg-[#111214] border border-[#383D42] rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-[#F2F2F0] placeholder:text-[#858A90] focus:outline-none focus:border-[#E9EAEC]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-[#383D42]/60">
        {filtered.length === 0 ? (
          <p className="p-6 text-center text-xs text-[#858A90]">{t.phone.contacts.empty}</p>
        ) : (
          filtered.map((contact) => (
            <button
              key={contact.id}
              type="button"
              onClick={() => selectPhoneContact(contact.id)}
              className="w-full text-left px-3.5 py-2.5 hover:bg-[#191B1E]/60 transition-colors flex items-center gap-3 cursor-pointer"
            >
              <PixelPortrait
                characterId={contact.characterId ?? contact.id}
                name={contact.name}
                imageUrl={contact.avatarImage}
                size={36}
                rounded="full"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#F2F2F0] truncate">{contact.name}</p>
                <p className="text-[11px] text-[#858A90] truncate">
                  {contact.phoneNumber
                    ? `${contact.phoneNumber} · ${contact.subtitle}`
                    : contact.handle
                      ? `${contact.handle} · ${contact.subtitle}`
                      : contact.subtitle}
                </p>
              </div>
              {contact.chatId && (
                <MessageSquare className="w-3.5 h-3.5 text-[#4FA373] shrink-0" aria-hidden="true" />
              )}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
