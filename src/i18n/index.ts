import { DEVELOPER_PROFILE } from '../data/developer';
import { WORLD_EVENTS } from '../data/world/events';
import { WORLD_VIDEOS } from '../data/world/videos';
import {
  BASE_WORLD_FILES,
  WORLD_BROWSER_BOOKMARKS,
  WORLD_PERSONAL_RECORDS,
  WORLD_SEARCH_INDEX,
  WORLD_WEB_PAGES,
  buildPersonalChats,
  buildPersonalEmails,
  buildPersonalSocialProfiles,
} from '../data/world/worldData';
import { useGameStore } from '../store/useGameStore';
import type {
  AchievementDefinition,
  CaseDefinition,
  GameLanguage,
  SimulatedChatThread,
  SimulatedEmailItem,
  SimulatedRecordEntry,
  SimulatedSearchEntry,
  SimulatedSocialProfile,
  SimulatedWebPage,
  VideoDefinition,
  WorldEventDefinition,
  WorldFileItem,
} from '../types/game';
import { CASES_EN } from './casesEn';
import { UI_TRANSLATIONS, type UIStrings } from './translations';
import {
  ACHIEVEMENTS_EN,
  BASE_WORLD_FILES_EN,
  DEVELOPER_PROFILE_EN,
  WORLD_BOOKMARKS_EN,
  WORLD_EVENTS_EN,
  WORLD_RECORDS_EN,
  WORLD_SEARCH_EN,
  WORLD_VIDEOS_EN,
  WORLD_WEB_PAGES_EN,
  buildPersonalChatsEn,
  buildPersonalEmailsEn,
  buildPersonalSocialEn,
} from './worldEn';

export { UI_TRANSLATIONS, type UIStrings };

export function getUIText(lang: GameLanguage): UIStrings {
  return UI_TRANSLATIONS[lang] ?? UI_TRANSLATIONS['pt-BR'];
}

export function useTranslation(): { lang: GameLanguage; t: UIStrings } {
  const lang = useGameStore((s) => s.settings.language);
  return { lang, t: getUIText(lang) };
}

function applyPlayerNameToken(text: string, firstName: string): string {
  return text.includes('{player}') ? text.replace(/\{player\}/g, firstName) : text;
}

export function localizeCase(
  base: CaseDefinition,
  lang: GameLanguage,
  playerName?: string
): CaseDefinition {
  const fullName =
    playerName?.trim() || (lang === 'en' ? 'Alex Menezes' : 'Alex Menezes');
  const firstName = fullName.split(/\s+/)[0] || fullName;

  if (lang === 'pt-BR') {
    return {
      ...base,
      briefing: applyPlayerNameToken(base.briefing, firstName),
      structuredBriefing: base.structuredBriefing
        ? {
            situation: applyPlayerNameToken(base.structuredBriefing.situation, firstName),
            context: applyPlayerNameToken(base.structuredBriefing.context, firstName),
            goal: applyPlayerNameToken(base.structuredBriefing.goal, firstName),
            startingPoint: applyPlayerNameToken(base.structuredBriefing.startingPoint, firstName),
          }
        : undefined,
      protagonistNote: applyPlayerNameToken(base.protagonistNote, firstName),
      callerQuote: applyPlayerNameToken(base.callerQuote, firstName),
      characters: base.characters.map((c) =>
        c.id === 'rafael-costa' ? { ...c, name: fullName } : c
      ),
      messagesData: base.messagesData?.map((thread) => ({
        ...thread,
        messages: thread.messages.map((m) => ({
          ...m,
          text: applyPlayerNameToken(m.text, firstName),
        })),
        replyChoices: thread.replyChoices?.map((rc) => ({
          ...rc,
          label: applyPlayerNameToken(rc.label, firstName),
          responseText: applyPlayerNameToken(rc.responseText, firstName),
        })),
      })),
      phoneNotificationsData: base.phoneNotificationsData?.map((pn) => {
        const formatted = applyPlayerNameToken(pn.message ?? pn.body ?? '', firstName);
        return {
          ...pn,
          title: applyPlayerNameToken(pn.title, firstName),
          message: formatted,
          body: formatted,
        };
      }),
      aftermath: {
        ...base.aftermath,
        correctNarrative: applyPlayerNameToken(base.aftermath.correctNarrative, firstName),
        incorrectNarrative: applyPlayerNameToken(base.aftermath.incorrectNarrative, firstName),
      },
    };
  }

  const ov = CASES_EN[base.id];
  if (!ov) return base;

  return {
    ...base,
    title: ov.title,
    subtitle: ov.subtitle,
    categoryLabel: ov.categoryLabel,
    difficulty: (ov.difficulty as CaseDefinition['difficulty']) || base.difficulty,
    briefing: applyPlayerNameToken(ov.briefing, firstName),
    structuredBriefing: ov.structuredBriefing
      ? {
          situation: applyPlayerNameToken(ov.structuredBriefing.situation, firstName),
          context: applyPlayerNameToken(ov.structuredBriefing.context, firstName),
          goal: applyPlayerNameToken(ov.structuredBriefing.goal, firstName),
          startingPoint: applyPlayerNameToken(ov.structuredBriefing.startingPoint, firstName),
        }
      : base.structuredBriefing,
    protagonistNote: applyPlayerNameToken(ov.protagonistNote, firstName),
    callerQuote: applyPlayerNameToken(ov.callerQuote, firstName),
    characters: base.characters.map((c) => {
      if (c.id === 'rafael-costa') {
        const co = ov.characters[c.id];
        return co
          ? {
              ...c,
              name: fullName,
              role: co.role,
              personality: co.personality,
              phoneVerificationNote: co.phoneVerificationNote ?? c.phoneVerificationNote,
            }
          : { ...c, name: fullName };
      }
      const co = ov.characters[c.id];
      return co
        ? {
            ...c,
            name: co.name,
            role: co.role,
            personality: co.personality,
            phoneVerificationNote: co.phoneVerificationNote ?? c.phoneVerificationNote,
          }
        : c;
    }),
    evidences: base.evidences.map((ev) => {
      const eo = ov.evidences[ev.id];
      if (!eo) return ev;
      return {
        ...ev,
        title: eo.title,
        summary: eo.summary,
        detailedObservation: eo.detailedObservation,
        sourceLabel: eo.sourceLabel,
        rawMetadata: eo.rawMetadata ?? ev.rawMetadata,
        reportExplanation: eo.reportExplanation,
      };
    }),
    domainRecords: base.domainRecords.map((dr) => {
      const dro = ov.domainRecords?.[dr.domain];
      return dro
        ? {
            ...dr,
            createdAtLabel: dro.createdAtLabel,
            registrantName: dro.registrantName,
            sslNote: dro.sslNote,
            riskNotes: dro.riskNotes,
            trustNotes: dro.trustNotes,
          }
        : dr;
    }),
    identityRecords: base.identityRecords.map((ir) => {
      const iro = ov.identityRecords[ir.normalizedKey] ?? ov.identityRecords[ir.query];
      return iro
        ? {
            ...ir,
            entityName: iro.entityName,
            summary: iro.summary,
            details: iro.details,
          }
        : ir;
    }),
    crossCheckRules: base.crossCheckRules.map((cc) => {
      const cco = ov.crossCheckRules[cc.id];
      return cco ? { ...cc, title: cco.title, explanation: cco.explanation } : cc;
    }),
    objectives: base.objectives?.map((obj) => {
      const oo = ov.objectives?.[obj.id];
      return oo
        ? {
            ...obj,
            title: oo.title,
            description: oo.description ?? obj.description,
          }
        : obj;
    }),
    messagesData: base.messagesData?.map((thread) => {
      const to = ov.messages?.[thread.id];
      if (!to) return thread;
      return {
        ...thread,
        contactName: to.contactName,
        contactSubtitle: to.contactSubtitle,
        messages: thread.messages.map((m) => {
          const mo = to.items[m.id];
          return mo
            ? { ...m, sender: mo.sender, text: applyPlayerNameToken(mo.text, firstName) }
            : m;
        }),
        replyChoices: thread.replyChoices?.map((rc) => {
          const rco = to.replyChoices?.[rc.id];
          return rco
            ? {
                ...rc,
                label: applyPlayerNameToken(rco.label, firstName),
                responseSender: rco.responseSender ?? rc.responseSender,
                responseText: applyPlayerNameToken(rco.responseText, firstName),
              }
            : rc;
        }),
      };
    }),
    phoneNotificationsData: base.phoneNotificationsData?.map((pn) => {
      const pno = ov.phoneNotifications?.[pn.id];
      if (!pno) return pn;
      const formatted = applyPlayerNameToken(pno.body, firstName);
      return {
        ...pn,
        appLabel: pno.appLabel,
        title: applyPlayerNameToken(pno.title, firstName),
        message: formatted,
        body: formatted,
        timestamp: pno.timestamp ?? pn.timestamp,
        senderMeta: pno.senderMeta ?? pn.senderMeta,
      };
    }),
    emailData: base.emailData?.map((em) => {
      const eo = ov.emails?.[em.id];
      if (!eo) return em;
      return {
        ...em,
        fromName: eo.fromName,
        subject: eo.subject,
        timestamp: eo.timestamp,
        preview: eo.preview,
        paragraphs: eo.paragraphs,
        bodyEvidenceIds: em.bodyEvidenceIds?.map((rule) => ({
          ...rule,
          matchText: eo.bodyEvidenceMatchTexts?.[rule.evidenceId] ?? rule.matchText,
        })),
        ctaButton: em.ctaButton
          ? { ...em.ctaButton, label: eo.ctaLabel ?? em.ctaButton.label }
          : undefined,
      };
    }),
    browserData: base.browserData
      ? {
          ...base.browserData,
          bookmarks: ov.browser?.bookmarks ?? base.browserData.bookmarks,
          searchIndex: base.browserData.searchIndex?.map((entry) => {
            const so = ov.browser?.searchIndex?.[entry.id];
            return so ? { ...entry, title: so.title, snippet: so.snippet } : entry;
          }),
          pages: base.browserData.pages.map((page) => {
            const po = ov.browser?.pages[page.url];
            if (!po) return page;
            return {
              ...page,
              title: po.title,
              siteName: po.siteName,
              navLinks: po.navLinks ?? page.navLinks,
              bannerText: po.bannerText ?? page.bannerText,
              heroTitle: po.heroTitle,
              heroSubtitle: po.heroSubtitle,
              priceInfo:
                page.priceInfo && po.priceInfo
                  ? { ...page.priceInfo, discountLabel: po.priceInfo.discountLabel }
                  : page.priceInfo,
              urgencyNotice:
                page.urgencyNotice && po.urgencyNotice
                  ? { ...page.urgencyNotice, text: po.urgencyNotice.text }
                  : page.urgencyNotice,
              paymentMethods:
                page.paymentMethods && po.paymentMethods
                  ? { ...page.paymentMethods, ...po.paymentMethods }
                  : page.paymentMethods,
              reviews: page.reviews?.map((rev) => {
                const ro = po.reviews?.[rev.id];
                return ro ? { ...rev, date: ro.date, comment: ro.comment } : rev;
              }),
              sections: page.sections.map((sec) => {
                const so = po.sections[sec.id];
                return so
                  ? {
                      ...sec,
                      heading: so.heading,
                      body: so.body,
                      ctaLabel: so.ctaLabel ?? sec.ctaLabel,
                    }
                  : sec;
              }),
              footerLegal: { ...page.footerLegal, ...po.footerLegal },
            };
          }),
        }
      : undefined,
    socialData: base.socialData?.map((prof) => {
      const po = ov.social?.[prof.id];
      if (!po) return prof;
      return {
        ...prof,
        displayName: po.displayName,
        bio: po.bio,
        accountCreated: po.accountCreated,
        followers: po.followers,
        posts: prof.posts.map((post) => {
          const pso = po.posts[post.id];
          if (!pso) return post;
          return {
            ...post,
            timestamp: pso.timestamp,
            caption: pso.caption,
            comments: post.comments.map((cm) => {
              const cmo = pso.comments[cm.id];
              return cmo ? { ...cm, text: cmo.text } : cm;
            }),
          };
        }),
      };
    }),
    recordsData: base.recordsData?.map((rec) => {
      const ro = ov.records?.[rec.id];
      return ro
        ? {
            ...rec,
            title: ro.title,
            subtitle: ro.subtitle,
            date: ro.date,
            statusLabel: ro.statusLabel,
            details: ro.details,
          }
        : rec;
    }),
    filesData: base.filesData?.map((file) => {
      const fo = ov.files?.[file.id];
      return fo
        ? {
            ...file,
            filename: fo.filename ?? file.filename,
            modifiedLabel: fo.modifiedLabel,
            preview: fo.preview,
            content: fo.content,
            inspectLabel: fo.inspectLabel ?? file.inspectLabel,
          }
        : file;
    }),
    videosData: base.videosData?.map((vid) => {
      const vo = ov.videos?.[vid.id];
      return vo
        ? {
            ...vid,
            title: vo.title,
            channelBio: vo.channelBio,
            publishedLabel: vo.publishedLabel,
            description: vo.description,
            inspectLabel: vo.inspectLabel ?? vid.inspectLabel,
            scenes: vid.scenes.map((sc) => {
              const so = vo.scenes[sc.id];
              return so
                ? { ...sc, headline: so.headline, subline: so.subline, caption: so.caption }
                : sc;
            }),
            comments: vid.comments.map((cm) => {
              const co = vo.comments[cm.id];
              return co
                ? { ...cm, timestampLabel: co.timestampLabel, text: co.text }
                : cm;
            }),
          }
        : vid;
    }),
    verdictOptions: base.verdictOptions.map((vo) => {
      const ovo = ov.verdictOptions[vo.id];
      return ovo ? { ...vo, label: ovo.label, description: ovo.description } : vo;
    }),
    reasoningOptions: base.reasoningOptions.map((ro) => ({
      ...ro,
      label: ov.reasoningOptions[ro.id] ?? ro.label,
    })),
    progressiveHints: ov.progressiveHints ?? base.progressiveHints,
    aftermath: {
      ...ov.aftermath,
      correctNarrative: applyPlayerNameToken(ov.aftermath.correctNarrative, firstName),
      incorrectNarrative: applyPlayerNameToken(ov.aftermath.incorrectNarrative, firstName),
    },
  };
}

export function getLocalizedVideos(lang: GameLanguage): VideoDefinition[] {
  if (lang === 'pt-BR') return WORLD_VIDEOS;
  return WORLD_VIDEOS.map((vid) => {
    const ov = WORLD_VIDEOS_EN[vid.id];
    if (!ov) return vid;
    return {
      ...vid,
      title: ov.title,
      channelBio: ov.channelBio,
      publishedLabel: ov.publishedLabel,
      description: ov.description,
      scenes: vid.scenes.map((sc) => {
        const so = ov.scenes[sc.id];
        return so ? { ...sc, headline: so.headline, subline: so.subline, caption: so.caption } : sc;
      }),
      comments: vid.comments.map((cm) => {
        const co = ov.comments[cm.id];
        return co ? { ...cm, timestampLabel: co.timestampLabel, text: co.text } : cm;
      }),
    };
  });
}

export function localizeAchievement(
  ach: AchievementDefinition,
  lang: GameLanguage
): AchievementDefinition {
  if (lang === 'pt-BR') return ach;
  const ov = ACHIEVEMENTS_EN[ach.id];
  return ov ? { ...ach, ...ov } : ach;
}

export function localizeWorldEvent(
  evt: WorldEventDefinition,
  lang: GameLanguage
): WorldEventDefinition {
  if (lang === 'pt-BR') return evt;
  const ov = WORLD_EVENTS_EN[evt.id];
  return ov ? { ...evt, ...ov } : evt;
}

export function getLocalizedWorldEvents(lang: GameLanguage): WorldEventDefinition[] {
  return WORLD_EVENTS.map((e) => localizeWorldEvent(e, lang));
}

export function getLocalizedWorldWebPages(lang: GameLanguage): SimulatedWebPage[] {
  return lang === 'pt-BR' ? WORLD_WEB_PAGES : WORLD_WEB_PAGES_EN;
}

export function getLocalizedWorldSearch(lang: GameLanguage): SimulatedSearchEntry[] {
  return lang === 'pt-BR' ? WORLD_SEARCH_INDEX : WORLD_SEARCH_EN;
}

export function getLocalizedWorldBookmarks(
  lang: GameLanguage
): Array<{ label: string; url: string }> {
  return lang === 'pt-BR' ? WORLD_BROWSER_BOOKMARKS : WORLD_BOOKMARKS_EN;
}

export function getLocalizedWorldFiles(lang: GameLanguage): WorldFileItem[] {
  return lang === 'pt-BR' ? BASE_WORLD_FILES : BASE_WORLD_FILES_EN;
}

export function getLocalizedWorldRecords(lang: GameLanguage): SimulatedRecordEntry[] {
  return lang === 'pt-BR' ? WORLD_PERSONAL_RECORDS : WORLD_RECORDS_EN;
}

export function getLocalizedPersonalChats(
  lang: GameLanguage,
  playerName: string,
  playerHandle: string
): SimulatedChatThread[] {
  return lang === 'pt-BR'
    ? buildPersonalChats(playerName, playerHandle)
    : buildPersonalChatsEn(playerName, playerHandle);
}

export function getLocalizedPersonalEmails(
  lang: GameLanguage,
  playerName: string,
  playerHandle: string
): SimulatedEmailItem[] {
  return lang === 'pt-BR'
    ? buildPersonalEmails(playerName, playerHandle)
    : buildPersonalEmailsEn(playerName, playerHandle);
}

export function getLocalizedPersonalSocial(
  lang: GameLanguage,
  playerName: string,
  playerHandle: string,
  playerBio: string,
  playerAvatar?: string | null
): SimulatedSocialProfile[] {
  return lang === 'pt-BR'
    ? buildPersonalSocialProfiles(playerName, playerHandle, playerBio, playerAvatar)
    : buildPersonalSocialEn(playerName, playerHandle, playerBio, playerAvatar);
}

export function getLocalizedDeveloperProfile(lang: GameLanguage) {
  if (lang === 'pt-BR') return DEVELOPER_PROFILE;
  return {
    ...DEVELOPER_PROFILE,
    location: DEVELOPER_PROFILE_EN.location,
    roleSummary: DEVELOPER_PROFILE_EN.roleSummary,
    shortBio: DEVELOPER_PROFILE_EN.shortBio,
    avatarSourceNote: DEVELOPER_PROFILE_EN.avatarSourceNote,
    recognition: DEVELOPER_PROFILE_EN.recognition,
    education: DEVELOPER_PROFILE.education.map((e) => ({
      ...e,
      title: DEVELOPER_PROFILE_EN.education[e.id]?.title ?? e.title,
      status: DEVELOPER_PROFILE_EN.education[e.id]?.status ?? e.status,
    })),
    projects: DEVELOPER_PROFILE.projects.map((p) => ({
      ...p,
      description: DEVELOPER_PROFILE_EN.projects[p.id] ?? p.description,
    })),
    links: DEVELOPER_PROFILE.links.map((l) => ({
      ...l,
      label: DEVELOPER_PROFILE_EN.links[l.id]?.label ?? l.label,
      note: DEVELOPER_PROFILE_EN.links[l.id]?.note ?? l.note,
    })),
  };
}
