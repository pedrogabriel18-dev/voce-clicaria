import { localizeCase } from '../i18n';
import type { ActiveInvestigationState } from '../store/useGameStore';
import type {
  CaseBriefingStructured,
  CaseDefinition,
  CaseNotebookSnapshot,
  CaseObjectiveDefinition,
  CaseObjectiveRule,
  CompletedCaseReport,
  EvaluatedCaseObjective,
  GameLanguage,
  PersistedWorldState,
} from '../types/game';
import { normalizeDomainQuery, normalizeIdentityQuery } from './caseEngine';

function buildFallbackStructuredBriefing(
  caseDef: CaseDefinition,
  lang: GameLanguage
): CaseBriefingStructured {
  const isEn = lang === 'en';
  const starterApp = caseDef.apps[0] ?? caseDef.defaultApp;
  return {
    situation: caseDef.briefing,
    context: caseDef.protagonistNote || caseDef.callerQuote,
    goal: isEn
      ? 'Gather independent evidence across the case channels, verify technical records, and determine whether the situation is fraudulent, legitimate, or inconclusive.'
      : 'Reunir evidências independentes nos canais do caso, conferir registros técnicos e determinar se a situação é fraudulenta, legítima ou inconclusiva.',
    startingPoint: isEn
      ? `Begin by opening ${starterApp.toUpperCase()} and inspecting highlighted details inside the first message or document.`
      : `Comece abrindo ${starterApp.toUpperCase()} e inspecionando os detalhes destacados na primeira mensagem ou documento.`,
  };
}

function buildFallbackObjectives(
  caseDef: CaseDefinition,
  lang: GameLanguage
): CaseObjectiveDefinition[] {
  const isEn = lang === 'en';
  const list: CaseObjectiveDefinition[] = [];
  const criticalEv = caseDef.evidences.find((e) => e.relevance === 'critical');

  if (criticalEv) {
    list.push({
      id: `${caseDef.id}-obj-ev`,
      title: isEn ? 'Inspect a key clue in the apps' : 'Examinar um indício central nos aplicativos',
      description: isEn
        ? 'Click underlined details inside messages, emails, or pages to register verifiable facts.'
        : 'Clique nos elementos sublinhados em mensagens, e-mails ou páginas para registrar fatos.',
      targetApp: criticalEv.sourceApp,
      rule: { type: 'evidence_inspected', evidenceId: criticalEv.id },
    });
  }

  if (caseDef.domainRecords.length > 0) {
    list.push({
      id: `${caseDef.id}-obj-domain`,
      title: isEn ? 'Analyze the cited domain' : 'Consultar o domínio citado no caso',
      description: isEn
        ? 'Run a WHOIS/SSL check on the address shown in the case.'
        : 'Faça a verificação de registro WHOIS/SSL para o endereço citado.',
      targetApp: 'browser',
      targetToolTab: 'domain',
      rule: { type: 'domain_checked', domain: caseDef.domainRecords[0].domain },
    });
  } else if (caseDef.identityRecords.length > 0) {
    list.push({
      id: `${caseDef.id}-obj-identity`,
      title: isEn ? 'Verify cited identity or sender' : 'Verificar identidade ou remetente citado',
      description: isEn
        ? 'Check the tax ID, handle, phone, or email header in Verification Tools.'
        : 'Consulte o CNPJ, @perfil, telefone ou remetente nas Ferramentas Técnicas.',
      targetToolTab: 'identity',
      rule: { type: 'any_identity_checked' },
    });
  }

  if (caseDef.crossCheckRules.length > 0) {
    list.push({
      id: `${caseDef.id}-obj-cross`,
      title: isEn ? 'Cross-check two related clues' : 'Cruzar duas evidências no comparador',
      description: isEn
        ? 'Compare two examined clues to reveal confirmations or contradictions.'
        : 'Compare duas pistas examinadas para revelar confirmações ou contradições.',
      optional: true,
      targetToolTab: 'crosscheck',
      rule: { type: 'crosscheck_count', count: 1 },
    });
  }

  return list;
}

function evaluateObjectiveRule(
  rule: CaseObjectiveRule,
  inv: ActiveInvestigationState,
  worldState: PersistedWorldState
): { completed: boolean; inProgress?: boolean; progressLabel?: string } {
  switch (rule.type) {
    case 'evidence_inspected': {
      const done = inv.discoveredEvidenceIds.includes(rule.evidenceId);
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'domain_checked': {
      const target = normalizeDomainQuery(rule.domain);
      const done = inv.domainLookups.some(
        (rec) => normalizeDomainQuery(rec.domain) === target
      );
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'identity_checked': {
      const target = normalizeIdentityQuery(rule.query);
      const done = inv.identityLookups.some(
        (rec) =>
          normalizeIdentityQuery(rec.normalizedKey) === target ||
          normalizeIdentityQuery(rec.query) === target
      );
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'any_identity_checked': {
      const done = inv.identityLookups.length > 0;
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'any_tool_matched': {
      const done =
        inv.domainLookups.length > 0 || inv.identityLookups.length > 0;
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'crosscheck_count': {
      const current = Math.min(inv.discoveredCrossChecks.length, rule.count);
      const done = inv.discoveredCrossChecks.length >= rule.count;
      return {
        completed: done,
        inProgress: !done && current > 0,
        progressLabel: `${current}/${rule.count}`,
      };
    }
    case 'url_visited': {
      const visited = inv.visitedUrls ?? worldState.visitedUrls;
      const cleanTarget = rule.url.replace(/\/+$/, '').toLowerCase();
      const done =
        visited.some((u) => u.replace(/\/+$/, '').toLowerCase() === cleanTarget) ||
        inv.browserTabs.some((t) =>
          t.history.some((u) => u.replace(/\/+$/, '').toLowerCase() === cleanTarget)
        );
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'file_read': {
      const done = worldState.readFileIds.includes(rule.fileId);
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'video_watched': {
      const done = worldState.videoState.watchedIds.includes(rule.videoId);
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'email_headers_viewed': {
      const viewed = inv.viewedEmailHeaderIds ?? [];
      const done = viewed.includes(rule.emailId);
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'evidence_pinned_min': {
      const current = Math.min(inv.registeredEvidenceIds.length, rule.count);
      const done = inv.registeredEvidenceIds.length >= rule.count;
      return {
        completed: done,
        inProgress: !done && current > 0,
        progressLabel: `${current}/${rule.count}`,
      };
    }
    case 'phone_notification_inspected': {
      const inspected = inv.inspectedPhoneNotificationIds ?? [];
      const done = inspected.includes(rule.notificationId);
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'phone_contact_inspected': {
      const inspected = inv.inspectedPhoneContactIds ?? [];
      const done = inspected.includes(rule.contactId);
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
    case 'phone_reply_sent': {
      const sent = inv.phoneReplyHistory?.[rule.threadId] ?? [];
      const done = rule.optionId ? sent.includes(rule.optionId) : sent.length > 0;
      return { completed: done, progressLabel: done ? '1/1' : '0/1' };
    }
  }
}

export function evaluateCaseNotebook(
  caseDef: CaseDefinition,
  inv: ActiveInvestigationState,
  worldState: PersistedWorldState,
  _reports: Record<string, CompletedCaseReport>,
  lang: GameLanguage,
  playerName?: string
): CaseNotebookSnapshot {
  const localizedCase = localizeCase(caseDef, lang, playerName);
  const briefing =
    localizedCase.structuredBriefing ?? buildFallbackStructuredBriefing(localizedCase, lang);

  const rawObjectives =
    localizedCase.objectives && localizedCase.objectives.length > 0
      ? localizedCase.objectives
      : buildFallbackObjectives(localizedCase, lang);

  const objectives: EvaluatedCaseObjective[] = rawObjectives.map((obj) => {
    const evalResult = evaluateObjectiveRule(obj.rule, inv, worldState);
    const status = evalResult.completed
      ? 'completed'
      : evalResult.inProgress
        ? 'in_progress'
        : 'not_started';
    return {
      id: obj.id,
      title: obj.title,
      description: obj.description,
      optional: Boolean(obj.optional),
      status,
      progressLabel: evalResult.progressLabel,
      targetApp: obj.targetApp,
      targetToolTab: obj.targetToolTab,
      targetPhoneApp: obj.targetPhoneApp,
      targetChatId: obj.targetChatId,
      targetSocialProfileId: obj.targetSocialProfileId,
    };
  });

  const primary = objectives.filter((o) => !o.optional);
  const optional = objectives.filter((o) => o.optional);
  const primaryCompleted = primary.filter((o) => o.status === 'completed').length;
  const optionalCompleted = optional.filter((o) => o.status === 'completed').length;
  const totalCompleted = primaryCompleted + optionalCompleted;
  const totalObjectives = objectives.length;
  const progressPct =
    totalObjectives > 0 ? Math.round((totalCompleted / totalObjectives) * 100) : 0;

  return {
    caseId: localizedCase.id,
    briefing,
    objectives,
    primaryCompleted,
    primaryTotal: primary.length,
    optionalCompleted,
    optionalTotal: optional.length,
    totalCompleted,
    totalObjectives,
    progressPct,
    allPrimaryCompleted: primary.length === 0 || primaryCompleted >= primary.length,
  };
}

export function findNewlyCompletedObjectives(
  objectives: EvaluatedCaseObjective[],
  notifiedIds: string[] = []
): EvaluatedCaseObjective[] {
  return objectives.filter(
    (obj) => obj.status === 'completed' && !notifiedIds.includes(obj.id)
  );
}
