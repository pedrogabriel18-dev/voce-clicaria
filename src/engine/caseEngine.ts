import type {
  CaseAppId,
  CaseDefinition,
  CompletedCaseReport,
  CrossCheckRule,
  DomainAnalysisRecord,
  EvidenceDefinition,
  EvidenceInvestigationStatus,
  GameLanguage,
  IdentityCheckRecord,
  InvestigationProcessAudit,
  InvestigationQualityTier,
  ScoreBreakdown,
  VerdictCategory,
  WorkingHypothesis,
} from '../types/game';

export function normalizeDomainQuery(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .split('/')[0]
    .split('?')[0];
}

export function normalizeIdentityQuery(raw: string): string {
  const trimmed = raw.trim().toLowerCase();
  if (trimmed.includes('@')) {
    return trimmed;
  }
  return trimmed.replace(/[^a-z0-9]/g, '');
}

export function lookupDomainRecord(
  caseDef: CaseDefinition,
  rawQuery: string
): DomainAnalysisRecord | null {
  const domain = normalizeDomainQuery(rawQuery);
  if (!domain) return null;
  return (
    caseDef.domainRecords.find(
      (rec) => rec.domain.toLowerCase() === domain || domain.endsWith(`.${rec.domain.toLowerCase()}`)
    ) ?? null
  );
}

export function lookupIdentityRecord(
  caseDef: CaseDefinition,
  rawQuery: string
): IdentityCheckRecord | null {
  const normalized = normalizeIdentityQuery(rawQuery);
  if (!normalized) return null;
  return (
    caseDef.identityRecords.find(
      (rec) =>
        rec.normalizedKey.toLowerCase() === normalized ||
        rec.query.toLowerCase() === rawQuery.trim().toLowerCase()
    ) ?? null
  );
}

export function evaluateCrossCheck(
  caseDef: CaseDefinition,
  evidenceIdA: string,
  evidenceIdB: string
): CrossCheckRule | null {
  if (!evidenceIdA || !evidenceIdB || evidenceIdA === evidenceIdB) return null;
  return (
    caseDef.crossCheckRules.find(
      (rule) =>
        (rule.evidenceA === evidenceIdA && rule.evidenceB === evidenceIdB) ||
        (rule.evidenceA === evidenceIdB && rule.evidenceB === evidenceIdA)
    ) ?? null
  );
}

export interface EvidenceStatusContext {
  discoveredEvidenceIds: string[];
  domainLookups: DomainAnalysisRecord[];
  identityLookups: IdentityCheckRecord[];
  discoveredCrossChecks: CrossCheckRule[];
}

export interface DerivedEvidenceStatus {
  status: EvidenceInvestigationStatus;
  linkedCrossChecks: CrossCheckRule[];
  domainRecord?: DomainAnalysisRecord;
  identityRecord?: IdentityCheckRecord;
}

export function deriveEvidenceStatus(
  caseDef: CaseDefinition,
  evidence: EvidenceDefinition,
  ctx: EvidenceStatusContext
): DerivedEvidenceStatus {
  const linkedCrossChecks = ctx.discoveredCrossChecks.filter(
    (rule) => rule.evidenceA === evidence.id || rule.evidenceB === evidence.id
  );

  let domainRecord: DomainAnalysisRecord | undefined;
  let identityRecord: IdentityCheckRecord | undefined;

  if (evidence.inspectTarget?.tool === 'domain') {
    const normalizedTarget = normalizeDomainQuery(evidence.inspectTarget.query);
    domainRecord = ctx.domainLookups.find(
      (r) => r.domain.toLowerCase() === normalizedTarget || r.linkedEvidenceId === evidence.id
    );
  } else {
    domainRecord = ctx.domainLookups.find((r) => r.linkedEvidenceId === evidence.id);
  }

  if (evidence.inspectTarget?.tool === 'identity') {
    const normalizedTarget = normalizeIdentityQuery(evidence.inspectTarget.query);
    identityRecord = ctx.identityLookups.find(
      (r) =>
        r.normalizedKey.toLowerCase() === normalizedTarget ||
        r.query.toLowerCase() === evidence.inspectTarget?.query.toLowerCase() ||
        r.linkedEvidenceId === evidence.id
    );
  } else {
    identityRecord = ctx.identityLookups.find((r) => r.linkedEvidenceId === evidence.id);
  }

  // Fallback localization lookup from caseDef if lookup came from raw store
  if (domainRecord) {
    domainRecord =
      caseDef.domainRecords.find((r) => r.domain === domainRecord!.domain) ?? domainRecord;
  }
  if (identityRecord) {
    identityRecord =
      caseDef.identityRecords.find((r) => r.normalizedKey === identityRecord!.normalizedKey) ??
      identityRecord;
  }

  let status: EvidenceInvestigationStatus = ctx.discoveredEvidenceIds.includes(evidence.id)
    ? 'inspected'
    : 'unexamined';

  if (linkedCrossChecks.some((r) => r.resultType === 'contradiction')) {
    status = 'contradicted';
  } else if (linkedCrossChecks.some((r) => r.resultType === 'confirmation')) {
    status = 'corroborated';
  } else if (domainRecord) {
    status = domainRecord.riskNotes.length > 0 ? 'verified_risk' : 'verified_consistent';
  } else if (identityRecord) {
    status = identityRecord.status === 'verified' ? 'verified_consistent' : 'verified_risk';
  } else if (evidence.inspectTarget && ctx.discoveredEvidenceIds.includes(evidence.id)) {
    status = 'needs_verification';
  }

  return {
    status,
    linkedCrossChecks,
    domainRecord,
    identityRecord,
  };
}

export function analyzeCrossCheckMismatch(
  caseDef: CaseDefinition,
  evidenceIdA: string,
  evidenceIdB: string,
  lang: GameLanguage
): string {
  const evA = caseDef.evidences.find((e) => e.id === evidenceIdA);
  const evB = caseDef.evidences.find((e) => e.id === evidenceIdB);
  if (!evA || !evB) {
    return lang === 'en'
      ? 'Select two distinct inspected clues to compare.'
      : 'Selecione dois indícios examinados distintos para comparar.';
  }

  if (evA.sourceApp === evB.sourceApp) {
    return lang === 'en'
      ? `Both clues come from the same channel (${evA.sourceLabel}). Cross-checks work best when comparing a claim against an independent source (such as Local Records, headers, or technical tools).`
      : `Ambos os indícios vêm do mesmo canal (${evA.sourceLabel}). O cruzamento é mais útil quando confronta uma alegação com uma fonte independente (como ConsultaLocal, cabeçalhos ou ferramentas técnicas).`;
  }

  if (evA.inspectTarget || evB.inspectTarget) {
    return lang === 'en'
      ? 'No direct contradiction or confirmation between these two clues alone. If either detail cites a domain, tax ID, or sender, run it through the Domain or Identity verifier too.'
      : 'Esses dois indícios isolados não formam uma contradição ou confirmação direta. Se algum deles citar domínio, CNPJ ou remetente, verifique também nas abas Domínio ou Identidade.';
  }

  return lang === 'en'
    ? 'These two clues describe separate aspects of the situation and do not directly confirm or contradict each other.'
    : 'Esses dois indícios tratam de aspectos distintos do caso e não se confirmam nem se contradizem diretamente.';
}

export interface ProgressiveHintResult {
  tier: 1 | 2 | 3;
  title: string;
  body: string;
  targetApp?: CaseAppId;
}

const APP_DISPLAY: Record<GameLanguage, Record<CaseAppId, string>> = {
  'pt-BR': {
    messages: 'ZapVer Mensagens',
    email: 'CaixaPostal E-mail',
    browser: 'NavegaBR',
    social: 'ConectaBR',
    records: 'ConsultaLocal',
    videos: 'TelaFio Vídeos',
    files: 'Arquivos Locais',
  },
  en: {
    messages: 'ZapVer Messages',
    email: 'CaixaPostal Email',
    browser: 'NavegaBR',
    social: 'ConectaBR',
    records: 'Local Records',
    videos: 'TelaFio Videos',
    files: 'Local Files',
  },
};

export function getProgressiveCaseHint(
  caseDef: CaseDefinition,
  state: {
    visitedApps: CaseAppId[];
    discoveredEvidenceIds: string[];
    domainLookups: DomainAnalysisRecord[];
    identityLookups: IdentityCheckRecord[];
    discoveredCrossChecks: CrossCheckRule[];
  },
  tier: 1 | 2 | 3,
  lang: GameLanguage
): ProgressiveHintResult {
  const appLabels = APP_DISPLAY[lang];
  const criticalUnseen = caseDef.evidences.filter(
    (e) =>
      (e.relevance === 'critical' || e.relevance === 'supporting') &&
      !state.discoveredEvidenceIds.includes(e.id)
  );
  const customHints = caseDef.progressiveHints;

  // Tier 1: Source / Channel direction without spoiling the clue
  if (tier === 1) {
    if (customHints?.level1 && criticalUnseen.length > 0) {
      return {
        tier: 1,
        title: lang === 'en' ? '1. Where to look next' : '1. Por onde começar',
        body: customHints.level1,
        targetApp: customHints.targetApp ?? criticalUnseen[0].sourceApp,
      };
    }

    const unvisitedApp = caseDef.apps.find((app) => !state.visitedApps.includes(app));
    if (unvisitedApp) {
      return {
        tier: 1,
        title: lang === 'en' ? '1. Channel still unread' : '1. Canal ainda não aberto',
        body:
          lang === 'en'
            ? `You haven't checked ${appLabels[unvisitedApp]} yet. Worth peeking inside to see if the other side of the story matches.`
            : `Você ainda não abriu ${appLabels[unvisitedApp]} por aqui. Vale dar uma espiada para ver se o outro lado da história bate.`,
        targetApp: unvisitedApp,
      };
    }

    if (criticalUnseen.length > 0) {
      const nextSource = criticalUnseen[0].sourceApp;
      return {
        tier: 1,
        title: lang === 'en' ? '1. Detail worth a second look' : '1. Detalhe que vale reler',
        body:
          lang === 'en'
            ? `Take another calm look inside ${appLabels[nextSource]} (${criticalUnseen[0].sourceLabel}) — there's still a concrete detail there waiting to be clicked.`
            : `Dá uma relida com calma em ${appLabels[nextSource]} (${criticalUnseen[0].sourceLabel}): ainda tem um detalhe bem concreto ali esperando um clique.`,
        targetApp: nextSource,
      };
    }

    return {
      tier: 1,
      title: lang === 'en' ? '1. You already have the leads' : '1. As pistas já estão na mesa',
      body:
        lang === 'en'
          ? 'You’ve uncovered the key clues already. Now double-check any addresses or profiles in Verification Tools and see how the pieces fit.'
          : 'As pistas principais já estão na sua mão. Agora vale conferir endereços ou perfis nas Ferramentas e ver se tudo fecha junto.',
    };
  }

  // Tier 2: Verification discipline — domain / identity / independent check
  if (tier === 2) {
    const pendingDomain = caseDef.domainRecords.find(
      (dr) => !state.domainLookups.some((looked) => looked.domain === dr.domain)
    );
    const pendingIdentity = caseDef.identityRecords.find(
      (ir) => !state.identityLookups.some((looked) => looked.normalizedKey === ir.normalizedKey)
    );

    if (customHints?.level2 && (pendingDomain || pendingIdentity || criticalUnseen.length > 0)) {
      return {
        tier: 2,
        title: lang === 'en' ? '2. What to double-check' : '2. O que vale conferir',
        body: customHints.level2,
        targetApp: criticalUnseen[0]?.sourceApp,
      };
    }

    if (pendingDomain) {
      return {
        tier: 2,
        title: lang === 'en' ? '2. Check the web address' : '2. Vale checar o endereço do site',
        body:
          lang === 'en'
            ? 'Pretty layouts are easy to fake; registration age isn’t. Test the .example address in the Domain Analyzer to see when it went live.'
            : 'Visual bonito qualquer um copia; data de criação do site, não. Jogue o endereço .example no Analisador de Domínio para ver quem registrou e quando.',
      };
    }

    if (pendingIdentity) {
      const kindLabel =
        pendingIdentity.kind === 'cnpj'
          ? 'CNPJ'
          : pendingIdentity.kind === 'email_header'
            ? lang === 'en'
              ? 'email sender domain'
              : 'remetente ou cabeçalho do e-mail'
            : pendingIdentity.kind === 'social_handle'
              ? lang === 'en'
                ? '@handle or profile'
                : '@perfil social'
              : lang === 'en'
                ? 'phone number'
                : 'número de telefone';
      return {
        tier: 2,
        title: lang === 'en' ? '2. Verify who is behind it' : '2. Confirme quem está por trás',
        body:
          lang === 'en'
            ? `Try running the ${kindLabel} mentioned in this case through the Identity Verifier to see if the registration actually matches.`
            : `Teste o ${kindLabel} que aparece no caso lá no Verificador de Identidade para conferir se o dono bate com a história.`,
      };
    }

    if (criticalUnseen.length > 0) {
      return {
        tier: 2,
        title: lang === 'en' ? '2. Look for hard facts' : '2. Foque nos dados concretos',
        body:
          lang === 'en'
            ? `Look inside ${criticalUnseen[0].sourceLabel} for tangible facts — dates, recipient names, official policies, or headers — rather than the urgent tone.`
            : `Repare em ${criticalUnseen[0].sourceLabel} nos dados práticos — datas, nome de quem recebe, regras oficiais ou cabeçalhos — mais do que no tom de pressa.`,
        targetApp: criticalUnseen[0].sourceApp,
      };
    }

    return {
      tier: 2,
      title: lang === 'en' ? '2. Put two clues side by side' : '2. Coloque duas pistas lado a lado',
      body:
        lang === 'en'
          ? 'Technical checks are done! Open the Compare tab in Verification Tools to pair two clues and test if they back each other up or clash.'
          : 'As consultas técnicas já estão feitas! Abra a aba Comparar nas Ferramentas e junte duas pistas para ver se elas se confirmam ou se desmentem.',
    };
  }

  // Tier 3: Analytical connection question without naming the verdict
  if (customHints?.level3) {
    return {
      tier: 3,
      title: lang === 'en' ? '3. Connecting the dots' : '3. Juntando as peças',
      body: customHints.level3,
    };
  }

  const missingRule = caseDef.crossCheckRules.find(
    (rule) => !state.discoveredCrossChecks.some((found) => found.id === rule.id)
  );
  if (missingRule) {
    const evA = caseDef.evidences.find((e) => e.id === missingRule.evidenceA);
    const evB = caseDef.evidences.find((e) => e.id === missingRule.evidenceB);
    if (evA && evB) {
      return {
        tier: 3,
        title: lang === 'en' ? '3. Side-by-side comparison' : '3. Comparação que esclarece',
        body:
          lang === 'en'
            ? `Compare what “${evA.sourceLabel}” claims with what “${evB.sourceLabel}” actually shows. Do the names, dates, and details match?`
            : `Coloque o que aparece em “${evA.sourceLabel}” frente a frente com “${evB.sourceLabel}”. Os nomes, datas e detalhes realmente batem?`,
      };
    }
  }

  return {
    tier: 3,
    title: lang === 'en' ? '3. Trust what you can prove' : '3. Decida pelo que dá para provar',
    body:
      lang === 'en'
        ? 'Ask yourself honestly: did you find concrete proof of a scam, consistent proof that it’s real, or do key gaps leave genuine doubt?'
        : 'Olhando para tudo junto: você achou sinal claro de golpe, confirmação consistente de que é real, ou faltam peças para cravar qualquer um dos dois?',
  };
}

export interface EvaluateDecisionInput {
  caseDef: CaseDefinition;
  chosenVerdict: VerdictCategory;
  chosenReasoningId: string;
  selectedEvidenceIds: string[];
  discoveredEvidenceIds: string[];
  registeredEvidenceIds: string[];
  usedTools: Array<'domain' | 'identity' | 'crosscheck'>;
  discoveredCrossChecks: string[];
  matchedDomainQueries?: string[];
  matchedIdentityQueries?: string[];
  workingHypothesis?: WorkingHypothesis | null;
  hintTierUsed?: number;
}

export function evaluateDecision(input: EvaluateDecisionInput): CompletedCaseReport {
  const {
    caseDef,
    chosenVerdict,
    chosenReasoningId,
    selectedEvidenceIds,
    discoveredEvidenceIds,
    registeredEvidenceIds,
    usedTools,
    discoveredCrossChecks,
    matchedDomainQueries,
    matchedIdentityQueries,
    workingHypothesis,
    hintTierUsed,
  } = input;

  const isCorrect = chosenVerdict === caseDef.expectedVerdict;

  const criticalEvidences = caseDef.evidences.filter((e) => e.relevance === 'critical');
  const supportingEvidences = caseDef.evidences.filter((e) => e.relevance === 'supporting');
  const relevantTotal = Math.max(1, criticalEvidences.length + supportingEvidences.length);

  const relevantDiscoveredCount = caseDef.evidences.filter(
    (e) =>
      (e.relevance === 'critical' || e.relevance === 'supporting') &&
      discoveredEvidenceIds.includes(e.id)
  ).length;

  const discoveryPoints = Math.round((relevantDiscoveredCount / relevantTotal) * 20);

  // Selected supporting evidence in the final decision (up to 3)
  const criticalSelected = selectedEvidenceIds.filter((id) =>
    criticalEvidences.some((e) => e.id === id)
  ).length;
  const supportingSelected = selectedEvidenceIds.filter((id) =>
    supportingEvidences.some((e) => e.id === id)
  ).length;
  const noiseSelected = selectedEvidenceIds.filter((id) =>
    caseDef.evidences.some((e) => e.id === id && e.relevance === 'noise')
  ).length;

  const rawRegistrationScore = Math.min(
    15,
    criticalSelected * 5 + supportingSelected * 3 - noiseSelected * 2
  );
  const registrationPoints = Math.max(0, rawRegistrationScore);

  // Evaluate genuine tool verification rather than raw clicks
  const domainLookupsMatchedCount =
    matchedDomainQueries !== undefined
      ? Math.min(
          caseDef.domainRecords.length,
          new Set(matchedDomainQueries.map((d) => normalizeDomainQuery(d))).size
        )
      : usedTools.includes('domain')
        ? caseDef.domainRecords.length
        : 0;

  const identityLookupsMatchedCount =
    matchedIdentityQueries !== undefined
      ? Math.min(
          caseDef.identityRecords.length,
          new Set(matchedIdentityQueries.map((i) => normalizeIdentityQuery(i))).size
        )
      : usedTools.includes('identity')
        ? caseDef.identityRecords.length
        : 0;

  const crossChecksMatchedCount = discoveredCrossChecks.length;

  let toolWeightTotal = 0;
  let toolWeightEarned = 0;

  if (caseDef.domainRecords.length > 0) {
    toolWeightTotal += 1;
    if (domainLookupsMatchedCount > 0) {
      toolWeightEarned += 0.65 + 0.35 * (domainLookupsMatchedCount / caseDef.domainRecords.length);
    }
  }
  if (caseDef.identityRecords.length > 0) {
    toolWeightTotal += 1;
    if (identityLookupsMatchedCount > 0) {
      toolWeightEarned +=
        0.65 + 0.35 * (identityLookupsMatchedCount / caseDef.identityRecords.length);
    }
  }
  if (caseDef.crossCheckRules.length > 0) {
    toolWeightTotal += 1;
    if (crossChecksMatchedCount > 0) {
      toolWeightEarned += 1;
    } else if (usedTools.includes('crosscheck') && relevantDiscoveredCount >= 2) {
      toolWeightEarned += 0.35;
    }
  }

  const toolsPoints =
    toolWeightTotal > 0 ? Math.min(15, Math.round((toolWeightEarned / toolWeightTotal) * 15)) : 15;

  // Grounding check so blind guessing without investigating isn't rewarded like deduction
  const hasMinimalGrounding =
    relevantDiscoveredCount >= 2 ||
    (relevantTotal <= 1 && relevantDiscoveredCount >= 1) ||
    domainLookupsMatchedCount > 0 ||
    identityLookupsMatchedCount > 0;

  const verdictPoints = isCorrect ? (hasMinimalGrounding ? 40 : 20) : 0;

  const chosenReasoning = caseDef.reasoningOptions.find((r) => r.id === chosenReasoningId);
  const synthesisPoints = chosenReasoning?.isBestSynthesis
    ? hasMinimalGrounding || selectedEvidenceIds.length > 0
      ? 10
      : 5
    : 0;

  // Bonus points: cross-checks + easter eggs
  const crossCheckBonus = discoveredCrossChecks.reduce((acc, ruleId) => {
    const rule = caseDef.crossCheckRules.find((r) => r.id === ruleId);
    return acc + (rule ? Math.min(10, Math.round(rule.bonusPoints / 2)) : 0);
  }, 0);

  const easterEggBonus = caseDef.evidences
    .filter((e) => e.relevance === 'easter_egg' && discoveredEvidenceIds.includes(e.id))
    .reduce((acc) => acc + 5, 0);

  const bonusPoints = Math.min(15, crossCheckBonus + easterEggBonus);

  const total = Math.min(
    100,
    verdictPoints +
      discoveryPoints +
      registrationPoints +
      toolsPoints +
      synthesisPoints +
      bonusPoints
  );

  let grade: ScoreBreakdown['grade'] = 'C';
  if (isCorrect && total >= 90) {
    grade = 'S';
  } else if (isCorrect && total >= 75) {
    grade = 'A';
  } else if (total >= 55) {
    grade = 'B';
  }

  let quality: InvestigationQualityTier = 'partial';
  if (isCorrect) {
    if (!hasMinimalGrounding) {
      quality = 'lucky_guess';
    } else if (
      relevantDiscoveredCount >= Math.ceil(relevantTotal * 0.75) &&
      registrationPoints >= 10 &&
      toolsPoints >= 10 &&
      noiseSelected === 0
    ) {
      quality = 'rigorous';
    } else if (
      relevantDiscoveredCount >= Math.max(2, Math.ceil(relevantTotal * 0.5)) &&
      toolsPoints >= 6
    ) {
      quality = 'solid';
    } else {
      quality = 'partial';
    }
  } else if (!hasMinimalGrounding) {
    quality = 'premature';
  }

  const processAudit: InvestigationProcessAudit = {
    quality,
    relevantDiscoveredCount,
    relevantTotalCount: relevantTotal,
    noiseAttachedCount: noiseSelected,
    domainLookupsMatchedCount,
    domainRecordsTotalCount: caseDef.domainRecords.length,
    identityLookupsMatchedCount,
    identityRecordsTotalCount: caseDef.identityRecords.length,
    crossChecksFoundCount: crossChecksMatchedCount,
    crossChecksTotalCount: caseDef.crossCheckRules.length,
    workingHypothesis: workingHypothesis ?? null,
    hintTierUsed: hintTierUsed ?? 0,
  };

  return {
    caseId: caseDef.id,
    completedAt: new Date().toISOString(),
    chosenVerdict,
    chosenReasoningId,
    selectedEvidenceIds: [...selectedEvidenceIds],
    discoveredEvidenceIds: [...discoveredEvidenceIds],
    registeredEvidenceIds: [...registeredEvidenceIds],
    usedTools: [...usedTools],
    discoveredCrossChecks: [...discoveredCrossChecks],
    isCorrect,
    score: {
      verdictPoints,
      discoveryPoints,
      registrationPoints,
      toolsPoints,
      synthesisPoints,
      bonusPoints,
      total,
      maxPossible: 100,
      grade,
    },
    processAudit,
  };
}

export function deriveProcessAuditFromReport(
  caseDef: CaseDefinition,
  report: CompletedCaseReport
): InvestigationProcessAudit {
  if (report.processAudit) return report.processAudit;

  const relevantEvidences = caseDef.evidences.filter(
    (e) => e.relevance === 'critical' || e.relevance === 'supporting'
  );
  const relevantTotal = Math.max(1, relevantEvidences.length);
  const relevantDiscoveredCount = relevantEvidences.filter((e) =>
    report.discoveredEvidenceIds.includes(e.id)
  ).length;
  const noiseAttachedCount = report.selectedEvidenceIds.filter((id) =>
    caseDef.evidences.some((e) => e.id === id && e.relevance === 'noise')
  ).length;

  const hasMinimalGrounding =
    relevantDiscoveredCount >= 2 ||
    (relevantTotal <= 1 && relevantDiscoveredCount >= 1) ||
    report.usedTools.includes('domain') ||
    report.usedTools.includes('identity');

  let quality: InvestigationQualityTier = 'partial';
  if (report.isCorrect) {
    if (!hasMinimalGrounding) {
      quality = 'lucky_guess';
    } else if (report.score.grade === 'S' && noiseAttachedCount === 0) {
      quality = 'rigorous';
    } else if (report.score.total >= 70) {
      quality = 'solid';
    }
  } else if (!hasMinimalGrounding) {
    quality = 'premature';
  }

  return {
    quality,
    relevantDiscoveredCount,
    relevantTotalCount: relevantTotal,
    noiseAttachedCount,
    domainLookupsMatchedCount: report.usedTools.includes('domain')
      ? caseDef.domainRecords.length
      : 0,
    domainRecordsTotalCount: caseDef.domainRecords.length,
    identityLookupsMatchedCount: report.usedTools.includes('identity')
      ? caseDef.identityRecords.length
      : 0,
    identityRecordsTotalCount: caseDef.identityRecords.length,
    crossChecksFoundCount: report.discoveredCrossChecks.length,
    crossChecksTotalCount: caseDef.crossCheckRules.length,
  };
}

export interface InvestigatorRankInfo {
  title: string;
  level: number;
  nextThreshold: number | null;
}

export function getInvestigatorRank(
  reports: Record<string, CompletedCaseReport>
): InvestigatorRankInfo {
  const totalScore = Object.values(reports).reduce((sum, r) => sum + r.score.total, 0);

  if (totalScore >= 800) {
    return { title: 'Auditor Digital Principal', level: 6, nextThreshold: null };
  }
  if (totalScore >= 460) {
    return { title: 'Perito Digital Sênior', level: 5, nextThreshold: 800 };
  }
  if (totalScore >= 340) {
    return { title: 'Investigador Especialista', level: 4, nextThreshold: 460 };
  }
  if (totalScore >= 220) {
    return { title: 'Analista de Evidências', level: 3, nextThreshold: 340 };
  }
  if (totalScore >= 90) {
    return { title: 'Verificador Júnior', level: 2, nextThreshold: 220 };
  }
  return { title: 'Recruta de Triagem', level: 1, nextThreshold: 90 };
}

export function isCaseUnlocked(
  caseIndex: number,
  cases: CaseDefinition[],
  reports: Record<string, CompletedCaseReport>,
  freeMode: boolean
): boolean {
  if (freeMode || caseIndex === 0) return true;
  const target = cases[caseIndex];
  if (!target) return false;

  if (target.isBonus) {
    // Original bonus case unlocks once the first 5 core cases are completed
    const initialCoreCases = cases.filter((c) => !c.isBonus && c.number <= 5);
    return initialCoreCases.every((c) => Boolean(reports[c.id]));
  }

  // Case 07 unlocks once Case 05 or bonus Case 06 is completed, preventing deadlocks
  if (target.number === 7) {
    const case05 = cases.find((c) => c.number === 5);
    const case06 = cases[caseIndex - 1];
    return Boolean((case05 && reports[case05.id]) || (case06 && reports[case06.id]));
  }

  const previous = cases[caseIndex - 1];
  return Boolean(previous && reports[previous.id]);
}
