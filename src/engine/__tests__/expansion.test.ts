import jsQR from 'jsqr';
import QRCode from 'qrcode';
import { describe, expect, it } from 'vitest';
import {
  DEVELOPER_PROFILE,
  PIX_COPIA_E_COLA_PAYLOAD,
  PIX_RANDOM_KEY,
} from '../../data/developer';
import { WORLD_EVENTS } from '../../data/world/events';
import { WORLD_VIDEOS } from '../../data/world/videos';
import { WORLD_SEARCH_INDEX, WORLD_WEB_PAGES } from '../../data/world/worldData';
import {
  applyEventToWorldState,
  getGlobalCooldownSeconds,
  selectNextWorldEvent,
  type SchedulerContext,
} from '../eventScheduler';
import { validateAvatarFile } from '../../persistence/mediaDb';
import {
  createInitialWorldState,
  migrateSavePayload,
  sanitizeDisplayName,
  sanitizePlayerHandle,
} from '../../persistence/saveMigration';
import { computeCrc16Ccitt, validatePixPayload } from '../../utils/pix';

describe('Pix Oficial e Perfil do Criador (Pedro Gabriel)', () => {
  it('mantém exatamente a chave aleatória e o payload Pix Copia e Cola especificados', () => {
    expect(PIX_RANDOM_KEY).toBe('1f63832f-e51f-422d-a1d7-af81b040dfdc');
    expect(PIX_COPIA_E_COLA_PAYLOAD).toBe(
      '00020126580014BR.GOV.BCB.PIX01361f63832f-e51f-422d-a1d7-af81b040dfdc5204000053039865802BR5925Pedro Gabriel da Silva Br6009SAO PAULO62140510x1fG0dyLOn63045E40'
    );
    expect(PIX_COPIA_E_COLA_PAYLOAD.length).toBe(157);
  });

  it('valida CRC-16 CCITT e campos EMVCo do código Pix e rejeita adulterações', () => {
    const check = validatePixPayload();
    expect(check.valid).toBe(true);
    expect(check.crcExpected).toBe('5E40');
    expect(check.crcComputed).toBe('5E40');
    expect(check.containsExpectedKey).toBe(true);
    expect(check.merchantName).toBe('Pedro Gabriel da Silva Br');
    expect(check.merchantCity).toBe('SAO PAULO');
    expect(check.txid).toBe('x1fG0dyLOn');

    const corrupted = `${PIX_COPIA_E_COLA_PAYLOAD.slice(0, -1)}1`;
    expect(validatePixPayload(corrupted).valid).toBe(false);
    expect(computeCrc16Ccitt(PIX_COPIA_E_COLA_PAYLOAD.slice(0, -4))).toBe('5E40');
  });

  it('gera QR Code legível cujo decode via jsQR retorna exatamente o payload Pix Copia e Cola', () => {
    const qr = QRCode.create(PIX_COPIA_E_COLA_PAYLOAD, {
      errorCorrectionLevel: 'M',
    });
    const moduleCount = qr.modules.size;
    const margin = 4;
    const scale = 4;
    const imgSize = (moduleCount + margin * 2) * scale;
    const rgba = new Uint8ClampedArray(imgSize * imgSize * 4);

    // Preenche fundo branco opaco
    rgba.fill(255);

    for (let row = 0; row < moduleCount; row++) {
      for (let col = 0; col < moduleCount; col++) {
        const isDark = qr.modules.get(row, col);
        if (!isDark) continue;
        const startX = (col + margin) * scale;
        const startY = (row + margin) * scale;
        for (let dy = 0; dy < scale; dy++) {
          for (let dx = 0; dx < scale; dx++) {
            const idx = ((startY + dy) * imgSize + (startX + dx)) * 4;
            rgba[idx] = 0;
            rgba[idx + 1] = 0;
            rgba[idx + 2] = 0;
            rgba[idx + 3] = 255;
          }
        }
      }
    }

    const decoded = jsQR(rgba, imgSize, imgSize);
    expect(decoded).not.toBeNull();
    expect(decoded?.data).toBe(PIX_COPIA_E_COLA_PAYLOAD);
  });

  it('preserva informações verificadas do desenvolvedor e repositórios reais', () => {
    expect(DEVELOPER_PROFILE.name).toBe('Pedro Gabriel');
    expect(DEVELOPER_PROFILE.location).toBe('Caicó, Rio Grande do Norte — Brasil');
    expect(DEVELOPER_PROFILE.signatureQuote).toBe('Believe in yourself.');
    expect(DEVELOPER_PROFILE.avatarUrl).toBeTruthy();

    const eetijaEdu = DEVELOPER_PROFILE.education.find((e) => e.id === 'edu-eetija');
    expect(eetijaEdu?.institution).toContain('Caicó');

    const repoNames = DEVELOPER_PROFILE.projects.map((p) => p.name);
    expect(repoNames).toEqual([
      'library-hub',
      'gerador-de-nome-militar',
      'ecoserido',
      'kairon-technology',
    ]);

    const igPersonal = DEVELOPER_PROFILE.links.find((l) => l.kind === 'instagram_personal');
    expect(igPersonal?.displayValue).toBe('@_pedrog18');
    expect(igPersonal?.label.toLowerCase()).toContain('pessoal');
  });
});

describe('Migração de Save v1 -> v2 e Validação de Avatar', () => {
  it('migra save v1 preservando relatórios, conquistas e configurações existentes', () => {
    const legacyV1 = JSON.stringify({
      version: 1,
      reports: {
        'case-01-oferta-imperdivel': {
          caseId: 'case-01-oferta-imperdivel',
          chosenVerdict: 'scam',
          chosenReasoningId: 'r-best',
          selectedEvidenceIds: ['ev1'],
          usedTools: ['domain'],
          discoveredCrossChecks: [],
          isCorrect: true,
          score: {
            verdictAccuracy: 50,
            evidenceQuality: 30,
            verificationDiscipline: 10,
            synthesisQuality: 10,
            total: 100,
            grade: 'S',
          },
          completedAt: '2026-10-01T12:00:00.000Z',
        },
      },
      unlockedAchievements: ['first-case', 'sharp-eye'],
      settings: {
        audioEnabled: false,
        volume: 0.7,
        ambienceEnabled: false,
        ambienceVolume: 0.2,
        reducedMotion: true,
        highContrast: false,
        freeMode: true,
      },
    });

    const migrated = migrateSavePayload(legacyV1);
    expect(migrated.version).toBe(2);
    expect(Object.keys(migrated.reports)).toEqual(['case-01-oferta-imperdivel']);
    expect(migrated.unlockedAchievements).toEqual(['first-case', 'sharp-eye']);
    expect(migrated.settings.audioEnabled).toBe(false);
    expect(migrated.settings.freeMode).toBe(true);
    expect(migrated.playerProfile.displayName).toBe('Alex Menezes');
    expect(migrated.playerProfile.handle).toBe('@alex.m');
    expect(migrated.playerProfile.hasCompletedOnboarding).toBe(true);
    expect(migrated.notificationSettings.frequency).toBe('normal');
    expect(migrated.worldState.notes.length).toBeGreaterThan(0);
  });

  it('sanitiza handles e nomes e retorna fallback seguro para JSON inválido', () => {
    expect(migrateSavePayload('{json-quebrado').version).toBe(2);
    expect(sanitizePlayerHandle('  Joao Silva!! ')).toBe('@joaosilva');
    expect(sanitizePlayerHandle('   ')).toBe('@alex.m');
    expect(sanitizeDisplayName('  Marina   Costa  ')).toBe('Marina Costa');
    expect(sanitizeDisplayName('   ')).toBe('Alex Menezes');
  });

  it('valida formatos e tamanho máximo do arquivo de avatar', () => {
    expect(validateAvatarFile({ type: 'image/png', size: 120_000, name: 'foto.png' }).ok).toBe(true);
    expect(validateAvatarFile({ type: 'image/jpeg', size: 500_000, name: 'foto.jpg' }).ok).toBe(true);
    expect(validateAvatarFile({ type: 'image/webp', size: 500_000, name: 'foto.webp' }).ok).toBe(true);

    expect(validateAvatarFile({ type: 'image/svg+xml', size: 1024, name: 'xss.svg' }).ok).toBe(false);
    expect(validateAvatarFile({ type: 'application/pdf', size: 1024, name: 'doc.pdf' }).ok).toBe(false);
    expect(validateAvatarFile({ type: 'image/png', size: 0, name: 'vazio.png' }).ok).toBe(false);
    expect(
      validateAvatarFile({ type: 'image/png', size: 3 * 1024 * 1024, name: 'gigante.png' }).ok
    ).toBe(false);
  });
});

describe('Motor de Eventos do Mundo Vivo e Integridade do Conteúdo', () => {
  function baseContext(overrides: Partial<SchedulerContext> = {}): SchedulerContext {
    return {
      activePlaytimeSec: 100,
      lastGlobalEventAtSec: 0,
      completedCaseIds: [],
      visitedUrls: [],
      watchedVideoIds: [],
      triggeredEventIds: [],
      eventLastTriggeredAt: {},
      notificationSettings: {
        enabled: true,
        frequency: 'normal',
        quietMode: false,
        soundEnabled: true,
      },
      isBlockingOverlayOpen: false,
      rareRoll: 0.9,
      ...overrides,
    };
  }

  it('respeita tempo de bloqueio, overlays modais e cooldowns globais por frequência', () => {
    expect(getGlobalCooldownSeconds('minimal')).toBe(120);
    expect(getGlobalCooldownSeconds('normal')).toBe(55);
    expect(getGlobalCooldownSeconds('frequent')).toBe(28);

    const blocked = selectNextWorldEvent(
      WORLD_EVENTS,
      baseContext({ isBlockingOverlayOpen: true })
    );
    expect(blocked).toBeNull();

    const muted = selectNextWorldEvent(
      WORLD_EVENTS,
      baseContext({
        notificationSettings: {
          enabled: false,
          frequency: 'frequent',
          quietMode: false,
          soundEnabled: true,
        },
      })
    );
    expect(muted).toBeNull();

    const duringCooldown = selectNextWorldEvent(
      WORLD_EVENTS,
      baseContext({ activePlaytimeSec: 90, lastGlobalEventAtSec: 50 })
    );
    expect(duringCooldown).toBeNull();
  });

  it('dispara consequências narrativas ao concluir casos e respeita eventos raros', () => {
    const evtAfterCase2 = selectNextWorldEvent(
      WORLD_EVENTS,
      baseContext({
        activePlaytimeSec: 120,
        lastGlobalEventAtSec: 0,
        completedCaseIds: ['case-02-entrega-pendente'],
      })
    );
    expect(evtAfterCase2?.id).toBe('evt-chat-cleide-agradecimento');

    // Evento raro só dispara com rareRoll baixo e >= 1 caso concluído
    const withoutRareRoll = selectNextWorldEvent(
      WORLD_EVENTS,
      baseContext({
        activePlaytimeSec: 200,
        completedCaseIds: ['case-01-oferta-imperdivel'],
        triggeredEventIds: ['evt-news-liquidacao-alerta', 'evt-video-frete-novo', 'evt-email-boletim-extra', 'evt-social-dica-pix'],
        rareRoll: 0.85,
      })
    );
    expect(withoutRareRoll).toBeNull();

    const withRareRoll = selectNextWorldEvent(
      WORLD_EVENTS,
      baseContext({
        activePlaytimeSec: 200,
        completedCaseIds: ['case-01-oferta-imperdivel'],
        triggeredEventIds: ['evt-news-liquidacao-alerta', 'evt-video-frete-novo', 'evt-email-boletim-extra', 'evt-social-dica-pix'],
        rareRoll: 0.1,
      })
    );
    expect(withRareRoll?.id).toBe('evt-rare-radio-tape');

    const initialWorld = createInitialWorldState();
    initialWorld.activePlaytimeSec = 200;
    const updatedWorld = applyEventToWorldState(initialWorld, withRareRoll!);
    expect(updatedWorld.triggeredEventIds).toContain('evt-rare-radio-tape');
    expect(updatedWorld.notificationHistory[0].eventId).toBe('evt-rare-radio-tape');
  });

  it('mantém integridade dos vídeos do TelaFio e das páginas .example do mundo livre', () => {
    expect(WORLD_VIDEOS.length).toBeGreaterThanOrEqual(7);
    const videoIds = new Set<string>();
    for (const video of WORLD_VIDEOS) {
      expect(videoIds.has(video.id)).toBe(false);
      videoIds.add(video.id);
      expect(video.durationSec).toBeGreaterThan(20);
      expect(video.scenes.length).toBeGreaterThanOrEqual(2);
      const ratioSum = video.scenes.reduce((acc, s) => acc + s.durationRatio, 0);
      expect(ratioSum).toBeGreaterThan(0.95);
      expect(ratioSum).toBeLessThan(1.05);
    }

    for (const page of WORLD_WEB_PAGES) {
      expect(page.url.startsWith('https://')).toBe(true);
      expect(page.url.endsWith('.example')).toBe(true);
    }
    for (const entry of WORLD_SEARCH_INDEX) {
      expect(entry.url.endsWith('.example')).toBe(true);
    }
  });
});
