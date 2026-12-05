import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  EyeOff,
  RotateCcw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { soundEngine } from '../../audio/soundEngine';
import { CAMPAIGN_CASES, getCaseById } from '../../data/cases';
import { getAvailablePulsoDrafts, getAvailableVideoTopics } from '../../data/world/protagonistContent';
import { deriveProcessAuditFromReport, isCaseUnlocked } from '../../engine/caseEngine';
import { getReactiveNotificationForCaseOutcome } from '../../engine/reactiveWorldEngine';
import { localizeCase, useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import { OfficeScene25D } from '../scene/OfficeScene25D';
import { BrandMark } from '../ui/BrandMark';
import { PixelPortrait } from '../ui/PixelPortrait';

export function CaseReportScreen() {
  const activeReportCaseId = useGameStore((s) => s.activeReportCaseId);
  const reports = useGameStore((s) => s.reports);
  const playerProfile = useGameStore((s) => s.playerProfile);
  const settings = useGameStore((s) => s.settings);
  const setScreen = useGameStore((s) => s.setScreen);
  const startCase = useGameStore((s) => s.startCase);
  const enterFreeRoam = useGameStore((s) => s.enterFreeRoam);
  const { lang, t } = useTranslation();

  const rawCase = activeReportCaseId ? getCaseById(activeReportCaseId) : undefined;
  const caseDef = rawCase ? localizeCase(rawCase, lang, playerProfile.displayName) : undefined;
  const report = activeReportCaseId ? reports[activeReportCaseId] : undefined;

  useEffect(() => {
    if (!report) return;
    const timer = window.setTimeout(() => {
      soundEngine.playStampThud();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [activeReportCaseId, report]);

  const verdictLabels =
    lang === 'en'
      ? {
          fraud: 'Fraud / Scam',
          legitimate: 'Legitimate Communication',
          inconclusive: 'Inconclusive',
        }
      : {
          fraud: 'Fraude / Golpe',
          legitimate: 'Comunicação Legítima',
          inconclusive: 'Inconclusivo',
        };

  if (!caseDef || !report) {
    return (
      <div className="min-h-screen bg-[#111214] text-[#F2F2F0] flex items-center justify-center p-6">
        <button
          type="button"
          onClick={() => setScreen('HUB')}
          className="px-4 py-2 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-sm font-semibold cursor-pointer"
        >
          {t.report.backToHubBtn}
        </button>
      </div>
    );
  }

  const currentIdx = CAMPAIGN_CASES.findIndex((c) => c.id === caseDef.id);
  const rawNext = currentIdx >= 0 ? CAMPAIGN_CASES[currentIdx + 1] : undefined;
  const nextCase = rawNext ? localizeCase(rawNext, lang, playerProfile.displayName) : undefined;
  const nextUnlocked =
    nextCase !== undefined &&
    isCaseUnlocked(currentIdx + 1, CAMPAIGN_CASES, reports, settings.freeMode);

  const callerChar = caseDef.characters.find((c) => c.id === caseDef.callerCharacterId);
  const relevantEvidences = caseDef.evidences.filter((e) => e.relevance !== 'noise');
  const noiseEvidences = caseDef.evidences.filter((e) => e.relevance === 'noise');
  const processAudit = deriveProcessAuditFromReport(caseDef, report);

  const verifiedTotalPossible =
    processAudit.domainRecordsTotalCount + processAudit.identityRecordsTotalCount;
  const verifiedTotalDone =
    processAudit.domainLookupsMatchedCount + processAudit.identityLookupsMatchedCount;

  const stampBorderColor = report.isCorrect ? '#15803D' : '#B91C1C';
  const stampTextColor = report.isCorrect ? '#166534' : '#991B1B';

  const qualityTone =
    processAudit.quality === 'rigorous'
      ? 'text-[#4FA373]'
      : processAudit.quality === 'solid'
        ? 'text-[#F2F2F0]'
        : processAudit.quality === 'lucky_guess' || processAudit.quality === 'premature'
          ? 'text-[#D97B43]'
          : 'text-[#B4B7BA]';

  const reactiveNotice = getReactiveNotificationForCaseOutcome(caseDef.id, report);
  const unlockedDraft = getAvailablePulsoDrafts(lang, reports, playerProfile.displayName).find(
    (d) => d.caseId === caseDef.id
  );
  const unlockedVideoTopic = getAvailableVideoTopics(lang, reports).find(
    (tItem) => tItem.caseId === caseDef.id
  );

  return (
    <div className="relative min-h-screen bg-[#111214] text-[#F2F2F0] flex flex-col overflow-x-hidden">
      <OfficeScene25D mode="menu" monitorLit={false} solvedCount={Object.keys(reports).length} />

      {/* Top Bar */}
      <header className="relative z-10 border-b border-[#383D42] bg-[#191B1E]/94 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
          <BrandMark size="sm" />
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => startCase(caseDef.id)}
              className="inline-flex items-center gap-1.5 py-1 text-xs font-medium text-[#B4B7BA] hover:text-[#F2F2F0] border-b border-transparent hover:border-[#383D42] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.report.replayBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => setScreen('HUB')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.desktop.caseHubBtn}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-6 py-8 space-y-7">
        {/* Outcome Summary Hero — Archival Closing Dossier Sheet */}
        <section className="archival-paper border border-[#C6C9CE] rounded-lg p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start shadow-2xl">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs pb-3 border-b border-[#C6C9CE]">
              <span className="font-mono uppercase tracking-[0.14em] text-[#4A5058] font-semibold">
                {t.report.title} · {caseDef.title}
              </span>
              <span className="text-[#858A90]" aria-hidden="true">
                ·
              </span>
              <span
                className={`inline-flex items-center gap-1 font-semibold ${
                  report.isCorrect ? 'text-emerald-800' : 'text-rose-800'
                }`}
              >
                {report.isCorrect ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.report.correctVerdict}</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.report.incorrectVerdict}</span>
                  </>
                )}
              </span>
            </div>

            <div className="flex items-start gap-4 pt-1">
              <PixelPortrait
                characterId={caseDef.callerCharacterId}
                name={callerChar?.name}
                expression={report.isCorrect ? 'relieved' : 'worried'}
                size={60}
                rounded="full"
                animateBlink
                className="border-[#858A90]/40"
              />
              <div className="space-y-1 min-w-0">
                <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#17191C] text-balance tracking-[-0.02em]">
                  {report.isCorrect
                    ? caseDef.aftermath.correctTitle
                    : caseDef.aftermath.incorrectTitle}
                </h1>
                {callerChar && (
                  <p className="text-xs text-[#4A5058]">
                    {callerChar.name} · {callerChar.role}
                  </p>
                )}
              </div>
            </div>

            <p className="font-editorial text-base text-[#2B2F36] leading-relaxed">
              {report.isCorrect
                ? caseDef.aftermath.correctNarrative
                : caseDef.aftermath.incorrectNarrative}
            </p>

            {processAudit.quality === 'lucky_guess' && (
              <div className="flex items-start gap-2 rounded-md border border-[#D97B43]/50 bg-[#ECEEF1] px-3.5 py-2.5 text-xs text-[#17191C]">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#D97B43]" aria-hidden="true" />
                <span>{t.report.luckyGuessBanner}</span>
              </div>
            )}

            <div className="pt-3 border-t border-[#C6C9CE] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#4A5058]">
              <div>
                {lang === 'en' ? 'Your verdict:' : 'Seu parecer:'}{' '}
                <span className="text-[#17191C] font-semibold">
                  {caseDef.verdictOptions.find((v) => v.category === report.chosenVerdict)?.label ??
                    verdictLabels[report.chosenVerdict]}
                </span>
              </div>
              <div>
                {lang === 'en' ? 'Expected classification:' : 'Classificação esperada:'}{' '}
                <span className="text-emerald-800 font-semibold">
                  {caseDef.verdictOptions.find((v) => v.category === caseDef.expectedVerdict)
                    ?.label ?? verdictLabels[caseDef.expectedVerdict]}
                </span>
              </div>
            </div>
          </div>

          {/* Ink Stamp & Score Breakdown */}
          <div className="lg:col-span-4 lg:border-l border-[#C6C9CE] lg:pl-7 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#4A5058]">
                  {t.report.totalPts}
                </p>
                <p className="text-3xl font-display font-bold font-mono tabular-nums text-[#17191C] mt-0.5">
                  {report.score.total}
                  <span className="text-sm font-normal text-[#6B7280]">/100</span>
                </p>
              </div>

              <motion.div
                initial={settings.reducedMotion ? false : { scale: 1.35, opacity: 0, rotate: -14 }}
                animate={{ scale: 1, opacity: 1, rotate: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="px-3.5 py-2 border-2 rounded-lg text-center select-none"
                style={{
                  borderColor: stampBorderColor,
                  color: stampTextColor,
                }}
              >
                <span className="block text-[9px] font-mono uppercase tracking-wider leading-none">
                  {t.hub.gradeLabel}
                </span>
                <span className="block text-2xl font-display font-bold font-mono leading-tight">
                  {report.score.grade}
                </span>
              </motion.div>
            </div>

            <div className="divide-y divide-[#C6C9CE]/70 border-t border-[#C6C9CE] text-xs font-mono tabular-nums">
              <div className="py-2 flex justify-between">
                <span className="text-[#4A5058] font-sans">{t.report.verdictPts}</span>
                <span className="text-[#17191C] font-semibold">+{report.score.verdictPoints}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#4A5058] font-sans">{t.report.discoveryPts}</span>
                <span className="text-[#17191C] font-semibold">+{report.score.discoveryPoints}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#4A5058] font-sans">{t.report.registrationPts}</span>
                <span className="text-[#17191C] font-semibold">
                  +{report.score.registrationPoints}
                </span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#4A5058] font-sans">{t.report.toolsPts}</span>
                <span className="text-[#17191C] font-semibold">+{report.score.toolsPoints}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#4A5058] font-sans">{t.report.synthesisPts}</span>
                <span className="text-[#17191C] font-semibold">+{report.score.synthesisPoints}</span>
              </div>
              {report.score.bonusPoints > 0 && (
                <div className="py-2 flex justify-between text-[#17191C] font-semibold">
                  <span className="font-sans">{t.report.bonusPts}</span>
                  <span>+{report.score.bonusPoints}</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Field Dispatch Takeaways — Neutral Cardstock Note Sheet */}
        <section className="bg-[#ECEEF1] border border-[#C6C9CE] rounded-lg p-5 sm:p-6 text-[#17191C] space-y-3 shadow-lg">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] font-bold text-[#17191C]">
            <Sparkles className="w-4 h-4 text-[#4A5058]" aria-hidden="true" />
            <span>{t.report.keyTakeawaysTitle}</span>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-[13px] text-[#2B2F36] leading-relaxed">
            {caseDef.aftermath.keyTakeaways.map((tip, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 bg-[#F7F8F9] border border-[#C6C9CE] rounded-md px-4 py-3"
              >
                <span className="font-mono text-xs font-bold shrink-0 mt-0.5 tabular-nums text-[#4A5058]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Investigative Process Audit — Typographic Desk Audit Bar */}
        <section className="bg-[#191B1E]/95 border border-[#383D42] rounded-lg p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#383D42] pb-4">
            <div className="space-y-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#858A90]">
                <ClipboardCheck className="w-4 h-4 text-[#E9EAEC]" aria-hidden="true" />
                <span>{t.report.processAuditTitle}</span>
              </div>
              <h2 className={`text-lg font-display font-bold ${qualityTone}`}>
                {t.report.qualityLabels[processAudit.quality]}
              </h2>
              <p className="text-xs text-[#B4B7BA] leading-relaxed">
                {t.report.qualityDescriptions[processAudit.quality]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-mono tabular-nums">
              <div>
                <span className="block text-lg font-bold text-[#F2F2F0]">
                  {processAudit.relevantDiscoveredCount}/{processAudit.relevantTotalCount}
                </span>
                <span className="font-sans text-[11px] text-[#858A90]">
                  {t.report.relevantCluesStat}
                </span>
              </div>
              <span className="h-7 w-px bg-[#383D42]" aria-hidden="true" />
              <div>
                <span className="block text-lg font-bold text-[#F2F2F0]">
                  {verifiedTotalPossible > 0
                    ? `${verifiedTotalDone}/${verifiedTotalPossible}`
                    : '—'}
                </span>
                <span className="font-sans text-[11px] text-[#858A90]">
                  {t.report.sourcesVerifiedStat}
                </span>
              </div>
              <span className="h-7 w-px bg-[#383D42]" aria-hidden="true" />
              <div>
                <span className="block text-lg font-bold text-[#F2F2F0]">
                  {processAudit.crossChecksTotalCount > 0
                    ? `${processAudit.crossChecksFoundCount}/${processAudit.crossChecksTotalCount}`
                    : '—'}
                </span>
                <span className="font-sans text-[11px] text-[#858A90]">
                  {t.report.crossChecksStat}
                </span>
              </div>
              <span className="h-7 w-px bg-[#383D42]" aria-hidden="true" />
              <div>
                <span
                  className={`block text-lg font-bold ${
                    processAudit.noiseAttachedCount > 0 ? 'text-[#D97B43]' : 'text-[#4FA373]'
                  }`}
                >
                  {processAudit.noiseAttachedCount}
                </span>
                <span className="font-sans text-[11px] text-[#858A90]">
                  {t.report.distractorsAttachedStat}
                </span>
              </div>
            </div>
          </div>

          {processAudit.noiseAttachedCount > 0 && (
            <p className="flex items-start gap-2 text-xs text-[#F2F2F0] bg-[#D97B43]/12 border border-[#D97B43]/35 rounded-md px-4 py-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#D97B43]" aria-hidden="true" />
              <span>{t.report.distractorWarningNote}</span>
            </p>
          )}
        </section>

        {/* Forensic Evidence Logbook */}
        <section className="space-y-4">
          <div className="border-b border-[#383D42] pb-2.5">
            <h2 className="text-lg font-display font-semibold text-[#F2F2F0]">
              {t.report.scoreBreakdown}
            </h2>
            <p className="text-xs text-[#858A90] mt-0.5">
              {lang === 'en'
                ? 'Review which clues you uncovered during the investigation and what remained unseen.'
                : 'Veja quais indícios você percebeu durante a investigação e o que eventualmente passou despercebido.'}
            </p>
          </div>

          <div className="bg-[#191B1E]/95 border border-[#383D42] rounded-lg divide-y divide-[#383D42] overflow-hidden">
            {relevantEvidences.map((ev, idx) => {
              const found = report.discoveredEvidenceIds.includes(ev.id);
              const attached = report.selectedEvidenceIds.includes(ev.id);
              return (
                <div
                  key={ev.id}
                  className={`p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start ${
                    found ? '' : 'opacity-65'
                  }`}
                >
                  <div className="md:col-span-4 space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-[#858A90]">
                      <span>EX-{String(idx + 1).padStart(2, '0')}</span>
                      <span>·</span>
                      <span className="truncate">{ev.sourceLabel}</span>
                    </div>
                    <h3 className="text-sm font-display font-semibold text-[#F2F2F0]">
                      {ev.title}
                    </h3>
                  </div>

                  <p className="md:col-span-6 text-xs text-[#B4B7BA] leading-relaxed">
                    {ev.reportExplanation}
                  </p>

                  <div className="md:col-span-2 flex md:justify-end">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider shrink-0 ${
                        found ? 'text-[#4FA373]' : 'text-[#858A90]'
                      }`}
                    >
                      {found ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {attached
                              ? lang === 'en'
                                ? 'Attached'
                                : 'Anexada'
                              : lang === 'en'
                                ? 'Inspected'
                                : 'Percebida'}
                          </span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'en' ? 'Unseen' : 'Não vista'}</span>
                        </>
                      )}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {(noiseEvidences.length > 0 || report.discoveredCrossChecks.length > 0) && (
            <div className="bg-[#191B1E]/95 border border-[#383D42] rounded-lg divide-y divide-[#383D42] overflow-hidden">
              {noiseEvidences.length > 0 && (
                <div className="p-5 space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#F2F2F0] font-semibold">
                    {lang === 'en'
                      ? 'Visual distractors (inconclusive signals)'
                      : 'Armadilhas de aparência (sinais não conclusivos)'}
                  </h3>
                  {noiseEvidences.map((ev) => (
                    <div key={ev.id} className="text-xs text-[#B4B7BA] leading-relaxed">
                      <strong className="text-[#F2F2F0]">{ev.title}:</strong> {ev.reportExplanation}
                    </div>
                  ))}
                </div>
              )}

              {report.discoveredCrossChecks.length > 0 && (
                <div className="p-5 space-y-2.5">
                  <h3 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#E9EAEC]">
                    {t.report.discoveredCrossChecksTitle}
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#B4B7BA]">
                    {report.discoveredCrossChecks.map((ruleId) => {
                      const rule = caseDef.crossCheckRules.find((r) => r.id === ruleId);
                      if (!rule) return null;
                      return (
                        <li key={rule.id}>
                          <strong className="text-[#F2F2F0]">{rule.title}:</strong>{' '}
                          {rule.explanation}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>

        {reactiveNotice && (
          <section className="bg-[#191B1E]/95 border border-[#383D42] rounded-lg p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#858A90]">
                {lang === 'en' ? 'Digital World Impact' : 'Repercussão na Rede'}
              </p>
              <h2 className="text-sm sm:text-base font-display font-semibold text-[#F2F2F0]">
                {lang === 'en' ? reactiveNotice.titleEn : reactiveNotice.titlePt}
              </h2>
              <p className="text-xs text-[#B4B7BA] leading-relaxed">
                {lang === 'en' ? reactiveNotice.summaryEn : reactiveNotice.summaryPt}
              </p>
              {(unlockedDraft || unlockedVideoTopic) && (
                <p className="text-[11px] font-mono text-[#E9EAEC] pt-1">
                  {[
                    unlockedDraft
                      ? lang === 'en'
                        ? `Pulso draft unlocked: "${unlockedDraft.title}"`
                        : `Nota no Pulso liberada: "${unlockedDraft.title}"`
                      : null,
                    unlockedVideoTopic
                      ? lang === 'en'
                        ? `TelaFio episode unlocked: "${unlockedVideoTopic.title}"`
                        : `Episódio no TelaFio liberado: "${unlockedVideoTopic.title}"`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => enterFreeRoam(true)}
              className="px-4 py-2 rounded-sm border border-[#383D42] bg-[#222529] hover:bg-[#292D32] text-xs font-medium text-[#F2F2F0] cursor-pointer shrink-0"
            >
              {lang === 'en' ? 'Explore network reactions' : 'Explorar na Área Livre'}
            </button>
          </section>
        )}

        {/* Next Step Navigation */}
        <section className="border-t border-[#383D42] pt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs text-[#858A90]">
            {caseDef.isBonus
              ? lang === 'en'
                ? 'Bonus case filed — explore the Free Desktop or revisit any case from the Hub.'
                : 'Caso bônus arquivado — explore a Área Livre ou revisite qualquer caso na Central.'
              : lang === 'en'
                ? 'Case filed in your desk history. Ready for the next dossier or a break on the Free Desktop?'
                : 'Caso arquivado no histórico da bancada. Pronto para o próximo chamado ou uma pausa na Área Livre?'}
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => enterFreeRoam(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#383D42] hover:bg-[#222529] text-xs font-medium text-[#F2F2F0] cursor-pointer whitespace-nowrap"
            >
              <span>{t.report.backToDesktopBtn}</span>
            </button>

            {nextCase && nextUnlocked ? (
              <button
                type="button"
                onClick={() => startCase(nextCase.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
              >
                <span>
                  {t.report.nextCaseBtn}: {nextCase.title}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setScreen('HUB')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#E9EAEC] hover:bg-[#F2F2F0] text-[#17191C] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
              >
                <span>{t.report.backToHubBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
