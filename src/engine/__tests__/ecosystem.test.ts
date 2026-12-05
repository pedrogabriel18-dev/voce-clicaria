import { beforeEach, describe, expect, it } from 'vitest';
import { getEcosystemData } from '../../data/world/ecosystemData';
import { WORLD_SEARCH_INDEX, WORLD_WEB_PAGES } from '../../data/world/worldData';
import { getLocalizedWorldSearch, getLocalizedWorldWebPages } from '../../i18n';
import {
  createInitialWorldState,
  DEFAULT_PHONE_STATE,
  DEFAULT_PLAYER_PROFILE,
  migrateSavePayload,
} from '../../persistence/saveMigration';
import { useGameStore } from '../../store/useGameStore';

describe('Phase 3B Digital Ecosystem', () => {
  beforeEach(() => {
    useGameStore.setState((state) => ({
      ...state,
      screen: 'FREE_ROAM',
      reports: {},
      playerProfile: { ...DEFAULT_PLAYER_PROFILE },
      worldState: createInitialWorldState(),
      phoneState: {
        ...DEFAULT_PHONE_STATE,
        isOpen: false,
        selectedContactId: null,
        activeSocialProfileId: null,
      },
      activeInvestigation: null,
    }));
  });

  it('provides rich bilingual datasets for all 7 platforms with strict .example URLs', () => {
    for (const lang of ['pt-BR', 'en'] as const) {
      const bundle = getEcosystemData(lang, DEFAULT_PLAYER_PROFILE, [], {});

      expect(bundle.pulsoAccounts.length).toBeGreaterThanOrEqual(5);
      expect(bundle.pulsoPosts.length).toBeGreaterThanOrEqual(6);
      expect(bundle.pulsoTrends.length).toBeGreaterThanOrEqual(4);
      expect(bundle.relanceStories.length).toBeGreaterThanOrEqual(4);
      expect(bundle.relanceSnaps.length).toBeGreaterThanOrEqual(3);
      expect(bundle.marketplaceProducts.length).toBeGreaterThanOrEqual(6);
      expect(bundle.forumCommunities.length).toBeGreaterThanOrEqual(3);
      expect(bundle.forumThreads.length).toBeGreaterThanOrEqual(4);
      expect(bundle.newsArticles.length).toBeGreaterThanOrEqual(4);

      for (const post of bundle.pulsoPosts) {
        if (post.linkCard) {
          expect(post.linkCard.url.startsWith('https://')).toBe(true);
          expect(new URL(post.linkCard.url).hostname.endsWith('.example')).toBe(true);
        }
      }

      for (const art of bundle.newsArticles) {
        for (const rel of art.relatedLinks ?? []) {
          expect(rel.url.startsWith('https://')).toBe(true);
          expect(new URL(rel.url).hostname.endsWith('.example')).toBe(true);
        }
      }

      const worldPages = getLocalizedWorldWebPages(lang);
      const worldSearch = getLocalizedWorldSearch(lang);
      expect(worldPages.some((p) => p.url === 'https://pulso.example')).toBe(true);
      expect(worldPages.some((p) => p.url === 'https://feiraja.example')).toBe(true);
      expect(worldSearch.some((s) => s.url === 'https://pulso.example')).toBe(true);
      expect(worldSearch.some((s) => s.url === 'https://feiraja.example')).toBe(true);
    }

    expect(WORLD_WEB_PAGES.some((p) => p.url === 'https://pulso.example')).toBe(true);
    expect(WORLD_SEARCH_INDEX.some((s) => s.url === 'https://feiraja.example')).toBe(true);
  });

  it('supports Pulso social interactions, posting, and threaded replies', () => {
    const store = useGameStore.getState();
    store.togglePulsoLike('pulso-post-01');
    store.togglePulsoRepost('pulso-post-01');
    store.togglePulsoBookmark('pulso-post-01');
    store.togglePulsoFollow('@oficinaserido');
    store.createPulsoPost('Testando o feed do Pulso hoje.', 'Bench Notes');
    store.addPulsoReply('pulso-post-01', 'Boa dica de verificação!');

    const eco = useGameStore.getState().worldState.ecosystem!;
    expect(eco.pulsoLikedIds).toContain('pulso-post-01');
    expect(eco.pulsoRepostedIds).toContain('pulso-post-01');
    expect(eco.pulsoBookmarkedIds).toContain('pulso-post-01');
    expect(eco.pulsoFollowingHandles).toContain('@oficinaserido');
    expect(eco.pulsoUserPosts.length).toBe(1);
    expect(eco.pulsoUserPosts[0]?.text).toBe('Testando o feed do Pulso hoje.');
    expect(eco.pulsoUserReplies['pulso-post-01']?.[0]?.text).toBe('Boa dica de verificação!');
  });

  it('supports Relance story views, ephemeral snap opening/expiry, replies, and sending snaps', () => {
    const store = useGameStore.getState();
    store.markRelanceStoryViewed('rel-story-natan');
    store.openRelanceSnap('snap-natan-01');
    store.replyRelanceSnap('snap-natan-01', 'Recebido antes de sumir!');
    store.expireRelanceSnap('snap-natan-01');
    store.sendRelanceSnap({
      recipientName: 'Natan Rocha',
      recipientHandle: '@natan.suporte',
      caption: 'Bora testar o modem',
      visual: 'office_workspace',
    });

    const eco = useGameStore.getState().worldState.ecosystem!;
    expect(eco.relanceViewedStoryIds).toContain('rel-story-natan');
    expect(eco.relanceOpenedSnapIds).toContain('snap-natan-01');
    expect(eco.relanceExpiredSnapIds).toContain('snap-natan-01');
    expect(eco.relanceRepliedSnaps['snap-natan-01']).toBe('Recebido antes de sumir!');
    expect(eco.relanceSentSnaps.length).toBe(1);
    expect(eco.relanceSentSnaps[0]?.recipientHandle).toBe('@natan.suporte');
  });

  it('supports Forum voting/commenting, FeiraJá saving/orders, and TelaFio playback progress', () => {
    const store = useGameStore.getState();
    store.voteForumItem('ft-1', 'up');
    store.voteForumItem('ft-1', 'up'); // toggles off
    store.voteForumItem('ft-2', 'down');
    store.addForumComment('ft-1', 'Conferi a etiqueta traseira aqui também.');

    store.toggleMarketplaceSaved('prod-teclado');
    store.placeMarketplaceOrder({
      productId: 'prod-teclado',
      productTitle: 'Teclado Mecânico Compacto ABNT2',
      sellerName: 'Bancada Nordestina Tech',
      totalCents: 21900,
      paymentMethod: 'Pix',
    });

    store.saveVideoProgress('vid-world-1', 42);
    expect(useGameStore.getState().worldState.videoProgressSec?.['vid-world-1']).toBe(42);
    store.clearVideoHistory();

    const ws = useGameStore.getState().worldState;
    expect(ws.ecosystem?.forumVotes['ft-1']).toBeUndefined();
    expect(ws.ecosystem?.forumVotes['ft-2']).toBe('down');
    expect(ws.ecosystem?.forumUserComments['ft-1']?.[0]?.text).toBe(
      'Conferi a etiqueta traseira aqui também.'
    );
    expect(ws.ecosystem?.marketplaceSavedIds).toContain('prod-teclado');
    expect(ws.ecosystem?.marketplaceOrders.length).toBe(1);
    expect(ws.ecosystem?.marketplaceOrders[0]?.statusLabel).toContain('Pagamento protegido');
    expect(ws.videoState.historyIds).toEqual([]);
    expect(ws.videoProgressSec).toEqual({});
  });

  it('persists ecosystem state and new phone app ids cleanly through save migration', () => {
    const store = useGameStore.getState();
    store.createPulsoPost('Post salvo no snapshot', 'Segurança');
    store.saveVideoProgress('vid-world-2', 88);
    store.openPhoneApp('pulse');

    const snapshot = JSON.stringify({
      version: 2,
      worldState: useGameStore.getState().worldState,
      phoneState: {
        ...DEFAULT_PHONE_STATE,
        activeApp: useGameStore.getState().phoneState.activeApp,
      },
    });

    const restored = migrateSavePayload(snapshot);
    expect(restored.phoneState?.activeApp).toBe('pulse');
    expect(restored.worldState.videoProgressSec?.['vid-world-2']).toBe(88);
    expect(restored.worldState.ecosystem?.pulsoUserPosts[0]?.text).toBe(
      'Post salvo no snapshot'
    );

    store.openPhoneApp('relance');
    expect(useGameStore.getState().phoneState.activeApp).toBe('relance');
  });
});
