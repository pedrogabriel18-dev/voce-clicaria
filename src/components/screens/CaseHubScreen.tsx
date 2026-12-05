import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  FileText,
  FolderOpen,
  Globe,
  Lock,
  Play,
  Settings,
  ShieldAlert,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { ACHIEVEMENTS } from '../../data/achievements';
import { CAMPAIGN_CASES } from '../../data/cases';
import { getInvestigatorRank, isCaseUnlocked } from '../../engine/caseEngine';
import { localizeAchievement, localizeCase, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { OfficeScene25D } from '../scene/OfficeScene25D';
import { AchievementBadge } from '../ui/AchievementBadge';
import { AppIcon } from '../ui/AppIcon';
import { BrandMark } from '../ui/BrandMark';
import { PixelPortrait } from '../ui/PixelPortrait';

const RANK_TITLES_EN: Record<number, string> = {
  1: 'Triage Recruit',
  2: 'Junior Verifier',
  3: 'Evidence Analyst',
  4: 'Specialist Investigator',
  5: 'Senior Digital Analyst',
  6: 'Lead Digital Auditor',
};

export function CaseHubScreen() {
  const reports = useGameStore((s) => s.reports);
  const hasCompletedTutorial = useGameStore((s) => s.hasCompletedTutorial);
  const tutorialSkipped = useGameStore((s) => s.tutorialSkipped);
  const unlockedAchievements = useGameStore((s) => s.unlockedAchievements);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const playerAvatarDataUrl = useGameStore((s) => s.playerAvatarDataUrl);
  const settings = useGameStore((s) => s.settings);
  const setScreen = useGameStore((s) => s.setScreen);
  const setLanguage = useGameStore((s) => s.setLanguage);
  const startCase = useGameStore((s) => s.startCase);
  const startTutorial = useGameStore((s) => s.startTutorial);
  const viewReport = useGameStore((s) => s.viewReport);
  const enterFreeRoam = useGameStore((s) => s.enterFreeRoam);
  const setSettingsModalOpen = useGameStore((s) => s.setSettingsModalOpen);
  const { lang, t } = useTranslation();

  const playerPortraitId = playerProfile.isDefaultIdentity
    ? 'alex-menezes'
    : playerProfile.handle;

  const [activeTab, setActiveTab] = useState<'cases' | 'achievements'>('cases');

  // Default to the first unlocked unfinished case, or case 01
  const initialSelectedId = useMemo(() => {
    const firstPending = CAMPAIGN_CASES.find((c, idx) => {
      const unlocked = isCaseUnlocked(idx, CAMPAIGN_CASES, reports, settings.freeMode);
      return unlocked && !reports[c.id];
    });
    return firstPending?.id ?? CAMPAIGN_CASES[0].id;
  }, [reports, settings.freeMode]);

  const [selectedCaseId, setSelectedCaseId] = useState<string>(initialSelectedId);

  const rank = getInvestigatorRank(reports);
  const rankTitle = lang === 'en' ? (RANK_TITLES_EN[rank.level] ?? rank.title) : rank.title;
  const completedList = Object.values(reports);
  const totalScore = completedList.reduce((sum, r) => sum + r.score.total, 0);
  const correctCount = completedList.filter((r) => r.isCorrect).length;

  const mainCases = CAMPAIGN_CASES.filter((c) => !c.isBonus);
  const bonusCases = CAMPAIGN_CASES.filter((c) => c.isBonus);

  const selectedIndex = CAMPAIGN_CASES.findIndex((c) => c.id === selectedCaseId);
  const rawSelected = CAMPAIGN_CASES[selectedIndex >= 0 ? selectedIndex : 0];
  const selectedCase = localizeCase(rawSelected, lang, playerProfile.displayName);
  const selectedUnlocked = isCaseUnlocked(
    selectedIndex >= 0 ? selectedIndex : 0,
    CAMPAIGN_CASES,
    reports,
    settings.freeMode
  );
  const selectedReport = reports[selectedCase.id];
  const selectedCaller = selectedCase.characters.find(
    (c) => c.id === selectedCase.callerCharacterId
  );

  const renderFolderRow = (rawCase: (typeof CAMPAIGN_CASES)[number], globalIndex: number) => {
    const caseItem = localizeCase(rawCase, lang, playerProfile.displayName);
    const unlocked = isCaseUnlocked(globalIndex, CAMPAIGN_CASES, reports, settings.freeMode);
    const report = reports[caseItem.id];
    const isSelected = caseItem.id === selectedCase.id;
    const callerChar = caseItem.characters.find((c) => c.id === caseItem.callerCharacterId);

    return (
      <button
        key={caseItem.id}
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setSelectedCaseId(caseItem.id);
        }}
        className={`w-full text-left flex items-center gap-3 px-3.5 py-3 rounded-sm border transition-colors cursor-pointer ${
          isSelected
            ? 'bg-[#222529] border-[#E9EAEC] text-[#F2F2F0]'
            : unlocked
              ? 'bg-[#191B1E]/95 border-[#383D42] hover:border-[#4A5058] text-[#F2F2F0]'
              : 'bg-[#111214]/85 border-[#292D32] opacity-60 text-[#858A90]'
        }`}
      >
        {/* Index Number Tab */}
        <span
          className={`w-10 shrink-0 py-1 text-center text-[11px] font-mono font-bold rounded-sm border ${
            isSelected
              ? 'bg-[#E9EAEC] text-[#17191C] border-[#E9EAEC]'
              : report
                ? 'bg-[#222529] text-[#4FA373] border-[#383D42]'
                : 'bg-[#222529] text-[#B4B7BA] border-[#383D42]'
          }`}
        >
          {String(caseItem.number).padStart(2, '0')}
        </span>

        <PixelPortrait
          characterId={caseItem.callerCharacterId}
          name={callerChar?.name}
          size={34}
          rounded="sm"
          className="shrink-0"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-display font-semibold truncate">{caseItem.title}</span>
            {report ? (
              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-sm shrink-0 ${
                  report.isCorrect
                    ? 'bg-[#4FA373]/20 text-[#4FA373]'
                    : 'bg-[#E05252]/20 text-[#E05252]'
                }`}
              >
                {t.hub.gradeLabel} {report.score.grade}
              </span>
            ) : !unlocked ? (
              <Lock className="w-3.5 h-3.5 text-[#858A90] shrink-0" aria-hidden="true" />
            ) : (
              <span className="text-[10px] font-mono uppercase tracking-wider shrink-0 text-[#B4B7BA]">
                {t.hub.pendingBadge}
              </span>
            )}
          </div>
          <p className="text-[11px] text-[#858A90] truncate mt-0.5">
            {callerChar?.name ? `${callerChar.name} · ` : ''}
            {caseItem.categoryLabel}
          </p>
        </div>
      </button>
    );
  };

  return (
    <div className="relative min-h-screen bg-[#111214] text-[#F2F2F0] flex flex-col overflow-x-hidden">
      <OfficeScene25D mode="menu" monitorLit={false} solvedCount={completedList.length} />

      {/* Top Desk Bar */}
      <header className="relative z-10 border-b border-[#383D42] bg-[#191B1E]/95 backdrop-blur-xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setScreen('TITLE')}
              className="inline-flex items-center gap-2 py-1 text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] border-b border-transparent hover:border-[#383D42] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.hub.backToMenu}</span>
            </button>
            <span className="h-4 w-px bg-[#383D42]" aria-hidden="true" />
            <BrandMark size="sm" />
          </div>

          <nav className="flex items-center gap-6 text-sm">
            <button
              type="button"
              onClick={() => setActiveTab('cases')}
              className={`py-1.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'cases'
                  ? 'border-[#E9EAEC] text-[#F2F2F0] font-semibold'
                  : 'border-transparent text-[#858A90] hover:text-[#B4B7BA]'
              }`}
            >
              {t.hub.title}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('achievements')}
              className={`py-1.5 border-b-2 transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                activeTab === 'achievements'
                  ? 'border-[#E9EAEC] text-[#F2F2F0] font-semibold'
                  : 'border-transparent text-[#858A90] hover:text-[#B4B7BA]'
              }`}
            >
              {t.hub.achievementsTitle} ({unlockedAchievements.length}/{ACHIEVEMENTS.length})
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage(lang === 'pt-BR' ? 'en' : 'pt-BR')}
              title={t.menu.languageHint}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="font-mono">{lang === 'pt-BR' ? 'PT' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => startTutorial(false)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-[#E9EAEC]" aria-hidden="true" />
              <span>{t.hub.replayTutorialBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => enterFreeRoam(true)}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.hub.openFreeDesktop}</span>
            </button>

            <button
              type="button"
              onClick={() => setSettingsModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.desktop.settingsBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-7 space-y-6">
        {/* Investigator Rank & Desk Standing Strip */}
        <section className="border-b border-[#383D42] pb-5 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <PixelPortrait
              characterId={playerPortraitId}
              name={playerProfile.displayName}
              imageUrl={playerAvatarDataUrl}
              size={54}
              rounded="full"
              animateBlink
            />
            <div className="space-y-0.5">
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#B4B7BA]">
                {playerProfile.displayName} ·{' '}
                {lang === 'en' ? 'Workbench Rank' : 'Reputação na Bancada'}
              </p>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#F2F2F0] tracking-[-0.02em]">
                {rankTitle}
              </h1>
              <p className="text-xs text-[#858A90]">
                {lang === 'en' ? `Level ${rank.level}` : `Nível ${rank.level}`}
                {rank.nextThreshold
                  ? lang === 'en'
                    ? ` · Next promotion at ${rank.nextThreshold} pts`
                    : ` · Próxima promoção aos ${rank.nextThreshold} pts`
                  : lang === 'en'
                    ? ' · Max rank reached'
                    : ' · Graduação máxima alcançada'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono tabular-nums text-[#B4B7BA]">
            <div>
              <span className="block text-xl font-bold text-[#F2F2F0]">
                {completedList.length}/{CAMPAIGN_CASES.length}
              </span>
              <span className="font-sans text-[11px] text-[#858A90]">{t.menu.statsCasesSolved}</span>
            </div>
            <span className="h-8 w-px bg-[#383D42]" aria-hidden="true" />
            <div>
              <span className="block text-xl font-bold text-[#4FA373]">{correctCount}</span>
              <span className="font-sans text-[11px] text-[#858A90]">{t.report.correctVerdict}</span>
            </div>
            <span className="h-8 w-px bg-[#383D42]" aria-hidden="true" />
            <div>
              <span className="block text-xl font-bold text-[#F2F2F0]">{totalScore}</span>
              <span className="font-sans text-[11px] text-[#858A90]">{t.report.totalPts}</span>
            </div>
          </div>
        </section>

        {activeTab === 'cases' ? (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* LEFT: Interactive Case Filing Rack */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-base font-display font-semibold text-[#F2F2F0]">
                    {t.hub.title}
                  </h2>
                  <p className="text-xs text-[#858A90]">{t.hub.subtitle}</p>
                </div>
                {settings.freeMode && (
                  <span className="text-[11px] font-mono text-[#E9EAEC]">
                    {t.hub.freeModeBanner}
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#858A90]">
                    {lang === 'en' ? 'Main Investigation Calls (01–05)' : 'Chamados Principais (01–05)'}
                  </p>
                  <div className="space-y-1.5">
                    {mainCases.map((c) => {
                      const idx = CAMPAIGN_CASES.findIndex((item) => item.id === c.id);
                      return renderFolderRow(c, idx);
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#858A90]">
                    {lang === 'en'
                      ? 'Archive & Special Cases (06–12)'
                      : 'Arquivo & Casos Especiais (06–12)'}
                  </p>
                  <div className="space-y-1.5">
                    {bonusCases.map((c) => {
                      const idx = CAMPAIGN_CASES.findIndex((item) => item.id === c.id);
                      return renderFolderRow(c, idx);
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Open Dossier Sheet on Desk Blotter */}
            <div className="lg:col-span-7 lg:sticky lg:top-6 bg-[#191B1E] border border-[#383D42] rounded-sm p-3 sm:p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              <div className="archival-paper border border-[#C6C9CE] rounded-sm p-6 sm:p-8 text-[#17191C] space-y-6 relative">
                {/* Folder Index Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C6C9CE]">
                  <div className="flex items-center gap-2.5 text-xs font-mono text-[#4A5058]">
                    <FolderOpen className="w-4 h-4 text-[#4A5058]" aria-hidden="true" />
                    <span className="font-bold uppercase tracking-[0.15em] text-[#17191C]">
                      {selectedCase.isBonus
                        ? `${t.hub.bonusBadge} · ${String(selectedCase.number).padStart(2, '0')}`
                        : `${t.hub.caseNumberPrefix} ${String(selectedCase.number).padStart(2, '0')}`}
                    </span>
                    <span className="text-[#858A90]">/</span>
                    <span>{selectedCase.difficulty}</span>
                  </div>

                  {selectedReport ? (
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 border-2 rounded-sm font-mono text-xs font-bold uppercase ${
                        selectedReport.isCorrect
                          ? 'border-[#15803D] text-[#166534]'
                          : 'border-[#B91C1C] text-[#991B1B]'
                      }`}
                    >
                      {selectedReport.isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {t.hub.gradeLabel} {selectedReport.score.grade} ({selectedReport.score.total})
                    </span>
                  ) : !selectedUnlocked ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4A5058] uppercase">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.hub.achievementsLocked}
                    </span>
                  ) : (
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#17191C]">
                      {t.hub.pendingBadge}
                    </span>
                  )}
                </div>

                {/* Caller Identity + Case Title */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                  <div className="shrink-0 bg-[#E9EAEC] p-1.5 rounded-md border border-[#C6C9CE] shadow-xs w-fit">
                    <PixelPortrait
                      characterId={selectedCase.callerCharacterId}
                      name={selectedCaller?.name}
                      size={76}
                      rounded="md"
                      animateBlink
                    />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#4A5058]">
                      {selectedCaller?.name ? `${selectedCaller.name} · ` : ''}
                      {selectedCase.categoryLabel}
                    </p>
                    <h3 className="text-2xl sm:text-[28px] font-display font-bold text-[#17191C] leading-tight tracking-[-0.02em] text-balance">
                      {selectedCase.title}
                    </h3>
                    <p className="font-editorial text-[15px] text-[#2B2F36] leading-relaxed pt-1">
                      {selectedCase.subtitle}
                    </p>
                  </div>
                </div>

                {/* Briefing Abstract */}
                <div className="bg-[#ECEEF1] border border-[#C6C9CE] rounded-md p-4 space-y-2">
                  <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#4A5058] font-semibold">
                    {lang === 'en' ? 'Incoming Desk Briefing' : 'Resumo do Chamado'}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#17191C] leading-relaxed">
                    {selectedCase.briefing}
                  </p>
                </div>

                {/* Channels Involved */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="space-y-1.5">
                    <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#4A5058]">
                      {lang === 'en' ? 'Channels to Inspect' : 'Canais para Examinar'}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {selectedCase.apps.map((appId) => (
                        <span
                          key={appId}
                          className="inline-flex items-center gap-1.5 pr-2 py-0.5 text-xs text-[#17191C]"
                          title={t.appNames[appId]}
                        >
                          <AppIcon id={appId} size="xs" />
                          <span className="font-medium">{t.appNames[appId]}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Sheet Footer Actions */}
                <div className="pt-4 border-t border-[#C6C9CE] flex flex-wrap items-center justify-between gap-3">
                  {!selectedUnlocked ? (
                    <p className="text-xs text-[#4A5058] italic">
                      {selectedCase.isBonus
                        ? lang === 'en'
                          ? 'Complete the 5 main campaign cases to unlock this archive folder.'
                          : 'Conclua os 5 chamados principais para liberar esta pasta do arquivo.'
                        : lang === 'en'
                          ? 'Complete the previous case dossier to unlock.'
                          : 'Conclua o dossiê do caso anterior para liberar.'}
                    </p>
                  ) : selectedReport ? (
                    <>
                      <button
                        type="button"
                        onClick={() => viewReport(selectedCase.id)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#858A90] hover:bg-[#E9EAEC] text-xs font-semibold text-[#17191C] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.hub.viewReportBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => startCase(selectedCase.id)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#17191C] hover:bg-[#292D32] text-[#F2F2F0] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.hub.replayCaseBtn}</span>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          selectedCase.id === 'case-01-oferta-imperdivel' &&
                          !hasCompletedTutorial &&
                          !tutorialSkipped &&
                          completedList.length === 0
                        ) {
                          startTutorial(false);
                        } else {
                          startCase(selectedCase.id);
                        }
                      }}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-[#17191C] hover:bg-[#292D32] text-[#F2F2F0] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ml-auto shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.hub.startCaseBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        ) : (
          /* Commendations & Service Pin Display Case */
          <section className="space-y-5">
            <div>
              <h2 className="text-lg font-display font-semibold text-[#F2F2F0]">
                {t.hub.achievementsTitle}
              </h2>
              <p className="text-xs text-[#858A90] mt-0.5">
                {lang === 'en'
                  ? 'Commendations earned through thorough verification and disciplined cross-checking.'
                  : 'Condecorações recebidas pela qualidade e rigor nas suas verificações.'}
              </p>
            </div>

            <div className="bg-[#191B1E] border border-[#383D42] rounded-sm p-5 sm:p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ACHIEVEMENTS.map((rawAch) => {
                  const ach = localizeAchievement(rawAch, lang);
                  const isUnlocked = unlockedAchievements.includes(ach.id);
                  return (
                    <div
                      key={ach.id}
                      className={`p-4 rounded-sm border flex items-start gap-4 transition-colors ${
                        isUnlocked
                          ? 'bg-[#222529] border-[#E9EAEC]/35'
                          : 'bg-[#111214] border-[#383D42] opacity-65'
                      }`}
                    >
                      <AchievementBadge id={ach.id} unlocked={isUnlocked} size="lg" />
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <h3 className="text-sm font-display font-semibold text-[#F2F2F0]">
                            {ach.title}
                          </h3>
                          <span
                            className={`text-[10px] font-mono uppercase tracking-wider ${
                              isUnlocked ? 'text-[#E9EAEC]' : 'text-[#858A90]'
                            }`}
                          >
                            · {isUnlocked ? t.hub.solvedBadge : t.hub.achievementsLocked}
                          </span>
                        </div>
                        <p className="text-xs text-[#B4B7BA] leading-relaxed">
                          {isUnlocked ? ach.description : ach.hint}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
