import {
  BadgeCheck,
  Calendar,
  Check,
  ExternalLink,
  Heart,
  MapPin,
  MessageCircle,
  Search,
  Wrench,
} from 'lucide-react';
import { getLocalizedPersonalSocial, localizeCase, useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition } from '../../../types/game';
import { PixelPortrait } from '../../ui/PixelPortrait';

interface PhoneSocialAppProps {
  caseDef?: CaseDefinition | null;
}

export function PhoneSocialApp({ caseDef }: PhoneSocialAppProps) {
  const { lang, t } = useTranslation();
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const activeSocialProfileId = useGameStore((s) => s.phoneState.activeSocialProfileId);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const openPhoneSocialProfile = useGameStore((s) => s.openPhoneSocialProfile);
  const navigatePhoneBrowser = useGameStore((s) => s.navigatePhoneBrowser);
  const inspectEvidence = useGameStore((s) => s.inspectEvidence);
  const sendToTool = useGameStore((s) => s.sendToTool);
  const openWindow = useGameStore((s) => s.openWindow);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);

  const isCaseMode = Boolean(caseDef && activeInvestigation);
  const localizedCase = caseDef ? localizeCase(caseDef, lang, playerProfile.displayName) : null;

  const profiles = isCaseMode
    ? localizedCase?.socialData ?? []
    : getLocalizedPersonalSocial(
        lang,
        playerProfile.displayName,
        playerProfile.handle,
        playerProfile.bio,
        playerAvatarDataUrl
      );

  const profile =
    profiles.find((p) => p.id === activeSocialProfileId) ?? profiles[0] ?? null;

  const discoveredIds = activeInvestigation?.discoveredEvidenceIds ?? [];

  if (!profile) {
    return (
      <div className="h-full flex items-center justify-center bg-[#111214] p-6 text-center">
        <p className="text-xs text-[#858A90]">{t.phone.social.empty}</p>
      </div>
    );
  }

  const visiblePosts = profile.posts.filter(
    (p) => !p.unlockConditionEventId || triggeredEventIds.includes(p.unlockConditionEventId)
  );

  const renderInspectBtn = (evidenceId?: string) => {
    if (!isCaseMode || !evidenceId) return null;
    const done = discoveredIds.includes(evidenceId);
    return (
      <button
        type="button"
        onClick={() => inspectEvidence(evidenceId, true)}
        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer border ${
          done
            ? 'bg-[#4FA373]/18 border-[#4FA373]/35 text-[#4FA373]'
            : 'bg-[#292D32] hover:bg-[#383D42] border-[#4A5058] text-[#F2F2F0]'
        }`}
      >
        {done ? (
          <Check className="w-3 h-3" aria-hidden="true" />
        ) : (
          <Search className="w-3 h-3" aria-hidden="true" />
        )}
        <span>{done ? t.phone.social.clueRecorded : t.phone.social.inspectClue}</span>
      </button>
    );
  };

  return (
    <div className="h-full flex flex-col bg-[#111214]">
      {/* Profile Switcher + PC shortcut */}
      <div className="shrink-0 px-2.5 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 overflow-x-auto min-w-0">
          {profiles.map((p) => {
            const active = p.id === profile.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => openPhoneSocialProfile(p.id)}
                className={`px-2.5 py-2 text-[11px] font-medium border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'border-[#E9EAEC] text-[#F2F2F0] font-semibold'
                    : 'border-transparent text-[#858A90] hover:text-[#B4B7BA]'
                }`}
              >
                {p.displayName}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            openWindow('social');
            setPhoneOpen(false);
          }}
          title={t.phone.social.openOnDesktop}
          className="px-2 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[10px] font-mono text-[#B4B7BA] cursor-pointer shrink-0 my-1.5"
        >
          PC
        </button>
      </div>

      {/* Scrollable Profile + Feed */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        <section className="rounded-xl bg-[#191B1E] border border-[#383D42] overflow-hidden">
          <div
            className="h-9 w-full border-b border-[#383D42]"
            style={{
              background: profile.verifiedBadge
                ? 'linear-gradient(90deg, rgba(107,148,184,0.18), rgba(25,27,30,0.95))'
                : 'linear-gradient(90deg, rgba(180,183,186,0.14), rgba(25,27,30,0.95))',
            }}
            aria-hidden="true"
          />
          <div className="p-3 -mt-5 space-y-2.5">
            <div className="flex items-end gap-2.5">
              <div className="p-0.5 bg-[#191B1E] rounded-full border border-[#383D42] shrink-0">
                <PixelPortrait
                  characterId={profile.characterId ?? profile.id}
                  name={profile.displayName}
                  imageUrl={profile.avatarImage}
                  size={44}
                  rounded="full"
                />
              </div>
              <div className="min-w-0 flex-1 pt-3">
              <div className="flex items-center gap-1">
                <h3 className="font-display text-xs font-bold text-[#F2F2F0] truncate">
                  {profile.displayName}
                </h3>
                {profile.verifiedBadge && (
                  <BadgeCheck className="w-3.5 h-3.5 text-[#6B94B8] shrink-0" aria-hidden="true" />
                )}
              </div>
              <p className="text-[11px] font-mono text-[#B4B7BA] truncate">
                {profile.handle}
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] text-[#858A90] mt-1 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  <span>{profile.accountCreated}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {profile.followers} {t.phone.social.followersLabel.toLowerCase()}
                </span>
              </div>
              {profile.location && (
                <p className="inline-flex items-center gap-1 text-[10px] text-[#858A90] mt-0.5">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{profile.location}</span>
                </p>
              )}
            </div>
          </div>

          <p className="text-[11.5px] text-[#B4B7BA] leading-relaxed">{profile.bio}</p>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {renderInspectBtn(profile.headerEvidenceId)}
            {profile.bioEvidenceId &&
              profile.bioEvidenceId !== profile.headerEvidenceId &&
              renderInspectBtn(profile.bioEvidenceId)}

            {isCaseMode && profile.handle && (
              <button
                type="button"
                onClick={() => {
                  sendToTool('identity', profile.handle);
                  setPhoneOpen(false);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] font-medium text-[#F2F2F0] cursor-pointer"
              >
                <Wrench className="w-3 h-3 text-[#B4B7BA]" aria-hidden="true" />
                <span>{t.phone.social.verifyHandle}</span>
              </button>
            )}

            {profile.websiteUrl && (
              <button
                type="button"
                onClick={() => navigatePhoneBrowser(profile.websiteUrl)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#6B94B8]/15 hover:bg-[#6B94B8]/25 border border-[#6B94B8]/30 text-[11px] font-mono text-[#F2F2F0] cursor-pointer"
              >
                <ExternalLink className="w-3 h-3 text-[#6B94B8]" aria-hidden="true" />
                <span>{t.phone.social.visitLink}</span>
              </button>
            )}
          </div>
          </div>
        </section>

        {/* Posts */}
        <div className="bg-[#191B1E] border border-[#383D42] rounded-xl divide-y divide-[#383D42]/60 overflow-hidden">
          {visiblePosts.map((post) => (
            <article key={post.id} className="p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-[10px] text-[#858A90]">
                <span className="font-semibold text-[#F2F2F0]">{profile.displayName}</span>
                <span className="font-mono tabular-nums">{post.timestamp}</span>
              </div>

              <p className="text-xs text-[#F2F2F0] leading-relaxed whitespace-pre-line">
                {post.caption}
              </p>

              <div className="flex items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-3 text-[10px] font-mono tabular-nums text-[#858A90]">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3 h-3" aria-hidden="true" />
                    {post.likes}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" aria-hidden="true" />
                    {post.commentsCount}
                  </span>
                </div>
                {renderInspectBtn(post.evidenceId)}
              </div>

              {post.comments.length > 0 && (
                <div className="pt-2 border-t border-[#383D42]/60 space-y-2">
                  {post.comments.map((cm) => (
                    <div key={cm.id} className="space-y-1">
                      <p className="text-[11px] text-[#B4B7BA] leading-snug">
                        <span className="font-semibold text-[#F2F2F0]">{cm.author}</span>{' '}
                        <span className="font-mono text-[10px] text-[#858A90]">{cm.handle}</span>{' '}
                        {cm.text}
                      </p>
                      {cm.evidenceId && renderInspectBtn(cm.evidenceId)}
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
