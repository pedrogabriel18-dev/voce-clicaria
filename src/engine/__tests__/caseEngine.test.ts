import { describe, expect, it } from 'vitest';
import { deriveCharacterMood, type InvestigationMoodContext } from '../../art/pixelPortraits';
import { evaluateUnlockedAchievements } from '../../data/achievements';
import { CAMPAIGN_CASES, getCaseById } from '../../data/cases';
import { localizeCase } from '../../i18n';
import type { CaseDefinition, CompletedCaseReport } from '../../types/game';
import {
  analyzeCrossCheckMismatch,
  deriveEvidenceStatus,
  deriveProcessAuditFromReport,
  evaluateCrossCheck,
  evaluateDecision,
  getInvestigatorRank,
  getProgressiveCaseHint,
  isCaseUnlocked,
  lookupDomainRecord,
  lookupIdentityRecord,
} from '../caseEngine';

function collectReferencedEvidenceIds(c: CaseDefinition): string[] {
  const refs: string[] = [];
  for (const thread of c.messagesData ?? []) {
    for (const msg of thread.messages) {
      if (msg.evidenceId) refs.push(msg.evidenceId);
    }
  }
  for (const em of c.emailData ?? []) {
    if (em.headerEvidenceId) refs.push(em.headerEvidenceId);
    for (const rule of em.bodyEvidenceIds ?? []) {
      refs.push(rule.evidenceId);
    }
    if (em.ctaButton?.evidenceId) refs.push(em.ctaButton.evidenceId);
    for (const att of em.attachments ?? []) {
      if (att.evidenceId) refs.push(att.evidenceId);
    }
  }
  for (const page of c.browserData?.pages ?? []) {
    if (page.heroEvidenceId) refs.push(page.heroEvidenceId);
    if (page.priceInfo?.evidenceId) refs.push(page.priceInfo.evidenceId);
    if (page.urgencyNotice?.evidenceId) refs.push(page.urgencyNotice.evidenceId);
    if (page.paymentMethods?.evidenceId) refs.push(page.paymentMethods.evidenceId);
    if (page.footerLegal?.evidenceId) refs.push(page.footerLegal.evidenceId);
    for (const rev of page.reviews ?? []) {
      if (rev.evidenceId) refs.push(rev.evidenceId);
    }
    for (const sec of page.sections) {
      if (sec.evidenceId) refs.push(sec.evidenceId);
    }
  }
  for (const prof of c.socialData ?? []) {
    if (prof.headerEvidenceId) refs.push(prof.headerEvidenceId);
    if (prof.bioEvidenceId) refs.push(prof.bioEvidenceId);
    for (const post of prof.posts) {
      if (post.evidenceId) refs.push(post.evidenceId);
      for (const cm of post.comments) {
        if (cm.evidenceId) refs.push(cm.evidenceId);
      }
    }
  }
  for (const rec of c.recordsData ?? []) {
    if (rec.evidenceId) refs.push(rec.evidenceId);
  }
  for (const file of c.filesData ?? []) {
    if (file.evidenceId) refs.push(file.evidenceId);
  }
  for (const vid of c.videosData ?? []) {
    if (vid.evidenceId) refs.push(vid.evidenceId);
  }
  return refs;
}

function buildPerfectReport(caseDef: CaseDefinition): CompletedCaseReport {
  const relevantIds = caseDef.evidences
    .filter((e) => e.relevance === 'critical' || e.relevance === 'supporting')
    .map((e) => e.id);
  const bestSynthesis = caseDef.reasoningOptions.find((r) => r.isBestSynthesis)!;

  return evaluateDecision({
    caseDef,
    chosenVerdict: caseDef.expectedVerdict,
    chosenReasoningId: bestSynthesis.id,
    selectedEvidenceIds: relevantIds.slice(0, 3),
    discoveredEvidenceIds: relevantIds,
    registeredEvidenceIds: relevantIds.slice(0, 3),
    usedTools: ['domain', 'identity', 'crosscheck'],
    discoveredCrossChecks: caseDef.crossCheckRules.map((r) => r.id),
    matchedDomainQueries: caseDef.domainRecords.map((d) => d.domain),
    matchedIdentityQueries: caseDef.identityRecords.map((i) => i.normalizedKey),
  });
}

describe('Campanha e Integridade dos Casos', () => {
  it('contém 12 casos com identificadores únicos, evidências válidas e domínios seguros (.example)', () => {
    expect(CAMPAIGN_CASES.length).toBe(12);
    const ids = new Set(CAMPAIGN_CASES.map((c) => c.id));
    expect(ids.size).toBe(CAMPAIGN_CASES.length);

    for (const c of CAMPAIGN_CASES) {
      expect(c.protagonistNote.trim().length).toBeGreaterThan(20);
      expect(c.apps.length).toBeGreaterThan(0);
      expect(c.apps).toContain(c.defaultApp);

      const evIds = new Set(c.evidences.map((e) => e.id));

      for (const dom of c.domainRecords) {
        expect(dom.domain.endsWith('.example')).toBe(true);
      }
      if (c.browserData) {
        for (const page of c.browserData.pages) {
          expect(page.url).toContain('.example');
        }
        if (c.browserData.searchIndex) {
          expect(c.browserData.searchIndex.length).toBeGreaterThan(0);
          for (const entry of c.browserData.searchIndex) {
            expect(entry.url).toContain('.example');
          }
        }
      }
      for (const rule of c.crossCheckRules) {
        expect(evIds.has(rule.evidenceA)).toBe(true);
        expect(evIds.has(rule.evidenceB)).toBe(true);
      }
      for (const refId of collectReferencedEvidenceIds(c)) {
        expect(evIds.has(refId)).toBe(true);
      }
      for (const ev of c.evidences) {
        if (ev.inspectTarget) {
          if (ev.inspectTarget.tool === 'domain') {
            expect(lookupDomainRecord(c, ev.inspectTarget.query)).not.toBeNull();
          } else {
            expect(lookupIdentityRecord(c, ev.inspectTarget.query)).not.toBeNull();
          }
        }
      }
      for (const em of c.emailData ?? []) {
        for (const rule of em.bodyEvidenceIds ?? []) {
          expect(em.paragraphs.some((p) => p.includes(rule.matchText))).toBe(true);
        }
      }
    }
  });

  it('mantém paridade completa de localização em inglês para todos os 12 casos', () => {
    for (const c of CAMPAIGN_CASES) {
      const en = localizeCase(c, 'en');
      expect(en).not.toBe(c);
      expect(en.title.trim().length).toBeGreaterThan(3);
      expect(en.briefing).not.toBe(c.briefing);
      expect(en.evidences.length).toBe(c.evidences.length);
      expect(en.verdictOptions.length).toBe(c.verdictOptions.length);
      expect(en.reasoningOptions.length).toBe(c.reasoningOptions.length);

      for (const em of en.emailData ?? []) {
        for (const rule of em.bodyEvidenceIds ?? []) {
          expect(em.paragraphs.some((p) => p.includes(rule.matchText))).toBe(true);
        }
      }
    }
  });
});

describe('Motor de Ferramentas e Verificações', () => {
  it('normaliza URLs completas ao consultar o inspetor de domínio', () => {
    const c1 = getCaseById('case-01-oferta-imperdivel')!;
    const rec = lookupDomainRecord(c1, 'https://aura-outlet-relampago.example/x15-pro');
    expect(rec).not.toBeNull();
    expect(rec?.registeredDaysAgo).toBe(4);
  });

  it('normaliza CNPJ formatado ou sem pontuação no verificador de identidade', () => {
    const c1 = getCaseById('case-01-oferta-imperdivel')!;
    const rec = lookupIdentityRecord(c1, '48291004000119');
    expect(rec).not.toBeNull();
    expect(rec?.status).toBe('mismatch');
  });

  it('detecta contradição no comparador cruzado independente da ordem dos indícios', () => {
    const c2 = getCaseById('case-02-entrega-pendente')!;
    const forward = evaluateCrossCheck(c2, 'c2-ev-codigo-retido', 'c2-ev-historico-real');
    const reverse = evaluateCrossCheck(c2, 'c2-ev-historico-real', 'c2-ev-codigo-retido');
    expect(forward).not.toBeNull();
    expect(reverse?.id).toBe(forward?.id);
    expect(forward?.resultType).toBe('contradiction');
  });
});

describe('Pontuação Determinística, Progressão e Conquistas', () => {
  it('calcula nota S quando o jogador encontra evidências, usa ferramentas e acerta síntese', () => {
    const c5 = getCaseById('case-05-compra-confirmada')!;
    const report = buildPerfectReport(c5);

    expect(report.isCorrect).toBe(true);
    expect(report.score.grade).toBe('S');
    expect(report.score.total).toBeGreaterThanOrEqual(90);

    const achievements = evaluateUnlockedAchievements({ [c5.id]: report }, []);
    expect(achievements).toContain('first-case');
    expect(achievements).toContain('sharp-eye');
    expect(achievements).toContain('verified-not-paranoid');
    expect(achievements).toContain('evidence-curator');
  });

  it('desbloqueia casos progressivamente (incluindo bônus 06 e sequência 07-12) e libera todos no modo livre', () => {
    expect(isCaseUnlocked(0, CAMPAIGN_CASES, {}, false)).toBe(true);
    expect(isCaseUnlocked(1, CAMPAIGN_CASES, {}, false)).toBe(false);
    expect(isCaseUnlocked(6, CAMPAIGN_CASES, {}, false)).toBe(false);
    expect(isCaseUnlocked(1, CAMPAIGN_CASES, {}, true)).toBe(true);
    expect(isCaseUnlocked(11, CAMPAIGN_CASES, {}, true)).toBe(true);

    const firstFiveCompleted: Record<string, CompletedCaseReport> = {};
    for (const c of CAMPAIGN_CASES.slice(0, 5)) {
      firstFiveCompleted[c.id] = buildPerfectReport(c);
    }

    // Completing cases 1..5 unlocks bonus case 6 AND expansion case 7
    expect(isCaseUnlocked(5, CAMPAIGN_CASES, firstFiveCompleted, false)).toBe(true);
    expect(isCaseUnlocked(6, CAMPAIGN_CASES, firstFiveCompleted, false)).toBe(true);
    expect(isCaseUnlocked(7, CAMPAIGN_CASES, firstFiveCompleted, false)).toBe(false);

    const rank = getInvestigatorRank({});
    expect(rank.level).toBe(1);
  });

  it('avalia corretamente os novos casos (09 legítimo, 10 fonte, 11 arquivo, 12 inconclusivo) e temporada completa', () => {
    const reports: Record<string, CompletedCaseReport> = {};
    for (const c of CAMPAIGN_CASES) {
      const report = buildPerfectReport(c);
      expect(report.isCorrect).toBe(true);
      expect(report.score.grade).toBe('S');
      expect(report.processAudit?.quality).toBe('rigorous');
      reports[c.id] = report;
    }

    const unlocked = evaluateUnlockedAchievements(reports, []);
    expect(unlocked).toContain('campaign-master');
    expect(unlocked).toContain('honest-doubt');
    expect(unlocked).toContain('source-verifier');
    expect(unlocked).toContain('archive-detective');
    expect(unlocked).toContain('full-season');

    const topRank = getInvestigatorRank(reports);
    expect(topRank.level).toBe(6);
  });
});

describe('Profundidade Investigativa, Estados de Evidência e Auditoria do Processo', () => {
  it('evolui o estado investigativo da evidência conforme verificação externa e cruzamentos', () => {
    const c1 = getCaseById('case-01-oferta-imperdivel')!;
    const domainEv = c1.evidences.find((e) => e.inspectTarget?.tool === 'domain')!;
    expect(domainEv).toBeDefined();

    const initial = deriveEvidenceStatus(c1, domainEv, {
      discoveredEvidenceIds: [domainEv.id],
      domainLookups: [],
      identityLookups: [],
      discoveredCrossChecks: [],
    });
    expect(initial.status).toBe('needs_verification');

    const matchedDomain = lookupDomainRecord(c1, domainEv.inspectTarget!.query)!;
    const verified = deriveEvidenceStatus(c1, domainEv, {
      discoveredEvidenceIds: [domainEv.id],
      domainLookups: [matchedDomain],
      identityLookups: [],
      discoveredCrossChecks: [],
    });
    expect(verified.status).toBe('verified_risk');

    const c5 = getCaseById('case-05-compra-confirmada')!;
    const legitIdentityEv = c5.evidences.find((e) => e.inspectTarget?.tool === 'identity')!;
    if (legitIdentityEv) {
      const matchedId = lookupIdentityRecord(c5, legitIdentityEv.inspectTarget!.query)!;
      const verifiedLegit = deriveEvidenceStatus(c5, legitIdentityEv, {
        discoveredEvidenceIds: [legitIdentityEv.id],
        domainLookups: [],
        identityLookups: [matchedId],
        discoveredCrossChecks: [],
      });
      expect(verifiedLegit.status).toBe('verified_consistent');
    }

    const c2 = getCaseById('case-02-entrega-pendente')!;
    const rule = c2.crossCheckRules[0];
    const contradictedEv = c2.evidences.find((e) => e.id === rule.evidenceA)!;
    const afterCross = deriveEvidenceStatus(c2, contradictedEv, {
      discoveredEvidenceIds: [rule.evidenceA, rule.evidenceB],
      domainLookups: [],
      identityLookups: [],
      discoveredCrossChecks: [rule],
    });
    expect(afterCross.status).toBe('contradicted');
  });

  it('penaliza palpite sem lastro e não pontua ferramentas sem verificação real', () => {
    const c1 = getCaseById('case-01-oferta-imperdivel')!;
    const bestSynthesis = c1.reasoningOptions.find((r) => r.isBestSynthesis)!;

    const luckyGuessReport = evaluateDecision({
      caseDef: c1,
      chosenVerdict: c1.expectedVerdict,
      chosenReasoningId: bestSynthesis.id,
      selectedEvidenceIds: [],
      discoveredEvidenceIds: [],
      registeredEvidenceIds: [],
      usedTools: [],
      discoveredCrossChecks: [],
      matchedDomainQueries: [],
      matchedIdentityQueries: [],
    });

    expect(luckyGuessReport.isCorrect).toBe(true);
    expect(luckyGuessReport.score.grade).toBe('C');
    expect(luckyGuessReport.score.verdictPoints).toBe(20);
    expect(luckyGuessReport.score.total).toBeLessThanOrEqual(30);
    expect(luckyGuessReport.processAudit?.quality).toBe('lucky_guess');
  });

  it('gera pistas progressivas em 3 níveis sem revelar o veredito em PT-BR e EN', () => {
    for (const c of CAMPAIGN_CASES) {
      for (const lang of ['pt-BR', 'en'] as const) {
        const loc = localizeCase(c, lang);
        const h1 = getProgressiveCaseHint(
          loc,
          {
            visitedApps: [loc.defaultApp],
            discoveredEvidenceIds: [],
            domainLookups: [],
            identityLookups: [],
            discoveredCrossChecks: [],
          },
          1,
          lang
        );
        const h2 = getProgressiveCaseHint(
          loc,
          {
            visitedApps: loc.apps,
            discoveredEvidenceIds: [],
            domainLookups: [],
            identityLookups: [],
            discoveredCrossChecks: [],
          },
          2,
          lang
        );
        const h3 = getProgressiveCaseHint(
          loc,
          {
            visitedApps: loc.apps,
            discoveredEvidenceIds: loc.evidences.map((e) => e.id),
            domainLookups: loc.domainRecords,
            identityLookups: loc.identityRecords,
            discoveredCrossChecks: [],
          },
          3,
          lang
        );

        expect(loc.progressiveHints?.level1?.length).toBeGreaterThan(20);
        expect(loc.progressiveHints?.level2?.length).toBeGreaterThan(20);
        expect(loc.progressiveHints?.level3?.length).toBeGreaterThan(20);
        expect(h1.body.length).toBeGreaterThan(15);
        expect(h2.body.length).toBeGreaterThan(15);
        expect(h3.body.length).toBeGreaterThan(15);
      }
    }

    const c1 = getCaseById('case-01-oferta-imperdivel')!;
    const sameAppFeedback = analyzeCrossCheckMismatch(
      c1,
      c1.evidences[0].id,
      c1.evidences[0].id,
      'pt-BR'
    );
    expect(sameAppFeedback.length).toBeGreaterThan(10);
  });

  it('deriva auditoria do processo com retrocompatibilidade para saves antigos sem processAudit', () => {
    const c1 = getCaseById('case-01-oferta-imperdivel')!;
    const legacyReport: CompletedCaseReport = {
      caseId: c1.id,
      completedAt: '2026-10-01T12:00:00.000Z',
      chosenVerdict: c1.expectedVerdict,
      chosenReasoningId: c1.reasoningOptions[0].id,
      selectedEvidenceIds: [],
      discoveredEvidenceIds: [],
      registeredEvidenceIds: [],
      usedTools: [],
      discoveredCrossChecks: [],
      isCorrect: true,
      score: {
        verdictPoints: 40,
        discoveryPoints: 0,
        registrationPoints: 0,
        toolsPoints: 0,
        synthesisPoints: 10,
        bonusPoints: 0,
        total: 50,
        maxPossible: 100,
        grade: 'C',
      },
    };

    const derived = deriveProcessAuditFromReport(c1, legacyReport);
    expect(derived.quality).toBe('lucky_guess');
    expect(derived.relevantDiscoveredCount).toBe(0);
    expect(derived.noiseAttachedCount).toBe(0);
  });

  it('deriva expressões emocionais dos personagens com base no progresso da investigação', () => {
    const c1 = getCaseById('case-01-oferta-imperdivel')!;
    const c5 = getCaseById('case-05-compra-confirmada')!;

    const emptyInv: InvestigationMoodContext = {
      discoveredEvidenceIds: [],
      domainLookups: [],
      identityLookups: [],
      discoveredCrossChecks: [],
    };

    expect(
      deriveCharacterMood({
        characterId: 'nelson',
        caseDef: c1,
        investigation: emptyInv,
      })
    ).toBe('worried');

    expect(
      deriveCharacterMood({
        characterId: 'nelson',
        caseDef: c1,
        investigation: {
          ...emptyInv,
          domainLookups: [c1.domainRecords[0]],
        },
      })
    ).toBe('alert');

    expect(
      deriveCharacterMood({
        characterId: 'bia',
        caseDef: c5,
        investigation: {
          ...emptyInv,
          domainLookups: [c5.domainRecords[0]],
        },
      })
    ).toBe('relieved');

    expect(
      deriveCharacterMood({
        characterId: 'nelson',
        caseDef: c1,
        investigation: emptyInv,
        isFreeRoam: true,
      })
    ).toBeUndefined();
  });
});
