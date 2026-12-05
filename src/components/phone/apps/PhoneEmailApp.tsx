import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  ExternalLink,
  Mail,
  Paperclip,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../../audio/soundEngine';
import { getLocalizedPersonalEmails, localizeCase, useTranslation } from '../../../i18n';
import { useGameStore } from '../../../store/useGameStore';
import type { CaseDefinition } from '../../../types/game';
import { PixelPortrait } from '../../ui/PixelPortrait';

interface PhoneEmailAppProps {
  caseDef?: CaseDefinition | null;
}

export function PhoneEmailApp({ caseDef }: PhoneEmailAppProps) {
  const { lang, t } = useTranslation();
  const playerProfile = useGameStore((s) => s.playerProfile);
  const triggeredEventIds = useGameStore((s) => s.worldState.triggeredEventIds);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const setActiveEmail = useGameStore((s) => s.setActiveEmail);
  const markEmailHeadersViewed = useGameStore((s) => s.markEmailHeadersViewed);
  const inspectEvidence = useGameStore((s) => s.inspectEvidence);
  const navigatePhoneBrowser = useGameStore((s) => s.navigatePhoneBrowser);
  const openWindow = useGameStore((s) => s.openWindow);
  const setPhoneOpen = useGameStore((s) => s.setPhoneOpen);

  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);
  const [showHeaders, setShowHeaders] = useState(false);

  const isCaseMode = Boolean(caseDef && activeInvestigation);
  const emails = useMemo(() => {
    if (isCaseMode && caseDef) {
      return localizeCase(caseDef, lang, playerProfile.displayName).emailData ?? [];
    }
    return getLocalizedPersonalEmails(lang, playerProfile.displayName, playerProfile.handle).filter(
      (em) =>
        !em.unlockConditionEventId || triggeredEventIds.includes(em.unlockConditionEventId)
    );
  }, [isCaseMode, caseDef, lang, playerProfile.displayName, playerProfile.handle, triggeredEventIds]);

  const discoveredIds = activeInvestigation?.discoveredEvidenceIds ?? [];
  const activeEmail = selectedEmailId ? emails.find((e) => e.id === selectedEmailId) ?? null : null;

  if (activeEmail) {
    const headerEvId = activeEmail.headerEvidenceId;
    const headerInspected = headerEvId ? discoveredIds.includes(headerEvId) : false;
    return (
      <div className="h-full flex flex-col bg-[#111214]">
        <div className="shrink-0 px-3 py-2.5 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playPhoneTap();
              setSelectedEmailId(null);
              setShowHeaders(false);
            }}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.phone.backBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveEmail(activeEmail.id);
              openWindow('email');
              setPhoneOpen(false);
            }}
            className="text-[10px] font-mono px-2 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[#B4B7BA] cursor-pointer"
          >
            PC
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
          <h3 className="font-display text-sm font-bold text-[#F2F2F0] leading-snug">
            {activeEmail.subject}
          </h3>

          <div className="rounded-xl bg-[#191B1E] border border-[#383D42] p-3 space-y-2">
            <div className="flex items-start gap-2.5">
              <PixelPortrait
                characterId={activeEmail.characterId ?? activeEmail.fromAddress}
                name={activeEmail.fromName}
                size={32}
                rounded="full"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#F2F2F0] truncate">
                  {activeEmail.fromName}
                </p>
                <p className="text-[10.5px] font-mono text-[#858A90] truncate">
                  {activeEmail.fromAddress}
                </p>
                <p className="text-[10px] font-mono text-[#858A90] tabular-nums mt-0.5">
                  {activeEmail.timestamp}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[10.5px] font-mono pt-1 border-t border-[#383D42]/60">
              <span
                className={`inline-flex items-center gap-1 ${
                  activeEmail.spfStatus === 'PASS' ? 'text-[#4FA373]' : 'text-[#E05252]'
                }`}
              >
                {activeEmail.spfStatus === 'PASS' ? (
                  <ShieldCheck className="w-3 h-3" />
                ) : (
                  <ShieldAlert className="w-3 h-3" />
                )}
                SPF: {activeEmail.spfStatus}
              </span>
              <span aria-hidden="true" className="text-[#858A90]">·</span>
              <span className={activeEmail.dkimStatus === 'PASS' ? 'text-[#4FA373]' : 'text-[#E05252]'}>
                DKIM: {activeEmail.dkimStatus}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playPhoneTap();
                setShowHeaders((prev) => {
                  const next = !prev;
                  if (next) markEmailHeadersViewed(activeEmail.id);
                  return next;
                });
              }}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B94B8] hover:text-[#F2F2F0] cursor-pointer"
            >
              {showHeaders ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              <span>{t.apps.email.headersToggle}</span>
            </button>

            {showHeaders && (
              <div className="rounded-lg bg-[#111214] border border-[#383D42] p-2.5 space-y-1 text-[10px] font-mono text-[#B4B7BA] break-all">
                <p>
                  <span className="text-[#858A90]">Reply-To: </span>
                  {activeEmail.replyTo ?? activeEmail.fromAddress}
                </p>
                <p>
                  <span className="text-[#858A90]">Return-Path: </span>
                  {activeEmail.returnPath ?? activeEmail.fromAddress}
                </p>
              </div>
            )}

            {isCaseMode && headerEvId && (
              <button
                type="button"
                onClick={() => inspectEvidence(headerEvId, true)}
                className={`w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-[11px] font-semibold cursor-pointer border ${
                  headerInspected
                    ? 'bg-[#4FA373]/18 border-[#4FA373]/35 text-[#4FA373]'
                    : 'bg-[#292D32] hover:bg-[#383D42] border-[#4A5058] text-[#F2F2F0]'
                }`}
              >
                {headerInspected ? <Check className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
                <span>
                  {headerInspected ? t.phone.messages.clueRecorded : t.apps.email.inspectHeaderBtn}
                </span>
              </button>
            )}
          </div>

          <div className="rounded-xl bg-[#191B1E] border border-[#383D42] p-3.5 space-y-2.5 text-xs text-[#B4B7BA] leading-relaxed">
            {activeEmail.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}

            {activeEmail.ctaButton && (
              <button
                type="button"
                onClick={() => navigatePhoneBrowser(activeEmail.ctaButton!.targetUrl)}
                className="w-full mt-1 py-2 px-3 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{activeEmail.ctaButton.label}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {activeEmail.attachments && activeEmail.attachments.length > 0 && (
            <div className="space-y-1.5">
              {activeEmail.attachments.map((att) => (
                <button
                  key={att.filename}
                  type="button"
                  disabled={!isCaseMode || !att.evidenceId}
                  onClick={() => isCaseMode && att.evidenceId && inspectEvidence(att.evidenceId, true)}
                  className="w-full text-left p-2.5 rounded-lg bg-[#191B1E] border border-[#383D42] hover:border-[#4A5058] disabled:opacity-80 disabled:cursor-default flex items-center justify-between gap-2 text-xs font-mono text-[#B4B7BA] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5 truncate">
                    <Paperclip className="w-3.5 h-3.5 text-[#858A90] shrink-0" />
                    <span className="truncate">{att.filename}</span>
                  </span>
                  <span className="text-[10px] text-[#858A90] shrink-0">{att.size}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#111214]">
      <div className="shrink-0 px-3.5 py-2.5 border-b border-[#383D42] bg-[#191B1E] flex items-center justify-between text-[11px] font-mono text-[#858A90]">
        <span className="inline-flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5 text-[#6B94B8]" aria-hidden="true" />
          <span>{t.phone.email.title}</span>
        </span>
        <span className="tabular-nums">{emails.length}</span>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-[#383D42]/60">
        {emails.length === 0 ? (
          <p className="p-6 text-center text-xs text-[#858A90]">{t.apps.email.noEmails}</p>
        ) : (
          emails.map((em) => (
            <button
              key={em.id}
              type="button"
              onClick={() => {
                soundEngine.playPhoneTap();
                setSelectedEmailId(em.id);
                setActiveEmail(em.id);
              }}
              className="w-full text-left px-3.5 py-3 hover:bg-[#191B1E]/60 transition-colors flex items-start gap-2.5 cursor-pointer"
            >
              <PixelPortrait
                characterId={em.characterId ?? em.fromAddress}
                name={em.fromName}
                size={34}
                rounded="full"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F2F2F0] truncate">
                    {em.fromName}
                  </span>
                  <span className="text-[10px] font-mono tabular-nums text-[#858A90] shrink-0">
                    {em.timestamp}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-[#B4B7BA] truncate mt-0.5">
                  {em.subject}
                </p>
                <p className="text-[10.5px] text-[#858A90] truncate mt-0.5">{em.preview}</p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
