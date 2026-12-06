import { ArrowLeft, Monitor, Play, Shield, ShieldCheck } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { DeveloperProfilePanel } from '../developer/DeveloperProfilePanel';
import { OfficeScene25D } from '../scene/OfficeScene25D';
import { BrandMark } from '../ui/BrandMark';

export function CreditsScreen() {
  const setScreen = useGameStore((s) => s.setScreen);
  const replayOpening = useGameStore((s) => s.replayOpening);
  const setSettingsModalOpen = useGameStore((s) => s.setSettingsModalOpen);
  const { lang, t } = useTranslation();

  return (
    <div className="relative min-h-screen w-full bg-[#111214] text-[#F2F2F0] flex flex-col overflow-x-hidden">
      <OfficeScene25D mode="menu" monitorLit={false} />

      <header className="relative z-10 border-b border-[#383D42] bg-[#191B1E]/94 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 py-3.5 flex items-center justify-between gap-4">
          <BrandMark size="sm" />
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setScreen('TITLE');
            }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.credits.backBtn}</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-6 lg:px-10 py-10 space-y-10">
        <div className="flex flex-wrap items-start justify-between gap-6 border-b border-[#383D42] pb-7">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#858A90]">
              {t.credits.title}
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#F2F2F0] tracking-[-0.025em] text-balance">
              {lang === 'en' ? (
                <>
                  Would You Click<span className="text-[#B4B7BA]">?</span>
                </>
              ) : (
                <>
                  Você Clicaria<span className="text-[#B4B7BA]">?</span>
                </>
              )}
            </h1>
            <p className="font-editorial text-base text-[#B4B7BA]">{t.credits.subtitle}</p>
          </div>

          <div className="flex flex-col items-end gap-3 shrink-0">
            <BrandMark size="lg" showWordmark={false} />
            <button
              type="button"
              onClick={replayOpening}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-[11px] font-medium text-[#F2F2F0] cursor-pointer transition-colors whitespace-nowrap"
            >
              <Play className="w-3 h-3" aria-hidden="true" />
              <span>{lang === 'en' ? 'Replay Opening' : 'Rever Abertura'}</span>
            </button>
          </div>
        </div>

        <DeveloperProfilePanel />

        <div className="bg-[#191B1E]/94 border border-[#383D42] rounded-sm grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#383D42] overflow-hidden">
          <div className="p-5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F2F2F0]">
              <Monitor className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Offline sandbox' : 'Ambiente offline'}</span>
            </div>
            <p className="text-xs text-[#B4B7BA] leading-relaxed">
              {lang === 'en'
                ? 'All simulated websites (.example), company tax IDs, and fictional characters run strictly locally in your browser.'
                : 'Todos os sites simulados (.example), CNPJs dos casos e personagens fictícios operam localmente no navegador.'}
            </p>
          </div>

          <div className="p-5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F2F2F0]">
              <Shield className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
              <span>{t.credits.gameNoteTitle}</span>
            </div>
            <p className="text-xs text-[#B4B7BA] leading-relaxed">{t.credits.gameNoteBody}</p>
          </div>

          <div className="p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F2F2F0]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Legal & Privacy (LGPD)' : 'Legal & Privacidade (LGPD)'}</span>
            </div>
            <p className="text-xs text-[#B4B7BA] leading-relaxed">
              {lang === 'en'
                ? 'Privacy by design, zero remote telemetry, local-first storage, and Marco Legal dos Jogos compliance.'
                : 'Privacidade por design, zero telemetria, armazenamento local e conformidade com o Marco Legal dos Jogos.'}
            </p>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSettingsModalOpen(true, 'legal');
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#222529] hover:bg-[#2A2E33] border border-[#383D42] text-[11px] font-medium text-[#F2F2F0] cursor-pointer transition-colors"
            >
              <span>{lang === 'en' ? 'View Legal Terms' : 'Ver Termos e Privacidade'}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
