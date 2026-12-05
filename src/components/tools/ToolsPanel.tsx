import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  GitCompare,
  Globe,
  HelpCircle,
  Search,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { analyzeCrossCheckMismatch } from '../../engine/caseEngine';
import { useTranslation } from '../../i18n';
import { useGameStore } from '../../store/useGameStore';
import type { CaseDefinition } from '../../types/game';

interface ToolsPanelProps {
  caseDef: CaseDefinition;
}

export function ToolsPanel({ caseDef }: ToolsPanelProps) {
  const activeInvestigation = useGameStore((s) => s.activeInvestigation);
  const activeToolTab = useGameStore((s) => s.activeToolTab);
  const setActiveToolTab = useGameStore((s) => s.setActiveToolTab);
  const clearPrefilledToolQuery = useGameStore((s) => s.clearPrefilledToolQuery);
  const runDomainLookup = useGameStore((s) => s.runDomainLookup);
  const runIdentityLookup = useGameStore((s) => s.runIdentityLookup);
  const runCrossCheck = useGameStore((s) => s.runCrossCheck);
  const { lang, t } = useTranslation();

  const [domainInput, setDomainInput] = useState('');
  const [domainNotFound, setDomainNotFound] = useState<string | null>(null);
  const [domainPrefillNotice, setDomainPrefillNotice] = useState(false);

  const [identityInput, setIdentityInput] = useState('');
  const [identityNotFound, setIdentityNotFound] = useState<string | null>(null);
  const [identityPrefillNotice, setIdentityPrefillNotice] = useState(false);

  const [compareA, setCompareA] = useState('');
  const [compareB, setCompareB] = useState('');
  const [compareMessage, setCompareMessage] = useState<string | null>(null);

  useEffect(() => {
    const prefill = activeInvestigation?.prefilledToolQuery;
    if (!prefill) return;
    if (prefill.tool === 'domain') {
      setDomainInput(prefill.query);
      setDomainNotFound(null);
      setDomainPrefillNotice(true);
    } else if (prefill.tool === 'identity') {
      setIdentityInput(prefill.query);
      setIdentityNotFound(null);
      setIdentityPrefillNotice(true);
    }
    clearPrefilledToolQuery();
  }, [activeInvestigation?.prefilledToolQuery, clearPrefilledToolQuery]);

  const discoveredEvidences = useMemo(() => {
    if (!activeInvestigation) return [];
    return caseDef.evidences.filter((e) =>
      activeInvestigation.discoveredEvidenceIds.includes(e.id)
    );
  }, [caseDef.evidences, activeInvestigation]);

  // Only show targets surfaced by clues the player actually examined or lookups already performed
  const domainSuggestions = useMemo(() => {
    if (!activeInvestigation) return [];
    const allDomains = caseDef.domainRecords.map((d) => d.domain);
    const surfaced = new Set<string>();
    for (const ev of discoveredEvidences) {
      if (ev.inspectTarget?.tool === 'domain') {
        surfaced.add(ev.inspectTarget.query);
      }
    }
    for (const rec of activeInvestigation.domainLookups) {
      surfaced.add(rec.domain);
    }
    return allDomains.filter((d) => surfaced.has(d));
  }, [activeInvestigation, caseDef.domainRecords, discoveredEvidences]);

  const identitySuggestions = useMemo(() => {
    if (!activeInvestigation) return [];
    const allQueries = caseDef.identityRecords.map((i) => i.query);
    const surfaced = new Set<string>();
    for (const ev of discoveredEvidences) {
      if (ev.inspectTarget?.tool === 'identity') {
        surfaced.add(ev.inspectTarget.query);
      }
    }
    for (const rec of activeInvestigation.identityLookups) {
      surfaced.add(rec.query);
    }
    return allQueries.filter((q) => surfaced.has(q));
  }, [activeInvestigation, caseDef.identityRecords, discoveredEvidences]);

  if (!activeInvestigation) return null;

  const localizedDomainLookups = activeInvestigation.domainLookups.map(
    (rec) => caseDef.domainRecords.find((d) => d.domain === rec.domain) ?? rec
  );
  const localizedIdentityLookups = activeInvestigation.identityLookups.map(
    (rec) => caseDef.identityRecords.find((i) => i.normalizedKey === rec.normalizedKey) ?? rec
  );
  const localizedCrossChecks = activeInvestigation.discoveredCrossChecks.map(
    (rule) => caseDef.crossCheckRules.find((r) => r.id === rule.id) ?? rule
  );

  const pendingDomainCount = domainSuggestions.filter(
    (dom) => !activeInvestigation.domainLookups.some((r) => r.domain === dom)
  ).length;
  const pendingIdentityCount = identitySuggestions.filter(
    (q) =>
      !activeInvestigation.identityLookups.some(
        (r) => r.query.toLowerCase() === q.toLowerCase()
      )
  ).length;
  const hasPendingCompare =
    caseDef.crossCheckRules.length > 0 &&
    activeInvestigation.discoveredCrossChecks.length === 0 &&
    discoveredEvidences.length >= 2;

  const selectedEvA = discoveredEvidences.find((e) => e.id === compareA);
  const selectedEvB = discoveredEvidences.find((e) => e.id === compareB);

  const handleDomainSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainInput.trim()) return;
    setDomainPrefillNotice(false);
    const found = runDomainLookup(domainInput);
    setDomainNotFound(found ? null : t.notifications.domainNotFound);
  };

  const handleIdentitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identityInput.trim()) return;
    setIdentityPrefillNotice(false);
    const found = runIdentityLookup(identityInput);
    setIdentityNotFound(found ? null : t.notifications.identityNotFound);
  };

  const handleCompareSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compareA || !compareB || compareA === compareB) {
      setCompareMessage(t.workbench.crossPickSameError);
      return;
    }
    const { matched, alreadyFound } = runCrossCheck(compareA, compareB);
    if (!matched) {
      setCompareMessage(analyzeCrossCheckMismatch(caseDef, compareA, compareB, lang));
    } else if (alreadyFound) {
      setCompareMessage(`${t.workbench.crossAlreadyFound}: ${matched.title}`);
    } else {
      setCompareMessage(null);
    }
  };

  return (
    <div className="space-y-4 text-sm text-[#F2F2F0]">
      {/* Forensic utility tabs */}
      <div className="grid grid-cols-3 border-b border-[#383D42]">
        <button
          type="button"
          onClick={() => setActiveToolTab('domain')}
          className={`flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeToolTab === 'domain'
              ? 'border-[#E9EAEC] text-[#F2F2F0] font-semibold'
              : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
          }`}
        >
          <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t.workbench.domainTab}</span>
          {pendingDomainCount > 0 && (
            <span
              className="text-[10px] font-mono tabular-nums font-bold shrink-0 text-[#E9EAEC]"
              aria-label={t.workbench.pendingCheckBadge}
            >
              ({pendingDomainCount})
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveToolTab('identity')}
          className={`flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeToolTab === 'identity'
              ? 'border-[#E9EAEC] text-[#F2F2F0] font-semibold'
              : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
          }`}
        >
          <UserCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t.workbench.identityTab}</span>
          {pendingIdentityCount > 0 && (
            <span
              className="text-[10px] font-mono tabular-nums font-bold shrink-0 text-[#E9EAEC]"
              aria-label={t.workbench.pendingCheckBadge}
            >
              ({pendingIdentityCount})
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => setActiveToolTab('crosscheck')}
          className={`flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
            activeToolTab === 'crosscheck'
              ? 'border-[#E9EAEC] text-[#F2F2F0] font-semibold'
              : 'border-transparent text-[#858A90] hover:text-[#F2F2F0]'
          }`}
        >
          <GitCompare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t.workbench.crossTab}</span>
          {hasPendingCompare && (
            <span
              className="text-[10px] font-mono tabular-nums font-bold shrink-0 text-[#E9EAEC]"
              aria-label={t.workbench.pendingCheckBadge}
            >
              *
            </span>
          )}
        </button>
      </div>

      {/* Tool 1: Domain Inspector */}
      {activeToolTab === 'domain' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#F2F2F0]">
              {t.workbench.domainToolTitle}
            </h3>
            <p className="text-xs text-[#858A90] leading-relaxed">
              {t.workbench.domainEmpty}
            </p>
          </div>

          <form onSubmit={handleDomainSubmit} className="flex gap-2">
            <input
              type="text"
              value={domainInput}
              onChange={(e) => {
                setDomainInput(e.target.value);
                setDomainPrefillNotice(false);
              }}
              placeholder={t.workbench.domainPlaceholder}
              aria-label={t.workbench.domainToolTitle}
              className="flex-1 min-w-0 bg-[#111214] border border-[#383D42] rounded-md px-3 py-2 text-xs font-mono text-[#F2F2F0] placeholder:text-[#858A90] focus:border-[#E9EAEC] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#E9EAEC] hover:bg-white text-[#17191C] text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.workbench.domainRunBtn}</span>
            </button>
          </form>

          {domainPrefillNotice && (
            <p className="text-[11px] text-[#F2F2F0] bg-[#222529] border border-[#4A5058] rounded-md px-3 py-2">
              {t.workbench.prefillReadyHint}
            </p>
          )}

          {caseDef.domainRecords.length > 0 ? (
            <div className="space-y-2">
              <p className="text-[11px] text-[#858A90]">
                {domainSuggestions.length > 0
                  ? t.workbench.domainSuggestionsLabel
                  : t.workbench.toolGuidanceDomain}
              </p>
              {domainSuggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {domainSuggestions.map((dom) => (
                    <button
                      key={dom}
                      type="button"
                      onClick={() => {
                        setDomainInput(dom);
                        setDomainNotFound(null);
                        setDomainPrefillNotice(false);
                        runDomainLookup(dom);
                      }}
                      className="px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] font-mono text-[#B4B7BA] hover:text-[#F2F2F0] transition-colors cursor-pointer"
                    >
                      {dom}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-[#858A90]">{t.workbench.noDomainRecordsHint}</p>
          )}

          {domainNotFound && (
            <p className="text-xs text-[#E05252] bg-[#E05252]/10 border border-[#E05252]/30 rounded-md p-3">
              {domainNotFound}
            </p>
          )}

          <div className="space-y-3">
            {localizedDomainLookups.map((rec) => {
              const hasRisk = rec.riskNotes.length > 0;
              return (
                <div
                  key={rec.domain}
                  className="bg-[#111214] border border-[#383D42] rounded-lg overflow-hidden divide-y divide-[#383D42]/60"
                >
                  <div className="px-3.5 py-2.5 bg-[#222529] flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#F2F2F0] break-all">
                      {rec.domain}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider font-semibold shrink-0 ${
                        hasRisk ? 'text-[#E05252]' : 'text-[#4FA373]'
                      }`}
                    >
                      {hasRisk ? (
                        <>
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.workbench.statusAttention}</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t.workbench.statusEstablished}</span>
                        </>
                      )}
                    </span>
                  </div>

                  <div className="divide-y divide-[#383D42]/60 text-xs font-mono tabular-nums">
                    <div className="flex justify-between gap-3 px-3.5 py-2">
                      <span className="text-[#858A90]">{t.workbench.whoisCreated}</span>
                      <span className="text-[#F2F2F0] text-right">{rec.createdAtLabel}</span>
                    </div>
                    <div className="flex justify-between gap-3 px-3.5 py-2">
                      <span className="text-[#858A90]">{t.workbench.whoisRegistrar}</span>
                      <span className="text-[#B4B7BA] text-right">{rec.registrar}</span>
                    </div>
                    <div className="flex justify-between gap-3 px-3.5 py-2">
                      <span className="text-[#858A90]">{t.workbench.whoisRegistrant}</span>
                      <span className="text-[#F2F2F0] text-right">{rec.registrantName}</span>
                    </div>
                    <div className="flex justify-between gap-3 px-3.5 py-2">
                      <span className="text-[#858A90]">{t.workbench.whoisSsl}</span>
                      <span className="text-[#B4B7BA] text-right">{rec.sslNote}</span>
                    </div>
                  </div>

                  {rec.riskNotes.length > 0 && (
                    <ul className="px-3.5 py-2.5 space-y-1 text-xs text-[#E05252] bg-[#E05252]/10">
                      {rec.riskNotes.map((note, idx) => (
                        <li key={idx}>• {note}</li>
                      ))}
                    </ul>
                  )}

                  {rec.trustNotes.length > 0 && (
                    <ul className="px-3.5 py-2.5 space-y-1 text-xs text-[#4FA373] bg-[#4FA373]/10">
                      {rec.trustNotes.map((note, idx) => (
                        <li key={idx}>• {note}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tool 2: Identity & Header Verifier */}
      {activeToolTab === 'identity' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#F2F2F0]">
              {t.workbench.identityToolTitle}
            </h3>
            <p className="text-xs text-[#858A90] leading-relaxed">
              {t.workbench.identityEmpty}
            </p>
          </div>

          <form onSubmit={handleIdentitySubmit} className="flex gap-2">
            <input
              type="text"
              value={identityInput}
              onChange={(e) => {
                setIdentityInput(e.target.value);
                setIdentityPrefillNotice(false);
              }}
              placeholder={t.workbench.identityPlaceholder}
              aria-label={t.workbench.identityToolTitle}
              className="flex-1 min-w-0 bg-[#111214] border border-[#383D42] rounded-md px-3 py-2 text-xs font-mono text-[#F2F2F0] placeholder:text-[#858A90] focus:border-[#E9EAEC] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#E9EAEC] hover:bg-white text-[#17191C] text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.workbench.identityRunBtn}</span>
            </button>
          </form>

          {identityPrefillNotice && (
            <p className="text-[11px] text-[#F2F2F0] bg-[#222529] border border-[#4A5058] rounded-md px-3 py-2">
              {t.workbench.prefillReadyHint}
            </p>
          )}

          {caseDef.identityRecords.length > 0 ? (
            <div className="space-y-2">
              <p className="text-[11px] text-[#858A90]">
                {identitySuggestions.length > 0
                  ? t.workbench.identitySuggestionsLabel
                  : t.workbench.toolGuidanceIdentity}
              </p>
              {identitySuggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {identitySuggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setIdentityInput(item);
                        setIdentityNotFound(null);
                        setIdentityPrefillNotice(false);
                        runIdentityLookup(item);
                      }}
                      className="px-2.5 py-1 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[11px] font-mono text-[#B4B7BA] hover:text-[#F2F2F0] transition-colors cursor-pointer break-all text-left"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : null}

          {identityNotFound && (
            <p className="text-xs text-[#E05252] bg-[#E05252]/10 border border-[#E05252]/30 rounded-md p-3">
              {identityNotFound}
            </p>
          )}

          <div className="space-y-3">
            {localizedIdentityLookups.map((rec) => {
              const Icon =
                rec.status === 'verified'
                  ? CheckCircle2
                  : rec.status === 'mismatch'
                    ? AlertTriangle
                    : HelpCircle;
              const statusColor =
                rec.status === 'verified'
                  ? 'text-[#4FA373]'
                  : rec.status === 'mismatch'
                    ? 'text-[#E05252]'
                    : 'text-[#B4B7BA]';
              const statusText =
                rec.status === 'verified'
                  ? t.workbench.statusVerified
                  : rec.status === 'mismatch'
                    ? t.workbench.statusMismatch
                    : t.workbench.statusUnregistered;

              return (
                <div
                  key={rec.normalizedKey}
                  className="bg-[#111214] border border-[#383D42] rounded-lg overflow-hidden divide-y divide-[#383D42]/60"
                >
                  <div className="px-3.5 py-2.5 bg-[#222529] flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#F2F2F0]">{rec.entityName}</p>
                      <p className="text-[11px] font-mono text-[#858A90] truncate">{rec.query}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[10.5px] uppercase tracking-wider font-semibold shrink-0 ${statusColor}`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{statusText}</span>
                    </span>
                  </div>

                  <p className="px-3.5 py-2.5 text-xs text-[#B4B7BA] leading-relaxed">
                    {rec.summary}
                  </p>

                  <div className="divide-y divide-[#383D42]/60 text-xs font-mono tabular-nums">
                    {rec.details.map((d) => (
                      <div key={d.label} className="flex justify-between gap-3 px-3.5 py-2">
                        <span className="text-[#858A90]">{d.label}</span>
                        <span className="text-[#F2F2F0] text-right">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tool 3: Cross-Check Comparator */}
      {activeToolTab === 'crosscheck' && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#F2F2F0]">
              {t.workbench.crossToolTitle}
            </h3>
            <p className="text-xs text-[#858A90] leading-relaxed">
              {t.workbench.crossEmpty}
            </p>
            <p className="text-[11px] text-[#B4B7BA] leading-snug pt-0.5">
              {t.workbench.crossHelperTip}
            </p>
          </div>

          {discoveredEvidences.length < 2 ? (
            <div className="bg-[#111214] border border-[#383D42] rounded-lg p-4 text-xs text-[#858A90]">
              {t.workbench.crossNeedTwo}
            </div>
          ) : (
            <form onSubmit={handleCompareSubmit} className="space-y-3">
              {/* Side-by-Side Comparison Desk Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="bg-[#111214] border border-[#383D42] rounded-lg p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.1em] text-[#858A90]">
                    <span>A</span>
                    {selectedEvA && (
                      <button
                        type="button"
                        onClick={() => setCompareA('')}
                        className="text-[#858A90] hover:text-[#F2F2F0] cursor-pointer"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  {selectedEvA ? (
                    <>
                      <p className="text-[10px] font-mono text-[#B4B7BA] truncate">
                        {selectedEvA.sourceLabel}
                      </p>
                      <p className="text-xs font-semibold text-[#F2F2F0] leading-snug">
                        {selectedEvA.title}
                      </p>
                      <p className="text-[11px] text-[#B4B7BA] line-clamp-2 leading-snug">
                        {selectedEvA.summary}
                      </p>
                    </>
                  ) : (
                    <p className="text-[11px] text-[#858A90] py-2">
                      {t.workbench.crossSelectFirst}
                    </p>
                  )}
                </div>

                <div className="bg-[#111214] border border-[#383D42] rounded-lg p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.1em] text-[#858A90]">
                    <span>B</span>
                    {selectedEvB && (
                      <button
                        type="button"
                        onClick={() => setCompareB('')}
                        className="text-[#858A90] hover:text-[#F2F2F0] cursor-pointer"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  {selectedEvB ? (
                    <>
                      <p className="text-[10px] font-mono text-[#B4B7BA] truncate">
                        {selectedEvB.sourceLabel}
                      </p>
                      <p className="text-xs font-semibold text-[#F2F2F0] leading-snug">
                        {selectedEvB.title}
                      </p>
                      <p className="text-[11px] text-[#B4B7BA] line-clamp-2 leading-snug">
                        {selectedEvB.summary}
                      </p>
                    </>
                  ) : (
                    <p className="text-[11px] text-[#858A90] py-2">
                      {t.workbench.crossSelectSecond}
                    </p>
                  )}
                </div>
              </div>

              {/* Accessible Selectors */}
              <div className="space-y-1.5">
                <label htmlFor="compare-a" className="text-[11px] font-mono text-[#858A90] block">
                  {t.workbench.crossSelectA}
                </label>
                <select
                  id="compare-a"
                  value={compareA}
                  onChange={(e) => setCompareA(e.target.value)}
                  className="w-full bg-[#111214] border border-[#383D42] rounded-md px-3 py-2 text-xs text-[#F2F2F0] focus:border-[#E9EAEC] focus:outline-none"
                >
                  <option value="">{t.workbench.crossSelectFirst}</option>
                  {discoveredEvidences.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title} · {ev.sourceLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="compare-b" className="text-[11px] font-mono text-[#858A90] block">
                  {t.workbench.crossSelectB}
                </label>
                <select
                  id="compare-b"
                  value={compareB}
                  onChange={(e) => setCompareB(e.target.value)}
                  className="w-full bg-[#111214] border border-[#383D42] rounded-md px-3 py-2 text-xs text-[#F2F2F0] focus:border-[#E9EAEC] focus:outline-none"
                >
                  <option value="">{t.workbench.crossSelectSecond}</option>
                  {discoveredEvidences.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title} · {ev.sourceLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 rounded-md bg-[#E9EAEC] hover:bg-white text-[#17191C] text-xs font-semibold transition-colors cursor-pointer"
                >
                  {t.workbench.crossCompareBtn}
                </button>
                {(compareA || compareB) && (
                  <button
                    type="button"
                    onClick={() => {
                      const prevA = compareA;
                      setCompareA(compareB);
                      setCompareB(prevA);
                    }}
                    aria-label={lang === 'en' ? 'Swap clues' : 'Inverter indícios'}
                    title={lang === 'en' ? 'Swap clues' : 'Inverter indícios'}
                    className="p-2 rounded-md bg-[#222529] hover:bg-[#292D32] border border-[#383D42] text-[#B4B7BA] hover:text-[#F2F2F0] cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </form>
          )}

          {compareMessage && (
            <p className="text-xs text-[#B4B7BA] bg-[#222529] border border-[#383D42] rounded-md p-3 leading-relaxed">
              {compareMessage}
            </p>
          )}

          {localizedCrossChecks.length > 0 && (
            <div className="space-y-2 pt-1">
              <h4 className="font-mono text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#B4B7BA] tabular-nums">
                {t.workbench.crossDiscoveredTitle} ({localizedCrossChecks.length})
              </h4>
              <div className="border border-[#383D42] rounded-lg divide-y divide-[#383D42]/60 bg-[#111214] overflow-hidden">
                {localizedCrossChecks.map((rule) => {
                  const evA = caseDef.evidences.find((e) => e.id === rule.evidenceA);
                  const evB = caseDef.evidences.find((e) => e.id === rule.evidenceB);
                  return (
                    <div key={rule.id} className="p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p
                          className={`text-xs font-semibold ${
                            rule.resultType === 'contradiction'
                              ? 'text-[#E05252]'
                              : rule.resultType === 'confirmation'
                                ? 'text-[#4FA373]'
                                : 'text-[#F2F2F0]'
                          }`}
                        >
                          {rule.title}
                        </p>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#858A90] shrink-0">
                          {t.workbench.crossRelationTypes[rule.resultType]}
                        </span>
                      </div>

                      {evA && evB && (
                        <div className="flex items-center gap-1.5 text-[11px] text-[#858A90] flex-wrap">
                          <span className="text-[#F2F2F0]">{evA.title}</span>
                          <ArrowLeftRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span className="text-[#F2F2F0]">{evB.title}</span>
                        </div>
                      )}

                      <p className="text-xs text-[#B4B7BA] leading-relaxed">{rule.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
