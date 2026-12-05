import {
  Award,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  HeartHandshake,
  Instagram,
  Mail,
  Maximize2,
  MapPin,
  QrCode,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { PIX_COPIA_E_COLA_PAYLOAD, PIX_RANDOM_KEY } from '../../data/developer';
import { getLocalizedDeveloperProfile, useTranslation } from '../../i18n';
import { generatePixQrDataUrl, validatePixPayload } from '../../utils/pix';
import { PixelPortrait } from '../ui/PixelPortrait';

interface DeveloperProfilePanelProps {
  compact?: boolean;
}

export function DeveloperProfilePanel({ compact = false }: DeveloperProfilePanelProps) {
  const { lang, t } = useTranslation();
  const devProfile = useMemo(() => getLocalizedDeveloperProfile(lang), [lang]);

  const [activeTab, setActiveTab] = useState<'about' | 'pix'>('about');
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrExpanded, setQrExpanded] = useState(false);
  const [copiedField, setCopiedField] = useState<'key' | 'payload' | null>(null);

  const pixCheck = validatePixPayload(PIX_COPIA_E_COLA_PAYLOAD, PIX_RANDOM_KEY);

  useEffect(() => {
    let cancelled = false;
    generatePixQrDataUrl(PIX_COPIA_E_COLA_PAYLOAD, 320)
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        // Handled cleanly in UI
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCopy = async (text: string, field: 'key' | 'payload') => {
    soundEngine.playClick();
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((curr) => (curr === field ? null : curr));
    }, 2400);
  };

  return (
    <div className="space-y-6 text-[#F2F2F0] font-product">
      {/* Header Profile Hero */}
      <div
        className={`border border-[#383D42] rounded-lg bg-[#191B1E]/95 ${
          compact ? 'p-5' : 'p-6 sm:p-7'
        } flex flex-col sm:flex-row sm:items-center justify-between gap-5`}
      >
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          {!avatarFailed ? (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#383D42] bg-[#111214] overflow-hidden shrink-0">
              <img
                src={devProfile.avatarUrl}
                alt={devProfile.name}
                referrerPolicy="no-referrer"
                onError={() => setAvatarFailed(true)}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <PixelPortrait
              characterId="pedro-gabriel"
              name={devProfile.name}
              size={72}
              rounded="full"
              className="border-2 border-[#383D42]"
            />
          )}

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-[#F2F2F0] tracking-tight">
                {devProfile.name}
              </h2>
              <span className="text-xs font-mono text-[#B4B7BA]">
                · {t.apps.creator.roleLabel}
              </span>
            </div>
            <p className="text-xs text-[#858A90] inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{devProfile.location}</span>
            </p>
            <p className="text-xs text-[#B4B7BA] leading-relaxed max-w-2xl">
              {devProfile.roleSummary}
            </p>
          </div>
        </div>

        <blockquote className="shrink-0 sm:border-l border-[#383D42] sm:pl-5 text-xs font-editorial text-[#B4B7BA] italic max-w-xs">
          &ldquo;{devProfile.signatureQuote}&rdquo;
        </blockquote>
      </div>

      {/* Section Switcher */}
      <div className="flex items-center gap-4 border-b border-[#383D42]">
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setActiveTab('about');
          }}
          className={`px-2 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'about'
              ? 'border-[#E9EAEC] text-[#F2F2F0]'
              : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
          }`}
        >
          {t.apps.creator.tabAbout}
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setActiveTab('pix');
          }}
          className={`inline-flex items-center gap-1.5 px-2 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'pix'
              ? 'border-[#E9EAEC] text-[#F2F2F0]'
              : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
          }`}
        >
          <HeartHandshake className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
          <span>{t.apps.creator.tabPix}</span>
        </button>
      </div>

      {activeTab === 'about' ? (
        <div className="space-y-6">
          <p className="font-editorial text-sm sm:text-base text-[#B4B7BA] leading-relaxed">
            {devProfile.shortBio}
          </p>

          {/* Recognition + Education — Clean Hairline Split */}
          <div className="bg-[#191B1E]/95 border border-[#383D42] rounded-lg grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#383D42] overflow-hidden">
            <section className="p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F2F2F0]">
                <BookOpen className="w-4 h-4 text-[#E9EAEC]" aria-hidden="true" />
                <span>{t.apps.creator.educationTitle}</span>
              </div>
              <div className="divide-y divide-[#383D42]/60">
                {devProfile.education.map((edu) => (
                  <div key={edu.id} className="py-2.5 first:pt-0 last:pb-0 space-y-0.5">
                    <p className="text-xs font-semibold text-[#F2F2F0]">{edu.title}</p>
                    <p className="text-[11px] text-[#B4B7BA]">
                      {edu.institution} · {edu.period}
                    </p>
                    <p className="text-[11px] font-mono text-[#858A90]">{edu.status}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="divide-y divide-[#383D42]">
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F2F2F0]">
                  <Award className="w-4 h-4 text-[#E9EAEC]" aria-hidden="true" />
                  <span>{t.apps.creator.recognitionTitle}</span>
                </div>
                <p className="text-sm font-semibold text-[#F2F2F0]">
                  {devProfile.recognition.title}
                </p>
                <p className="text-xs text-[#B4B7BA] leading-relaxed">
                  {devProfile.recognition.detail}
                </p>
              </div>

              {/* Verified Links */}
              <div className="p-5 space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-[#F2F2F0]">
                  {t.apps.creator.linksTitle}
                </p>
                <div className="divide-y divide-[#383D42]/60 border border-[#383D42] rounded-md overflow-hidden">
                  {devProfile.links.map((link) => {
                    const Icon =
                      link.kind === 'email'
                        ? Mail
                        : link.kind === 'github'
                          ? FolderGit2
                          : Instagram;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 px-3 py-2.5 hover:bg-[#222529] transition-colors group"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-4 h-4 text-[#E9EAEC] shrink-0" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[#F2F2F0] truncate">
                              {link.label}{' '}
                              <span className="font-mono text-[#858A90] font-normal">
                                · {link.displayValue}
                              </span>
                            </p>
                            {link.note && (
                              <p className="text-[11px] text-[#858A90]">{link.note}</p>
                            )}
                          </div>
                        </div>
                        <ExternalLink
                          className="w-3.5 h-3.5 text-[#858A90] group-hover:text-[#F2F2F0] shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    );
                  })}
                </div>
              </div>
            </section>
          </div>

          {/* Public GitHub Repositories */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#B4B7BA]">
                {t.apps.creator.projectsTitle} (@pedrogabriel18-dev)
              </h3>
              <span className="text-[11px] text-[#858A90]">
                {t.apps.creator.externalLinksBadge}
              </span>
            </div>
            <div className="bg-[#191B1E]/95 border border-[#383D42] rounded-lg grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#383D42] overflow-hidden">
              {devProfile.projects.map((repo, idx) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 flex flex-col justify-between gap-2 hover:bg-[#222529] transition-colors group border-b border-[#383D42]/60 ${
                    idx >= devProfile.projects.length - 2 ? 'sm:border-b-0' : ''
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#F2F2F0] group-hover:underline truncate">
                      {repo.name}
                    </span>
                    <span className="text-[11px] font-mono text-[#B4B7BA] shrink-0">
                      {repo.language}
                    </span>
                  </div>
                  <p className="text-xs text-[#858A90] leading-relaxed">{repo.description}</p>
                </a>
              ))}
            </div>
          </section>

          <p className="text-[11px] text-[#858A90]">
            {devProfile.avatarSourceNote}
          </p>
        </div>
      ) : (
        /* Pix Support Tab */
        <div className="bg-[#191B1E]/95 border border-[#383D42] rounded-lg grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#383D42] items-start overflow-hidden">
          <div className="md:col-span-5 p-6 flex flex-col items-center gap-4">
            <div className="bg-white p-3.5 rounded-md shadow-inner">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="QR Code Pix oficial de Pedro Gabriel"
                  className="w-52 h-52 block"
                />
              ) : (
                <div className="w-52 h-52 flex items-center justify-center text-zinc-800 text-xs font-mono">
                  {t.apps.creator.qrGenerating}
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={!qrDataUrl}
              onClick={() => {
                soundEngine.playClick();
                setQrExpanded(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] cursor-pointer disabled:opacity-40 transition-colors whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
              <span>{t.apps.creator.enlargeQr}</span>
            </button>

            <div className="w-full pt-3 border-t border-[#383D42] text-[11px] font-mono text-[#858A90] space-y-1">
              <div className="flex items-center gap-1.5 text-[#4FA373]">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  {pixCheck.valid
                    ? `${t.apps.creator.crcVerified} (CRC ${pixCheck.crcComputed})`
                    : t.apps.creator.crcFailed}
                </span>
              </div>
              <p className="text-[#858A90]">{t.apps.creator.pixOfflineNote}</p>
            </div>
          </div>

          <div className="md:col-span-7 divide-y divide-[#383D42]">
            <div className="p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#B4B7BA]">
                <QrCode className="w-4 h-4 text-[#E9EAEC]" aria-hidden="true" />
                <span>{t.apps.creator.pixVoluntaryHeader}</span>
              </div>
              <h3 className="text-base font-display font-semibold text-[#F2F2F0]">
                {t.apps.creator.pixFreeHeadline}
              </h3>
              <p className="text-xs text-[#B4B7BA] leading-relaxed">
                {t.apps.creator.pixBody1}{' '}
                <strong className="text-[#F2F2F0]">Pedro Gabriel</strong>, {t.apps.creator.pixBody2}
              </p>
              <p className="text-[11px] text-[#858A90] leading-relaxed">
                {t.apps.creator.pixDisclaimer}
              </p>
            </div>

            {/* Copy Random Key */}
            <div className="p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#F2F2F0]">
                  {t.apps.creator.pixUuidLabel}
                </span>
                <span className="text-[11px] font-mono text-[#858A90]">
                  {t.apps.creator.pixStandardLabel}
                </span>
              </div>
              <div className="bg-[#111214] border border-[#383D42] rounded-sm px-3 py-2 font-mono text-xs text-[#F2F2F0] break-all select-all">
                {PIX_RANDOM_KEY}
              </div>
              <button
                type="button"
                onClick={() => void handleCopy(PIX_RANDOM_KEY, 'key')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
              >
                {copiedField === 'key' ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.apps.creator.pixCopiedKeyBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.apps.creator.pixCopyKeyBtn}</span>
                  </>
                )}
              </button>
            </div>

            {/* Copy Full Copia e Cola Payload */}
            <div className="p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#F2F2F0]">
                  {t.apps.creator.pixPayloadTitle}
                </span>
                <span className="text-[11px] font-mono tabular-nums text-[#858A90]">
                  {PIX_COPIA_E_COLA_PAYLOAD.length} chars
                </span>
              </div>
              <div className="bg-[#111214] border border-[#383D42] rounded-sm px-3 py-2 font-mono text-[11px] text-[#B4B7BA] break-all select-all max-h-20 overflow-y-auto">
                {PIX_COPIA_E_COLA_PAYLOAD}
              </div>
              <button
                type="button"
                onClick={() => void handleCopy(PIX_COPIA_E_COLA_PAYLOAD, 'payload')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#383D42] hover:bg-[#222529] text-[#F2F2F0] text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
              >
                {copiedField === 'payload' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#4FA373]" aria-hidden="true" />
                    <span>{t.apps.creator.pixCopiedPayloadBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.apps.creator.pixCopyPayloadBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enlarged QR Code Modal */}
      {qrExpanded && qrDataUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111214]/88 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.apps.creator.enlargeQr}
          onClick={() => setQrExpanded(false)}
        >
          <div
            className="bg-[#191B1E] border border-[#383D42] rounded-lg p-6 max-w-sm w-full space-y-4 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-[#B4B7BA]">Pix · Pedro Gabriel</span>
              <button
                type="button"
                onClick={() => setQrExpanded(false)}
                aria-label={t.apps.creator.closeQr}
                className="p-1.5 rounded-sm text-[#858A90] hover:text-[#F2F2F0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-4 inline-block rounded-md">
              <img
                src={qrDataUrl}
                alt="QR Code Pix ampliado de Pedro Gabriel"
                className="w-64 h-64 block"
              />
            </div>
            <p className="text-xs text-[#858A90]">{t.apps.creator.qrScanHint}</p>
          </div>
        </div>
      )}
    </div>
  );
}
