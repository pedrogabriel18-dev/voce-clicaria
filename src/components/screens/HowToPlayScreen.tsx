import { ArrowLeft, Compass, Keyboard } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { OfficeScene25D } from '../scene/OfficeScene25D';
import { AppIcon } from '../ui/AppIcon';
import { BrandMark } from '../ui/BrandMark';

export function HowToPlayScreen() {
  const returnScreenAfterGuide = useGameStore((s) => s.returnScreenAfterGuide);
  const setScreen = useGameStore((s) => s.setScreen);
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const hasCompletedTutorial = useGameStore((s) => s.hasCompletedTutorial);
  const startTutorial = useGameStore((s) => s.startTutorial);
  const { lang, t } = useTranslation();

  const handleBack = () => {
    soundEngine.playClick();
    if (returnScreenAfterGuide === 'WORKBENCH' && activeInvestigation) {
      setScreen('WORKBENCH');
    } else {
      setScreen('TITLE');
    }
  };

  const shortcuts =
    lang === 'en'
      ? [
          { key: '1–5', label: 'Open apps' },
          { key: 'N', label: 'Notebook' },
          { key: 'P', label: 'Phone' },
          { key: 'D / F / E', label: 'Dossier · Tools · Clues' },
          { key: 'ESC', label: 'Pause / Close' },
          { key: '↑↓ Enter', label: 'Menu' },
        ]
      : [
          { key: '1–5', label: 'Abrir apps' },
          { key: 'N', label: 'Caderno' },
          { key: 'P', label: 'Celular' },
          { key: 'D / F / E', label: 'Dossiê · Ferram. · Pistas' },
          { key: 'ESC', label: 'Pausa / Fechar' },
          { key: '↑↓ Enter', label: 'Menu' },
        ];

  return (
    <div className="relative min-h-screen w-full bg-[#111214] text-[#F2F2F0] flex flex-col overflow-x-hidden">
      <OfficeScene25D mode="menu" monitorLit={false} />

      <header className="relative z-10 border-b border-[#383D42] bg-[#191B1E]/94 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 py-3.5 flex items-center justify-between gap-4">
          <BrandMark size="sm" />
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {returnScreenAfterGuide === 'WORKBENCH' && activeInvestigation
                ? t.guide.backToWorkbenchBtn
                : t.guide.backBtn}
            </span>
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 lg:px-10 py-10 space-y-10">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#383D42] pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#858A90]">
              {t.guide.manualTagline}
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#F2F2F0] tracking-[-0.025em] text-balance">
              {t.guide.title}
            </h1>
            <p className="font-editorial text-base text-[#B4B7BA] leading-relaxed">
              {t.guide.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.startAmbience();
              soundEngine.playClick();
              startTutorial(false);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-xs"
          >
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>{hasCompletedTutorial ? t.menu.replayTutorialBtn : t.menu.playTutorialBtn}</span>
          </button>
        </div>

        {/* 4-Step Field Method — Connected Workflow Diagram */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.guide.sections.map((section, idx) => (
            <div
              key={idx}
              className="relative bg-[#191B1E]/95 border border-[#383D42] rounded-sm p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm bg-[#E9EAEC] text-[#17191C] font-mono text-xs font-bold tabular-nums">
                  0{idx + 1}
                </span>
                {idx < t.guide.sections.length - 1 && (
                  <span className="hidden lg:inline font-mono text-xs text-[#858A90]" aria-hidden="true">
                    ──▶
                  </span>
                )}
              </div>
              <h2 className="font-display font-semibold text-base text-[#F2F2F0]">
                {section.title}
              </h2>
              <p className="text-xs text-[#B4B7BA] leading-relaxed">{section.body}</p>
            </div>
          ))}
        </section>

        {/* Simulated OS Apps & Tools */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 border-t border-[#383D42] pt-8">
          <div className="space-y-4">
            <h2 className="font-display font-semibold text-xl text-[#F2F2F0] border-b border-[#383D42] pb-2.5">
              {t.desktop.launcherTitle}
            </h2>
            <ul className="divide-y divide-[#383D42]/60 text-xs text-[#B4B7BA]">
              <li className="py-3 flex items-start gap-3">
                <AppIcon id="messages" size="md" />
                <span>
                  <strong className="text-[#F2F2F0]">{t.appNames.messages}:</strong>{' '}
                  {lang === 'en'
                    ? 'forwarded chats, urgent requests, and links shared by friends or family.'
                    : 'conversas encaminhadas, pedidos urgentes e links recebidos por conhecidos.'}
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <AppIcon id="email" size="md" />
                <span>
                  <strong className="text-[#F2F2F0]">{t.appNames.email}:</strong>{' '}
                  {lang === 'en'
                    ? 'emails with expandable technical headers (Reply-To, Return-Path, SPF, and DKIM).'
                    : 'e-mails com cabeçalhos completos (Reply-To, Return-Path, SPF e DKIM).'}
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <AppIcon id="browser" size="md" />
                <span>
                  <strong className="text-[#F2F2F0]">{t.appNames.browser}:</strong>{' '}
                  {lang === 'en'
                    ? 'multi-tab browsing, history popover, and AchaTudo Search (achatudo.example) to check official domains.'
                    : 'múltiplas abas, histórico e buscador local (achatudo.example) para confirmar canais oficiais.'}
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <AppIcon id="videos" size="md" />
                <span>
                  <strong className="text-[#F2F2F0]">{t.appNames.videos}:</strong>{' '}
                  {lang === 'en'
                    ? '2D creator channels on gaming, comedy, urban vlogs, tech, and safety.'
                    : 'canais de criadores 2D sobre jogos, humor, vlogs noturnos, tecnologia e segurança.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-display font-semibold text-xl text-[#F2F2F0] border-b border-[#383D42] pb-2.5">
              {t.workbench.toolsTitle}
            </h2>
            <ul className="divide-y divide-[#383D42]/60 text-xs text-[#B4B7BA]">
              <li className="py-3 flex items-start gap-3">
                <AppIcon id="tools" size="md" />
                <span>
                  <strong className="text-[#F2F2F0]">{t.workbench.domainToolTitle}:</strong>{' '}
                  {lang === 'en'
                    ? 'checks registration age, registrar, and SSL organization certificates.'
                    : 'verifica data de criação, registrador e se o certificado confirma empresa ou apenas criptografia básica.'}
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <AppIcon id="dossier" size="md" />
                <span>
                  <strong className="text-[#F2F2F0]">{t.workbench.identityToolTitle}:</strong>{' '}
                  {lang === 'en'
                    ? 'crosses tax IDs, social handles, and senders against case records.'
                    : 'cruza CNPJs, arrobas e remetentes com a base local do caso.'}
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <AppIcon id="evidence" size="md" />
                <span>
                  <strong className="text-[#F2F2F0]">{t.workbench.crossToolTitle}:</strong>{' '}
                  {lang === 'en'
                    ? 'pair two examined clues to reveal hidden contradictions or confirmations, then pin up to 3 for your final verdict.'
                    : 'combine dois indícios examinados para revelar contradições ocultas ou confirmações e fixe até 3 provas no parecer.'}
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Keyboard Controls — Physical Keycaps */}
        <section className="border-t border-[#383D42] pt-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F2F2F0]">
            <Keyboard className="w-4 h-4 text-[#B4B7BA]" aria-hidden="true" />
            <span>{t.guide.shortcutsTitle}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs text-[#B4B7BA]">
            {shortcuts.map((sc) => (
              <div
                key={sc.key}
                className="bg-[#191B1E]/95 border border-[#383D42] rounded-sm px-3 py-2.5 flex items-center justify-between gap-2"
              >
                <kbd className="px-1.5 py-0.5 rounded-sm bg-[#222529] border border-[#383D42] border-b-2 font-mono text-[11px] font-semibold text-[#F2F2F0] shrink-0">
                  {sc.key}
                </kbd>
                <span className="truncate text-right">{sc.label}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
