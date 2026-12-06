import type { AppId, GameLanguage, WindowId } from '../types/game';

export interface UIStrings {
  meta: {
    pageTitle: string;
    pageDescription: string;
  };
  common: {
    back: string;
    close: string;
    save: string;
    cancel: string;
    open: string;
    search: string;
    loading: string;
    yes: string;
    no: string;
    on: string;
    off: string;
    verified: string;
    optional: string;
    defaultLabel: string;
    customLabel: string;
    languageLabel: string;
    portugueseLabel: string;
    englishLabel: string;
  };
  appNames: Record<AppId, string>;
  appShortNames: Record<AppId, string>;
  windowNames: Record<WindowId, string>;
  menu: {
    tagline: string;
    heroHeadline: string;
    heroBody: string;
    continueAction: string;
    startInvestigationAction: string;
    freeRoamAction: string;
    caseArchiveAction: string;
    settingsAction: string;
    creditsAction: string;
    exitAction: string;
    noSavedSessionHint: string;
    standbyTitle: string;
    standbyBody: string;
    standbyResumeBtn: string;
    standbyCloseBlockedNote: string;
    playCampaign: string;
    continueCase: string;
    playTutorialBtn: string;
    replayTutorialBtn: string;
    freeDesktop: string;
    casesBtn: string;
    howToPlayBtn: string;
    settingsBtn: string;
    creditsBtn: string;
    profileBtn: string;
    statsCasesSolved: string;
    statsAchievements: string;
    statsModeFree: string;
    statsModeGuided: string;
    creatorBadge: string;
    languageHint: string;
    legalBtn: string;
    classIndBadge: string;
    classIndTooltip: string;
  };
  hub: {
    title: string;
    subtitle: string;
    freeModeBanner: string;
    completedCount: string;
    caseNumberPrefix: string;
    bonusBadge: string;
    solvedBadge: string;
    pendingBadge: string;
    gradeLabel: string;
    startCaseBtn: string;
    replayCaseBtn: string;
    viewReportBtn: string;
    achievementsTitle: string;
    achievementsLocked: string;
    backToMenu: string;
    openFreeDesktop: string;
    replayTutorialBtn: string;
  };
  boot: {
    loadingSystem: string;
    mountingDesktop: string;
    connectingLocalNet: string;
    checkingProfile: string;
    welcomePrefix: string;
    readyLabel: string;
    tutorialHeaderTag: string;
  };
  intro: {
    skipBtn: string;
    continueBtn: string;
    step1Title: string;
    step1Body: string;
    step2Title: string;
    step2Body: string;
    step3Title: string;
    step3Body: string;
    tutorialStep3Title: string;
    tutorialStep3Body: string;
  };
  desktop: {
    campaignWorkstation: string;
    personalDesktopBadge: string;
    personalizeBtn: string;
    caseHubBtn: string;
    notificationsBtn: string;
    profileBtn: string;
    settingsBtn: string;
    menuBtn: string;
    openCaseApps: string;
    openWindows: string;
    minimize: string;
    maximize: string;
    restore: string;
    closeWindow: string;
    launcherTitle: string;
    submitVerdictBtn: string;
    freeDesktopStatus: string;
    activeSessionLabel: string;
    doubleClickHint: string;
    noOpenWindows: string;
    openLauncherHint: string;
    resetLayoutBtn: string;
    snapLeft: string;
    snapRight: string;
    newNoteAction: string;
    refreshDesktop: string;
    closeMenu: string;
    clockPopoverTitle: string;
    clockNightNote: string;
    workstationLabel: string;
    freeRoamWelcomeTitle: string;
    freeRoamWelcomeBody: string;
  };
  personalize: {
    title: string;
    subtitle: string;
    tabWallpaper: string;
    tabLayout: string;
    wallpaperGalleryTitle: string;
    uploadCustomBtn: string;
    removeCustomBtn: string;
    uploadHint: string;
    uploadErrorInvalid: string;
    fitModeLabel: string;
    fitCover: string;
    fitContain: string;
    fitCenter: string;
    overlayDimLabel: string;
    iconSizeLabel: string;
    iconCompact: string;
    iconMedium: string;
    iconLarge: string;
    dockStyleLabel: string;
    dockBar: string;
    dockFloating: string;
    osThemeLabel: string;
    themeDark: string;
    themeSoft: string;
    accentThemeLabel: string;
    accentTungsten: string;
    accentRain: string;
    accentPhosphor: string;
    accentArchival: string;
    previewTitle: string;
    applyDone: string;
    customUploadedLabel: string;
  };
  settings: {
    title: string;
    subtitle: string;
    categories: {
      audio: string;
      display: string;
      accessibility: string;
      subtitlesAndLanguage: string;
      gameplay: string;
      controls: string;
      legal: string;
    };
    languageSection: string;
    languageDesc: string;
    profileAndDesktopSection: string;
    audioSection: string;
    masterAudio: string;
    masterAudioDesc: string;
    masterVolumeLabel: string;
    sfxVolume: string;
    ambienceToggle: string;
    ambienceVolume: string;
    videoAudioToggle: string;
    dialogueAudioToggle: string;
    dialogueAudioDesc: string;
    musicAudioToggle: string;
    musicVolumeLabel: string;
    fullscreenToggle: string;
    fullscreenDesc: string;
    fullscreenUnsupported: string;
    uiScaleLabel: string;
    uiScaleDesc: string;
    brightnessLabel: string;
    brightnessDesc: string;
    visualSection: string;
    reducedMotion: string;
    reducedMotionDesc: string;
    highContrast: string;
    highContrastDesc: string;
    textScaleLabel: string;
    textScaleDesc: string;
    readabilityModeLabel: string;
    readabilityModeDesc: string;
    highlightClues: string;
    highlightCluesDesc: string;
    subtitlesEnabledLabel: string;
    subtitlesEnabledDesc: string;
    subtitleSizeLabel: string;
    subtitleSizeSmall: string;
    subtitleSizeMedium: string;
    subtitleSizeLarge: string;
    subtitleHighContrastLabel: string;
    subtitleHighContrastDesc: string;
    hintsEnabledLabel: string;
    hintsEnabledDesc: string;
    confirmDecisionsLabel: string;
    confirmDecisionsDesc: string;
    controlsDesc: string;
    controlsGroups: {
      global: string;
      workbench: string;
      navigation: string;
    };
    freeMode: string;
    freeModeDesc: string;
    notificationsSection: string;
    notifEnabled: string;
    notifQuietMode: string;
    notifSound: string;
    notifFrequency: string;
    freqMinimal: string;
    freqNormal: string;
    freqFrequent: string;
    openPersonalizeBtn: string;
    replayTutorialBtn: string;
    replayTutorialDesc: string;
    resetSection: string;
    resetBtn: string;
    resetConfirmTitle: string;
    resetConfirmText: string;
    resetConfirmBtn: string;
    legal: {
      categoryLabel: string;
      title: string;
      subtitle: string;
      classIndHeading: string;
      classIndAge: string;
      classIndBadgeText: string;
      classIndDescriptors: string;
      classIndLegalNotice: string;
      privacyHeading: string;
      privacySubtitle: string;
      privacyLocalFirst: string;
      privacyNoTelemetry: string;
      privacyNoServer: string;
      privacyFontsLocal: string;
      rightsHeading: string;
      rightsSubtitle: string;
      rightsEraseBtn: string;
      rightsExportBtn: string;
      rightsImportBtn: string;
      rightsImportSuccess: string;
      rightsImportError: string;
      termsHeading: string;
      termsSubtitle: string;
      termsFreeAccess: string;
      termsNoLootboxes: string;
      termsPixNotice: string;
      disclaimerHeading: string;
      disclaimerSubtitle: string;
      disclaimerNotLegalAdvice: string;
      disclaimerVeridia: string;
      disclaimerReservedDomains: string;
      disclaimerParody: string;
      docsSectionTitle: string;
      docsAvailableNote: string;
    };
  };
  profile: {
    titleEdit: string;
    titleOnboarding: string;
    subtitle: string;
    displayNameLabel: string;
    handleLabel: string;
    bioLabel: string;
    avatarLabel: string;
    uploadAvatarBtn: string;
    removeAvatarBtn: string;
    useDefaultBtn: string;
    saveContinueBtn: string;
    saveChangesBtn: string;
    validationName: string;
  };
  browser: {
    backTooltip: string;
    forwardTooltip: string;
    reloadTooltip: string;
    newTabTooltip: string;
    historyTooltip: string;
    historyTitle: string;
    historyEmpty: string;
    bookmarksLabel: string;
    urlPlaceholder: string;
    goBtn: string;
    secureLabel: string;
    warningLabel: string;
    achatudoSubtitle: string;
    achatudoSearchPlaceholder: string;
    achatudoSearchBtn: string;
    achatudoQuickTopics: string;
    achatudoAllFilter: string;
    achatudoNewsFilter: string;
    achatudoForumFilter: string;
    achatudoShopFilter: string;
    achatudoCreatorsFilter: string;
    sponsoredLabel: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundBackHome: string;
    verifiedShopTag: string;
    urgentPromoTag: string;
    legalFooterTitle: string;
    inspectElementHint: string;
    inspectPrice: string;
    inspectPayment: string;
    inspectReviews: string;
    inspectFooter: string;
    paymentBoxTitle: string;
    beneficiaryLabel: string;
    reviewsTitle: string;
    openSiteAction: string;
  };
  videos: {
    platformName: string;
    searchPlaceholder: string;
    allCategories: string;
    tabPlayer: string;
    tabExplore: string;
    tabSaved: string;
    tabHistory: string;
    expandPlayer: string;
    compactPlayer: string;
    timelineLabel: string;
    viewGrid: string;
    categories: {
      tech: string;
      security: string;
      daily: string;
      maker: string;
      music: string;
      gamingComedy: string;
    };
    play: string;
    pause: string;
    replay: string;
    muteVideo: string;
    unmuteVideo: string;
    dialogueAudioOn: string;
    dialogueAudioOff: string;
    subtitlesOn: string;
    subtitlesOff: string;
    like: string;
    liked: string;
    save: string;
    saved: string;
    subscribe: string;
    subscribed: string;
    subscribersSuffix: string;
    viewsSuffix: string;
    commentsTitle: string;
    commentPlaceholder: string;
    commentSubmit: string;
    noResults: string;
    upNextTitle: string;
    watchedBadge: string;
    scenePrefix: string;
    chatterBadge: string;
  };
  apps: {
    messages: {
      searchPlaceholder: string;
      threadsTitle: string;
      forwardedTag: string;
      openLink: string;
      inspectEvidence: string;
      noThreads: string;
      playerBadge: string;
    };
    email: {
      inboxTitle: string;
      fromLabel: string;
      toLabel: string;
      replyToLabel: string;
      returnPathLabel: string;
      headersToggle: string;
      attachmentsLabel: string;
      inspectHeaderBtn: string;
      noEmails: string;
    };
    social: {
      followersLabel: string;
      followingLabel: string;
      joinedLabel: string;
      websiteLabel: string;
      postsTitle: string;
      commentsTitle: string;
      inspectProfile: string;
      inspectPost: string;
    };
    records: {
      title: string;
      subtitle: string;
      filterAll: string;
      filterOrders: string;
      filterStatements: string;
      filterPolicies: string;
      referenceLabel: string;
      inspectRecord: string;
      empty: string;
      freeRoamLead: string;
      caseLead: string;
      headerTag: string;
    };
    files: {
      title: string;
      foldersLabel: string;
      allFolders: string;
      openExternalLink: string;
      previewTitle: string;
      noFileSelected: string;
      readBadge: string;
      newBadge: string;
      folderDocs: string;
      folderDownloads: string;
      folderSystem: string;
      folderSavedCases: string;
      reportsTitle: string;
      reportsSubtitle: string;
      reportsEmpty: string;
      startCase1Btn: string;
      openReportBtn: string;
      gradePrefix: string;
      verdictRight: string;
      verdictWrong: string;
    };
    notes: {
      title: string;
      newNoteBtn: string;
      deleteNoteBtn: string;
      titlePlaceholder: string;
      bodyPlaceholder: string;
      emptyState: string;
      untitled: string;
      headerCount: string;
    };
    creator: {
      headerTitle: string;
      headerSubtitle: string;
      roleLabel: string;
      tabAbout: string;
      tabPix: string;
      bioTitle: string;
      educationTitle: string;
      recognitionTitle: string;
      projectsTitle: string;
      linksTitle: string;
      externalLinksBadge: string;
      pixTitle: string;
      pixSubtitle: string;
      pixKeyLabel: string;
      pixCopiaLabel: string;
      copyBtn: string;
      copiedMsg: string;
      beneficiaryLabel: string;
      qrHelperText: string;
      externalConfirmTitle: string;
      externalConfirmBody: string;
      externalOpenBtn: string;
      enlargeQr: string;
      closeQr: string;
      qrGenerating: string;
      crcVerified: string;
      crcFailed: string;
      pixOfflineNote: string;
      pixVoluntaryHeader: string;
      pixFreeHeadline: string;
      pixBody1: string;
      pixBody2: string;
      pixDisclaimer: string;
      pixUuidLabel: string;
      pixStandardLabel: string;
      pixCopyKeyBtn: string;
      pixCopiedKeyBtn: string;
      pixPayloadTitle: string;
      pixCopyPayloadBtn: string;
      pixCopiedPayloadBtn: string;
      qrScanHint: string;
    };
  };
  workbench: {
    dossierTitle: string;
    dossierContextTitle: string;
    callerRequestPrefix: string;
    involvedPeopleTitle: string;
    restartCaseBtn: string;
    confirmRestartBtn: string;
    toolsTitle: string;
    evidenceTitle: string;
    evidenceEmptyTitle: string;
    evidenceEmptyBody: string;
    openDetailsBtn: string;
    examinedTag: string;
    pinnedTag: string;
    briefingLabel: string;
    callerQuoteLabel: string;
    protagonistNoteLabel: string;
    progressLabel: string;
    evidencesFound: string;
    evidencesPinned: string;
    readyToDecide: string;
    domainTab: string;
    identityTab: string;
    crossTab: string;
    domainToolTitle: string;
    domainPlaceholder: string;
    domainRunBtn: string;
    domainResultsTitle: string;
    domainEmpty: string;
    domainSuggestionsLabel: string;
    showCaseHintsBtn: string;
    hideCaseHintsBtn: string;
    noDomainRecordsHint: string;
    identityToolTitle: string;
    identityPlaceholder: string;
    identityRunBtn: string;
    identityEmpty: string;
    identitySuggestionsLabel: string;
    noIdentityRecordsHint: string;
    statusAttention: string;
    statusEstablished: string;
    statusVerified: string;
    statusMismatch: string;
    statusUnregistered: string;
    whoisCreated: string;
    whoisRegistrar: string;
    whoisRegistrant: string;
    whoisSsl: string;
    crossToolTitle: string;
    crossSelectA: string;
    crossSelectB: string;
    crossCompareBtn: string;
    crossEmpty: string;
    crossNeedTwo: string;
    crossPickSameError: string;
    crossNoMatch: string;
    crossAlreadyFound: string;
    crossDiscoveredTitle: string;
    crossSelectFirst: string;
    crossSelectSecond: string;
    pinEvidence: string;
    unpinEvidence: string;
    inspectBtn: string;
    sendToDomainTool: string;
    sendToIdentityTool: string;
    categoryLabels: {
      domain: string;
      identity: string;
      financial: string;
      context: string;
      behavior: string;
      metadata: string;
    };
    relevanceLabels: {
      critical: string;
      supporting: string;
      noise: string;
      easter_egg: string;
    };
    evidenceStatusLabels: {
      unexamined: string;
      inspected: string;
      needs_verification: string;
      verified_consistent: string;
      verified_risk: string;
      corroborated: string;
      contradicted: string;
    };
    sourceCoverageTitle: string;
    sourceVisited: string;
    sourceUnopened: string;
    hypothesisTitle: string;
    hypothesisSubtitle: string;
    hypothesisNotePlaceholder: string;
    hypothesisOptions: {
      fraud: string;
      legitimate: string;
      misunderstanding: string;
      insufficient: string;
    };
    hintTitle: string;
    hintShowBtn: string;
    hintNextBtn: string;
    hintMaxReached: string;
    verificationFindingLabel: string;
    linkedCrossChecksLabel: string;
    filterAll: string;
    filterPinned: string;
    filterNeedsCheck: string;
    toolGuidanceDomain: string;
    toolGuidanceIdentity: string;
    prefillReadyHint: string;
    crossHelperTip: string;
    pendingCheckBadge: string;
    crossRelationTypes: {
      contradiction: string;
      confirmation: string;
      neutral: string;
    };
    hintsDisabledNote: string;
  };
  decision: {
    title: string;
    subtitle: string;
    stepVerdict: string;
    stepEvidence: string;
    stepReasoning: string;
    pinnedHint: string;
    continueBtn: string;
    noEvidenceWarning: string;
    zeroSelectedWarning: string;
    unverifiedAttachedWarning: string;
    hypothesisReminder: string;
    verifiedChecksLabel: string;
    crossChecksFoundLabel: string;
    submitBtn: string;
    confirmSubmitTitle: string;
    confirmSubmitBody: string;
    confirmSubmitAction: string;
    needSelection: string;
  };
  report: {
    title: string;
    correctVerdict: string;
    incorrectVerdict: string;
    scoreBreakdown: string;
    verdictPts: string;
    discoveryPts: string;
    registrationPts: string;
    toolsPts: string;
    synthesisPts: string;
    bonusPts: string;
    totalPts: string;
    keyTakeawaysTitle: string;
    discoveredCrossChecksTitle: string;
    processAuditTitle: string;
    sourcesVerifiedStat: string;
    relevantCluesStat: string;
    distractorsAttachedStat: string;
    crossChecksStat: string;
    distractorWarningNote: string;
    luckyGuessBanner: string;
    qualityLabels: {
      rigorous: string;
      solid: string;
      partial: string;
      lucky_guess: string;
      premature: string;
    };
    qualityDescriptions: {
      rigorous: string;
      solid: string;
      partial: string;
      lucky_guess: string;
      premature: string;
    };
    nextCaseBtn: string;
    replayBtn: string;
    backToHubBtn: string;
    backToDesktopBtn: string;
  };
  pause: {
    title: string;
    resumeBtn: string;
    restartBtn: string;
    restartTutorialBtn: string;
    skipTutorialBtn: string;
    howToPlayBtn: string;
    settingsBtn: string;
    hubBtn: string;
    menuBtn: string;
  };
  notifications: {
    drawerTitle: string;
    empty: string;
    simulateEventBtn: string;
    markAllRead: string;
    newEvidenceTitle: string;
    curiousDiscoveryTitle: string;
    contradictionTitle: string;
    confirmationTitle: string;
    crossCheckNeutralTitle: string;
    achievementUnlockedTitle: string;
    domainNotFound: string;
    identityNotFound: string;
  };
  guide: {
    manualTagline: string;
    title: string;
    subtitle: string;
    sections: Array<{ title: string; body: string }>;
    shortcutsTitle: string;
    backBtn: string;
    backToWorkbenchBtn: string;
  };
  credits: {
    title: string;
    subtitle: string;
    gameNoteTitle: string;
    gameNoteBody: string;
    backBtn: string;
  };
  phone: {
    deviceName: string;
    openPhoneBtn: string;
    closePhoneBtn: string;
    shortcutHint: string;
    backBtn: string;
    homeBtn: string;
    networkLabel: string;
    silentLabel: string;
    unreadLabel: string;
    homeSubtitle: string;
    appLabels: {
      messages: string;
      social: string;
      contacts: string;
      notifications: string;
      tasks: string;
      browser: string;
      calls: string;
      gallery: string;
      email: string;
      settings: string;
      pulse: string;
      relance: string;
    };
    messages: {
      title: string;
      searchPlaceholder: string;
      empty: string;
      openOnDesktop: string;
      openLinkMobile: string;
      unreadDot: string;
      allRead: string;
      inspectClue: string;
      clueRecorded: string;
      replyPromptTitle: string;
      pendingDelivery: string;
    };
    social: {
      title: string;
      empty: string;
      inspectClue: string;
      clueRecorded: string;
      verifyHandle: string;
      openOnDesktop: string;
      visitLink: string;
      accountCreatedLabel: string;
      followersLabel: string;
    };
    contacts: {
      title: string;
      searchPlaceholder: string;
      empty: string;
      openChat: string;
      openSocial: string;
      inspectContact: string;
      contactVerified: string;
      verifyInTools: string;
      phoneLabel: string;
      handleLabel: string;
      verificationLabel: string;
      noChatLinked: string;
      sourceChat: string;
      sourceCase: string;
      sourceSocial: string;
    };
    notifications: {
      title: string;
      empty: string;
      emptyHint: string;
      markAllRead: string;
      dismiss: string;
      checkUpdates: string;
      openAction: string;
      silentBanner: string;
      caseFeedBanner: string;
      inspectAlert: string;
      alertInspected: string;
      verifyTool: string;
      openChat: string;
      openSocial: string;
      openLinkMobile: string;
      openLinkDesktop: string;
    };
    tasks: {
      title: string;
      filterAll: string;
      filterActive: string;
      filterDone: string;
      emptyActive: string;
      emptyDone: string;
      freeRoamLabel: string;
      caseLabel: string;
      openTarget: string;
      openHubCase: string;
    };
    browser: {
      title: string;
      urlPlaceholder: string;
      bookmarksTitle: string;
      openOnDesktop: string;
      notFoundTitle: string;
      notFoundBody: string;
      goHome: string;
      inspectClue: string;
      clueRecorded: string;
      analyzeDomain: string;
      reviewsTitle: string;
      paymentTitle: string;
    };
    settings: {
      title: string;
      silentMode: string;
      silentModeDesc: string;
      masterAudio: string;
      masterAudioDesc: string;
      wallpaperTitle: string;
      wallpaperGraphite: string;
      wallpaperMidnight: string;
      wallpaperAmber: string;
      wallpaperSlate: string;
      languageLabel: string;
      shortcutsTitle: string;
      openProfile: string;
      openDesktopSettings: string;
      openCaseHub: string;
    };
    calls: {
      title: string;
      recentTab: string;
      keypadTab: string;
      callAction: string;
      hangUp: string;
      callingStatus: string;
      lineNoticeTitle: string;
      backspace: string;
    };
    gallery: {
      title: string;
      openFilesOnPc: string;
    };
    email: {
      title: string;
    };
  };
  notebook: {
    windowTitle: string;
    hudButton: string;
    shortcutHint: string;
    tabBriefing: string;
    tabObjectives: string;
    tabNotes: string;
    situationLabel: string;
    contextLabel: string;
    goalLabel: string;
    startingPointLabel: string;
    callerLabel: string;
    openStartingApp: string;
    primarySectionTitle: string;
    optionalSectionTitle: string;
    statusDone: string;
    statusInProgress: string;
    statusPending: string;
    progressSummary: string;
    allPrimaryDoneHint: string;
    nonBlockingNote: string;
    openTargetBtn: string;
    openToolsBtn: string;
    openPhoneBtn: string;
    openDecisionBtn: string;
    notesTitle: string;
    notesSubtitle: string;
    notesPlaceholder: string;
    notesSavedLocal: string;
    notesClearBtn: string;
    notesInsertSummaryBtn: string;
    notesSummaryTemplate: string;
    notesCharCount: string;
    objectiveCompletedToast: string;
    hintDrawerLabel: string;
    hintZeroPenaltyNote: string;
    hudHintBtn: string;
  };
  tutorial: {
    badgeLabel: string;
    stepCounterPrefix: string;
    skipBtn: string;
    backBtn: string;
    nextBtn: string;
    startCase01Btn: string;
    retryHintLabel: string;
    practiceSubmitTitle: string;
    practiceSubmitSubtitle: string;
    practiceFeedbackWrongVerdict: string;
    practiceFeedbackWeakReason: string;
    practiceFeedbackNeedVerify: string;
    loopTitle: string;
    loopSteps: Array<{ number: string; verb: string; detail: string }>;
    stages: {
      objective: { title: string; body: string; cta: string };
      interact: { title: string; body: string; cta: string };
      message: { title: string; body: string; cta: string };
      inspect: { title: string; body: string; cta: string };
      verify: { title: string; body: string; cta: string };
      notebook: { title: string; body: string; cta: string };
      decision: { title: string; body: string; cta: string };
      feedback: { title: string; body: string; cta: string };
      complete: { title: string; body: string; cta: string };
    };
  };
}

export const UI_TRANSLATIONS: Record<GameLanguage, UIStrings> = {
  'pt-BR': {
    meta: {
      pageTitle: 'Você Clicaria? — Mesa de Investigação Digital',
      pageDescription:
        'Jogo narrativo de investigação digital e cotidiano brasileiro. Analise links, e-mails, perfis e mensagens antes de clicar.',
    },
    common: {
      back: 'Voltar',
      close: 'Fechar',
      save: 'Salvar',
      cancel: 'Cancelar',
      open: 'Abrir',
      search: 'Buscar',
      loading: 'Carregando...',
      yes: 'Sim',
      no: 'Não',
      on: 'Ligado',
      off: 'Desligado',
      verified: 'Verificado',
      optional: 'Opcional',
      defaultLabel: 'Padrão',
      customLabel: 'Personalizado',
      languageLabel: 'Idioma',
      portugueseLabel: 'Português (BR)',
      englishLabel: 'English',
    },
    appNames: {
      messages: 'ZapVer Mensagens',
      email: 'CaixaPostal E-mail',
      browser: 'NavegaBR',
      social: 'ConectaBR',
      records: 'ConsultaLocal',
      videos: 'TelaFio Vídeos',
      files: 'Arquivos Locais',
      notes: 'Bloco de Notas',
      creator: 'Sobre o Criador',
      pulse: 'Pulso Rede Social',
      relance: 'Relance Snaps',
    },
    appShortNames: {
      messages: 'ZapVer',
      email: 'CaixaPostal',
      browser: 'NavegaBR',
      social: 'ConectaBR',
      records: 'ConsultaLocal',
      videos: 'TelaFio',
      files: 'Arquivos',
      notes: 'Notas',
      creator: 'Criador',
      pulse: 'Pulso',
      relance: 'Relance',
    },
    windowNames: {
      messages: 'ZapVer Mensagens',
      email: 'CaixaPostal',
      browser: 'NavegaBR · AchaTudo',
      social: 'ConectaBR',
      records: 'ConsultaLocal',
      videos: 'TelaFio',
      files: 'Arquivos',
      notes: 'Notas da Bancada',
      creator: 'Sobre o Criador · Pedro Gabriel',
      pulse: 'Pulso · Em Tempo Real',
      relance: 'Relance · Stories & Snaps',
      dossier: 'Dossiê do Caso',
      tools: 'Ferramentas de Verificação',
      evidence: 'Indícios Registrados',
      notebook: 'Caderno de Investigação',
      settings: 'Configurações do Mesa OS',
    },
    menu: {
      tagline: 'Investigação Digital · Estação Noturna',
      heroHeadline: 'Antes de clicar, conferir.',
      heroBody:
        'Analise mensagens, e-mails, lojas e perfis no computador para separar armadilhas reais de situações legítimas.',
      continueAction: 'Continuar',
      startInvestigationAction: 'Iniciar Investigação',
      freeRoamAction: 'Modo Livre',
      caseArchiveAction: 'Arquivo de Casos',
      settingsAction: 'Configurações',
      creditsAction: 'Créditos',
      exitAction: 'Sair',
      noSavedSessionHint: 'Nenhuma sessão salva encontrada neste dispositivo',
      standbyTitle: 'Sessão Encerrada com Segurança',
      standbyBody:
        'Todo o seu progresso e preferências foram salvos localmente. Como o jogo está rodando no navegador, o encerramento completo da janela depende da aba do navegador.',
      standbyResumeBtn: 'Voltar ao Menu',
      standbyCloseBlockedNote: 'Você pode fechar esta aba com segurança a qualquer momento.',
      playCampaign: 'Iniciar Investigação',
      continueCase: 'Continuar',
      playTutorialBtn: 'Treino Interativo',
      replayTutorialBtn: 'Rejogar Tutorial',
      freeDesktop: 'Modo Livre',
      casesBtn: 'Arquivo de Casos',
      howToPlayBtn: 'Manual de Campo',
      settingsBtn: 'Configurações',
      creditsBtn: 'Créditos',
      profileBtn: 'Identidade Local',
      statsCasesSolved: 'casos resolvidos',
      statsAchievements: 'conquistas',
      statsModeFree: 'Modo Livre Ativo',
      statsModeGuided: 'Campanha Sequencial',
      creatorBadge: 'Criado por Pedro Gabriel · EETIJA / Caicó-RN',
      languageHint: 'Alterar idioma do jogo',
      legalBtn: 'Legal & Privacidade',
      classIndBadge: '10',
      classIndTooltip: 'Classificação Indicativa: 10 Anos (Autoatribuição Recomendada). Simulação de fraudes virtuais e angústia leve.',
    },
    hub: {
      title: 'Central de Casos',
      subtitle: 'Escolha uma solicitação para analisar na mesa de investigação.',
      freeModeBanner: 'Modo Livre ativo — todos os casos liberados para exploração imediata.',
      completedCount: 'resolvidos',
      caseNumberPrefix: 'Caso',
      bonusBadge: 'Caso Bônus',
      solvedBadge: 'Resolvido',
      pendingBadge: 'Pendente',
      gradeLabel: 'Nota',
      startCaseBtn: 'Investigar Caso',
      replayCaseBtn: 'Reinvestigar',
      viewReportBtn: 'Ver Relatório',
      achievementsTitle: 'Conquistas da Bancada',
      achievementsLocked: 'Bloqueada',
      backToMenu: 'Menu Principal',
      openFreeDesktop: 'Ir para Área de Trabalho Livre',
      replayTutorialBtn: 'Rejogar Tutorial Interativo',
    },
    boot: {
      loadingSystem: 'Inicializando Mesa Digital v2.4...',
      mountingDesktop: 'Montando aplicativos locais e área de trabalho...',
      connectingLocalNet: 'Isolando rede offline (.example) e histórico...',
      checkingProfile: 'Carregando perfil local:',
      welcomePrefix: 'Sessão pronta para',
      readyLabel: 'Entrando no sistema',
      tutorialHeaderTag: 'TREINO INTERATIVO',
    },
    intro: {
      skipBtn: 'Pular introdução',
      continueBtn: 'Avançar',
      step1Title: '22:40 · Mesa de Trabalho',
      step1Body:
        'Chuva fina na janela enquanto você revisa os aplicativos no monitor. Toda semana alguém próximo encaminha uma "urgência" ou promoção difícil de acreditar.',
      step2Title: 'Calma no exame, sem paranoia',
      step2Body:
        'Nem todo link estranho é golpe, e nem todo site bem-feito é confiável. Seu papel é checar domínio, cabeçalhos técnicos, extratos e contexto.',
      step3Title: 'Primeiro chamado chegando...',
      step3Body:
        'Tio Nelson acabou de mandar uma mensagem ansiosa sobre um celular com 81% de desconto. Hora de abrir a bancada.',
      tutorialStep3Title: 'Aquecimento antes dos chamados reais',
      tutorialStep3Body:
        'Antes de atender Tio Nelson no Caso 01, sua vizinha Tia Lúcia enviou um cupom de treino. Vamos praticar os comandos básicos da mesa em menos de 2 minutos.',
    },
    desktop: {
      campaignWorkstation: 'Mesa Investigativa',
      personalDesktopBadge: 'Área de Trabalho Livre',
      personalizeBtn: 'Personalizar',
      caseHubBtn: 'Casos',
      notificationsBtn: 'Notificações',
      profileBtn: 'Perfil',
      settingsBtn: 'Ajustes',
      menuBtn: 'Menu',
      openCaseApps: 'Apps do Caso',
      openWindows: 'Janelas',
      minimize: 'Minimizar',
      maximize: 'Maximizar',
      restore: 'Restaurar',
      closeWindow: 'Fechar janela',
      launcherTitle: 'Aplicativos do Sistema',
      submitVerdictBtn: 'Emitir Parecer',
      freeDesktopStatus: 'Exploração livre · Eventos dinâmicos ativos',
      activeSessionLabel: 'Sessão local ativa',
      doubleClickHint: 'Clique para abrir qualquer janela no desktop',
      noOpenWindows: 'Nenhuma janela aberta na área de trabalho.',
      openLauncherHint: 'Use os ícones ao lado ou a barra inferior para abrir qualquer aplicativo.',
      resetLayoutBtn: 'Reorganizar janelas',
      snapLeft: 'Encaixar à esquerda',
      snapRight: 'Encaixar à direita',
      newNoteAction: 'Nova anotação rápida',
      refreshDesktop: 'Atualizar área de trabalho',
      closeMenu: 'Fechar menu',
      clockPopoverTitle: 'Relógio da bancada',
      clockNightNote: 'Turno noturno · Mesa local',
      workstationLabel: 'Bancada local',
      freeRoamWelcomeTitle: 'Seu espaço livre entre casos',
      freeRoamWelcomeBody:
        'Explore TelaFio, NavegaBR, Notas ou Personalizar no seu ritmo, aperte P para abrir o celular e clique em Casos no topo quando quiser investigar.',
    },
    personalize: {
      title: 'Personalizar Área de Trabalho',
      subtitle: 'Escolha o papel de parede, ajuste leitura e configure o estilo da barra do sistema.',
      tabWallpaper: 'Papel de Parede',
      tabLayout: 'Ícones, Dock & Tema',
      wallpaperGalleryTitle: 'Galeria da Estação',
      uploadCustomBtn: 'Enviar imagem do computador',
      removeCustomBtn: 'Remover imagem personalizada',
      uploadHint: 'Aceita PNG, JPEG ou WebP até 5 MB (salvo localmente no navegador).',
      uploadErrorInvalid: 'Arquivo inválido ou maior que 5 MB. Use PNG, JPEG ou WebP.',
      fitModeLabel: 'Ajuste da imagem',
      fitCover: 'Preencher tela',
      fitContain: 'Ajustar inteiro',
      fitCenter: 'Centralizar',
      overlayDimLabel: 'Escurecimento para leitura dos ícones',
      iconSizeLabel: 'Tamanho dos ícones na área de trabalho',
      iconCompact: 'Compacto',
      iconMedium: 'Médio',
      iconLarge: 'Grande',
      dockStyleLabel: 'Estilo da barra de aplicativos',
      dockBar: 'Barra fixa inferior',
      dockFloating: 'Dock flutuante',
      osThemeLabel: 'Tom das janelas e painéis',
      themeDark: 'Noite Profunda',
      themeSoft: 'Ardósia Suave',
      accentThemeLabel: 'Cor de destaque do sistema',
      accentTungsten: 'Grafite Neutro',
      accentRain: 'Ardósia Fria',
      accentPhosphor: 'Sálvia Discreta',
      accentArchival: 'Prata Acetato',
      previewTitle: 'Prévia da estação',
      applyDone: 'Aparência atualizada',
      customUploadedLabel: 'Imagem enviada por você',
    },
    settings: {
      title: 'Configurações do Sistema',
      subtitle: 'Áudio granular, exibição, acessibilidade, legendas, jogabilidade e controles.',
      categories: {
        audio: 'Áudio',
        display: 'Exibição',
        accessibility: 'Acessibilidade',
        subtitlesAndLanguage: 'Legendas e Idioma',
        gameplay: 'Jogabilidade',
        controls: 'Controles',
        legal: 'Legal & Privacidade',
      },
      languageSection: 'Idioma da Interface & História',
      languageDesc: 'Altera menus, casos, notícias, vídeos e ferramentas imediatamente.',
      profileAndDesktopSection: 'Identidade & Mesa',
      audioSection: 'Canais de Áudio',
      masterAudio: 'Áudio geral do jogo',
      masterAudioDesc: 'Ativa ou silencia todos os sons sintetizados, ambiente e diálogos.',
      masterVolumeLabel: 'Volume principal',
      sfxVolume: 'Efeitos sonoros (UI)',
      ambienceToggle: 'Chuva noturna e ruído de sala',
      ambienceVolume: 'Volume do ambiente',
      videoAudioToggle: 'Áudio nos vídeos do TelaFio',
      dialogueAudioToggle: 'Falas simuladas dos personagens',
      dialogueAudioDesc: 'Vozes melódicas originais sincronizadas com as legendas dos vídeos.',
      musicAudioToggle: 'Música e vinhetas de cena',
      musicVolumeLabel: 'Volume de música e vinhetas',
      fullscreenToggle: 'Tela cheia',
      fullscreenDesc: 'Alterna o modo tela cheia quando suportado pelo navegador.',
      fullscreenUnsupported: 'Tela cheia indisponível neste contêiner.',
      uiScaleLabel: 'Escala da interface',
      uiScaleDesc: 'Ajusta o dimensionamento geral dos menus, botões e painéis.',
      brightnessLabel: 'Brilho / gama da cena',
      brightnessDesc: 'Calibra a luminosidade do ambiente e da interface.',
      visualSection: 'Conforto Visual & Leitura',
      reducedMotion: 'Movimento reduzido',
      reducedMotionDesc: 'Desativa paralaxe intensa e animações amplas.',
      highContrast: 'Modo de alto contraste',
      highContrastDesc: 'Reforça contornos, sublinhados e leitura em elementos interativos.',
      textScaleLabel: 'Tamanho do texto',
      textScaleDesc: 'Amplia textos de leitura, notas e diálogos na bancada.',
      readabilityModeLabel: 'Melhorias de legibilidade',
      readabilityModeDesc: 'Aumenta espaçamento entre linhas e clareza tipográfica.',
      highlightClues: 'Realce visual em pistas examináveis',
      highlightCluesDesc: 'Aplica um fundo sutil em links e elementos que podem ser inspecionados.',
      subtitlesEnabledLabel: 'Exibir legendas',
      subtitlesEnabledDesc: 'Mostra legendas na abertura cinemática e no reprodutor TelaFio.',
      subtitleSizeLabel: 'Tamanho das legendas',
      subtitleSizeSmall: 'Pequeno',
      subtitleSizeMedium: 'Médio',
      subtitleSizeLarge: 'Grande',
      subtitleHighContrastLabel: 'Contraste elevado nas legendas',
      subtitleHighContrastDesc: 'Fundo sólido escuro com borda definida atrás de cada legenda.',
      hintsEnabledLabel: 'Dicas de investigação',
      hintsEnabledDesc: 'Permite abrir dicas progressivas sem penalidade no Caderno.',
      confirmDecisionsLabel: 'Confirmar decisões importantes',
      confirmDecisionsDesc: 'Solicita uma revisão rápida antes de registrar o parecer final do caso.',
      controlsDesc: 'Atalhos de teclado e interações diretas da estação.',
      controlsGroups: {
        global: 'Menu & Geral',
        workbench: 'Bancada de Investigação',
        navigation: 'Celular & Navegação',
      },
      freeMode: 'Desbloquear todos os casos (Modo Livre)',
      freeModeDesc: 'Libera imediatamente os 12 casos no Arquivo para acesso livre.',
      notificationsSection: 'Notificações do Mundo Vivo',
      notifEnabled: 'Ativar eventos em tempo real',
      notifQuietMode: 'Modo silencioso (sem pop-ups)',
      notifSound: 'Som discreto de notificação',
      notifFrequency: 'Cadência de eventos',
      freqMinimal: 'Discreta',
      freqNormal: 'Normal',
      freqFrequent: 'Frequente',
      openPersonalizeBtn: 'Personalizar Papel de Parede e Desktop',
      replayTutorialBtn: 'Rejogar Tutorial Interativo',
      replayTutorialDesc: 'Reabre a prática guiada antes do Caso 01 para revisar os comandos.',
      resetSection: 'Dados Locais',
      resetBtn: 'Reiniciar progresso da campanha',
      resetConfirmTitle: 'Apagar relatórios e progresso?',
      resetConfirmText: 'Isso remove seus relatórios de casos e conquistas salvos localmente.',
      resetConfirmBtn: 'Confirmar reinício',
      legal: {
        categoryLabel: 'Conformidade Legal & Privacidade',
        title: 'Transparência, Privacidade & Marco Legal',
        subtitle: 'Conformidade com a LGPD (Lei nº 13.709/2018), Marco Civil da Internet (Lei nº 12.965/2014), Marco Legal dos Jogos (Lei nº 14.852/2024) e ClassInd (Portaria MJSP nº 502/2021).',
        classIndHeading: 'Classificação Indicativa (Autoatribuição Recomendada)',
        classIndAge: '10 Anos',
        classIndBadgeText: 'NÃO RECOMENDADO PARA MENORES DE 10 ANOS',
        classIndDescriptors: 'Atos Criminosos Virtuais (Simulação de Golpes) · Angústia Leve',
        classIndLegalNotice: 'Autoatribuição fundamentada na Portaria MJSP nº 502/2021 e no Guia Prático de Classificação Indicativa de Jogos Eletrônicos. As simulações têm propósito puramente educativo e preventivo, sem conteúdo de violência física, sexo ou drogas.',
        privacyHeading: 'Privacidade por Concepção (Privacy by Design - LGPD)',
        privacySubtitle: 'Seus dados e notas nunca saem do seu próprio computador.',
        privacyLocalFirst: 'Todo o progresso, notas de investigação, avatar personalizado e preferências ficam salvos exclusivamente no armazenamento local do seu navegador (localStorage e IndexedDB).',
        privacyNoTelemetry: 'Não utilizamos Google Analytics, Meta Pixel, cookies rastreadores ou quaisquer ferramentas de monitoramento de comportamento.',
        privacyNoServer: 'Não possuímos servidores remotos de banco de dados, nem coletamos e-mails, telefones, senhas ou dados civis.',
        privacyFontsLocal: 'Todas as fontes tipográficas, ilustrações e mídias são servidas localmente pelo pacote compilado, garantindo zero vazamento involuntário de tráfego de rede para servidores externos.',
        rightsHeading: 'Direitos do Titular & Gerenciamento de Dados (Art. 18 da LGPD)',
        rightsSubtitle: 'Você tem controle e autonomia total para exportar ou apagar os dados salvos.',
        rightsEraseBtn: 'Redefinir Tudo e Apagar Dados Locais',
        rightsExportBtn: 'Exportar Save (.JSON)',
        rightsImportBtn: 'Importar Save (.JSON)',
        rightsImportSuccess: 'Save importado com sucesso! A sessão foi atualizada.',
        rightsImportError: 'Erro ao importar: arquivo inválido ou formato incompatível.',
        termsHeading: 'Termos de Uso & Marco Legal dos Jogos (Lei nº 14.852/2024)',
        termsSubtitle: 'Simulação interativa gratuita e livre de mecânicas predatórias.',
        termsFreeAccess: 'O jogo é 100% gratuito. Todos os 12 casos da campanha, tutoriais e ferramentas investigativas estão acessíveis sem exigência de pagamento, cadastro ou assinatura.',
        termsNoLootboxes: 'Em estrito cumprimento à Lei nº 14.852/2024, inexistem compras dentro do aplicativo (in-app purchases), caixas de recompensa (loot boxes) ou jogos de azar.',
        termsPixNotice: 'Apoio Voluntário via Pix: Qualquer contribuição espontânea via Pix possui natureza jurídica de doação civil de incentivo à produção independente. Não configura venda de produto ou serviço, nem concede qualquer vantagem competitiva no jogo.',
        disclaimerHeading: 'Aviso Legal & Universo Ficcional (Leis nº 9.609/98 e 9.610/98)',
        disclaimerSubtitle: 'Simulação artística e didática em metrópole fictícia.',
        disclaimerNotLegalAdvice: 'As pistas e os relatórios periciais gerados no jogo são peças fictícias de gameplay investigativo. Não constituem laudo técnico oficial de perícia criminal ou parecer jurídico formal.',
        disclaimerVeridia: 'Ambientação em Verídia (Cascádia): Todas as histórias se passam na metrópole cenográfica de Verídia. Nomes, logradouros, empresas simuladas e personagens são puramente ficcionais.',
        disclaimerReservedDomains: 'Navegação Segura (.example): Todos os endereços de internet simulados utilizam o padrão reservado internacional .example (RFC 2606 / RFC 6761), tornando tecnicamente impossível qualquer colisão com websites reais.',
        disclaimerParody: 'Direito de Paródia: Os aplicativos simulados (ZapVer, Telefil, Pulso, FeiraJá) são pastiches e paródias amparados pelo Art. 47 da Lei nº 9.610/1998 (Lei de Direitos Autorais). O jogo não possui qualquer vínculo com marcas comerciais do mundo real.',
        docsSectionTitle: 'Documentação Técnica e Jurídica Oficial no Repositório',
        docsAvailableNote: 'Documentos integrais disponíveis em /docs: Relatório de Auditoria (legal-compliance-audit.md), Política de Privacidade (privacy-policy.md), Termos de Uso (terms-of-use.md), Aviso Legal (legal-disclaimer.md), Declaração Ficcional (fictional-universe-notice.md) e Checklist (compliance-review-checklist.md).',
      },
    },
    profile: {
      titleEdit: 'Identidade Local do Jogador',
      titleOnboarding: 'Configurar Perfil na Mesa Digital',
      subtitle: 'Personalize como seu nome, @ e foto aparecem nos chats, e-mails e comentários do TelaFio.',
      displayNameLabel: 'Nome de exibição',
      handleLabel: 'Identificador (@handle)',
      bioLabel: 'Biografia curta',
      avatarLabel: 'Foto ou retrato de perfil',
      uploadAvatarBtn: 'Enviar imagem',
      removeAvatarBtn: 'Usar retrato ilustrado',
      useDefaultBtn: 'Usar identidade padrão (Alex Menezes)',
      saveContinueBtn: 'Salvar e Entrar',
      saveChangesBtn: 'Salvar Alterações',
      validationName: 'Informe um nome com pelo menos 2 caracteres.',
    },
    browser: {
      backTooltip: 'Voltar página',
      forwardTooltip: 'Avançar página',
      reloadTooltip: 'Recarregar página',
      newTabTooltip: 'Nova aba',
      historyTooltip: 'Histórico recente',
      historyTitle: 'Páginas visitadas nesta aba',
      historyEmpty: 'Nenhuma navegação anterior nesta aba.',
      bookmarksLabel: 'Favoritos',
      urlPlaceholder: 'Digite um endereço .example ou pesquise no AchaTudo...',
      goBtn: 'Ir',
      secureLabel: 'Conexão HTTPS',
      warningLabel: 'Atenção no domínio',
      achatudoSubtitle: 'Índice local simulado de sites, notícias, lojas e fóruns (.example)',
      achatudoSearchPlaceholder: 'Pesquisar sites, empresas, termos ou URLs...',
      achatudoSearchBtn: 'Pesquisar',
      achatudoQuickTopics: 'Sugestões rápidas',
      achatudoAllFilter: 'Tudo',
      achatudoNewsFilter: 'Notícias',
      achatudoForumFilter: 'Comunidade',
      achatudoShopFilter: 'Lojas',
      achatudoCreatorsFilter: 'Criadores',
      sponsoredLabel: 'Patrocinado',
      notFoundTitle: 'Endereço não encontrado na rede local',
      notFoundBody: 'Este navegador opera em ambiente isolado (.example). Verifique a digitação ou use o buscador AchaTudo.',
      notFoundBackHome: 'Voltar para o AchaTudo',
      verifiedShopTag: 'Comércio Verificado',
      urgentPromoTag: 'Oferta Relâmpago',
      legalFooterTitle: 'Rodapé Institucional',
      inspectElementHint: 'Clique em elementos sublinhados para examinar pistas.',
      inspectPrice: 'Examinar oferta de preço',
      inspectPayment: 'Examinar recebedor do pagamento',
      inspectReviews: 'Examinar padrão das avaliações',
      inspectFooter: 'Examinar CNPJ e rodapé',
      paymentBoxTitle: 'Dados de Pagamento no Checkout',
      beneficiaryLabel: 'Recebedor exibido',
      reviewsTitle: 'Avaliações de Compradores',
      openSiteAction: 'Acessar',
    },
    videos: {
      platformName: 'TelaFio',
      searchPlaceholder: 'Buscar vídeos, canais ou temas...',
      allCategories: 'Todos',
      tabPlayer: 'Player',
      tabExplore: 'Explorar',
      tabSaved: 'Salvos',
      tabHistory: 'Histórico',
      expandPlayer: 'Expandir player',
      compactPlayer: 'Modo padrão',
      timelineLabel: 'Linha do tempo do vídeo',
      viewGrid: 'Ver grade',
      categories: {
        tech: 'Tecnologia',
        security: 'Segurança Digital',
        daily: 'Cotidiano',
        maker: 'Maker & Robótica',
        music: 'Música & Foco',
        gamingComedy: 'Jogos & Humor',
      },
      play: 'Reproduzir',
      pause: 'Pausar',
      replay: 'Assistir de novo',
      muteVideo: 'Silenciar vídeo',
      unmuteVideo: 'Ativar som do vídeo',
      dialogueAudioOn: 'Vozes ligadas',
      dialogueAudioOff: 'Vozes mudas',
      subtitlesOn: 'Legendas',
      subtitlesOff: 'Sem legendas',
      like: 'Curtir',
      liked: 'Curtido',
      save: 'Salvar',
      saved: 'Salvo',
      subscribe: 'Inscrever-se',
      subscribed: 'Inscrito',
      subscribersSuffix: 'inscritos',
      viewsSuffix: 'visualizações',
      commentsTitle: 'Comentários da comunidade',
      commentPlaceholder: 'Escreva um comentário público no vídeo...',
      commentSubmit: 'Comentar',
      noResults: 'Nenhum vídeo encontrado para este filtro.',
      upNextTitle: 'Explorar outros canais',
      watchedBadge: 'Assistido',
      scenePrefix: 'Cena',
      chatterBadge: 'Voz simulada',
    },
    apps: {
      messages: {
        searchPlaceholder: 'Filtrar conversas...',
        threadsTitle: 'Conversas',
        forwardedTag: 'Encaminhada',
        openLink: 'Abrir no navegador',
        inspectEvidence: 'Examinar indício',
        noThreads: 'Nenhuma conversa encontrada.',
        playerBadge: 'Você',
      },
      email: {
        inboxTitle: 'Caixa de Entrada',
        fromLabel: 'De:',
        toLabel: 'Para:',
        replyToLabel: 'Responder para:',
        returnPathLabel: 'Return-Path:',
        headersToggle: 'Cabeçalhos Técnicos',
        attachmentsLabel: 'Anexos',
        inspectHeaderBtn: 'Examinar cabeçalho completo',
        noEmails: 'Nenhum e-mail nesta caixa.',
      },
      social: {
        followersLabel: 'seguidores',
        followingLabel: 'seguindo',
        joinedLabel: 'Entrada:',
        websiteLabel: 'Site:',
        postsTitle: 'Publicações',
        commentsTitle: 'Respostas',
        inspectProfile: 'Examinar idade e conta',
        inspectPost: 'Examinar engajamento',
      },
      records: {
        title: 'Registros & Comprovantes Locais',
        subtitle: 'Histórico de compras, extratos simulados e normas oficiais para conferência.',
        filterAll: 'Todos',
        filterOrders: 'Pedidos',
        filterStatements: 'Extratos',
        filterPolicies: 'Normas',
        referenceLabel: 'Referência',
        inspectRecord: 'Registrar como evidência',
        empty: 'Nenhum registro pessoal ou extrato vinculado.',
        freeRoamLead: 'Registros pessoais e referências locais do computador.',
        caseLead: 'Use estes registros oficiais locais para comparar com mensagens, cobranças e e-mails recebidos.',
        headerTag: 'Histórico Pessoal & Normas',
      },
      files: {
        title: 'Gerenciador de Arquivos',
        foldersLabel: 'Pastas locais',
        allFolders: 'Todas',
        openExternalLink: 'Abrir no NavegaBR',
        previewTitle: 'Visualização do arquivo',
        noFileSelected: 'Selecione um arquivo ao lado para ler seu conteúdo.',
        readBadge: 'Lido',
        newBadge: 'Novo',
        folderDocs: 'Documentos',
        folderDownloads: 'Downloads',
        folderSystem: 'Arquivos do Sistema',
        folderSavedCases: 'Casos Salvos',
        reportsTitle: 'Arquivo de Relatórios Concluídos',
        reportsSubtitle: 'Dossiês finalizados na sua campanha investigativa.',
        reportsEmpty: 'Nenhum relatório investigativo salvo ainda.',
        startCase1Btn: 'Iniciar Caso 01',
        openReportBtn: 'Abrir Relatório',
        gradePrefix: 'Nota',
        verdictRight: 'Conclusão correta',
        verdictWrong: 'Divergente',
      },
      notes: {
        title: 'Anotações da Bancada',
        newNoteBtn: 'Nova Nota',
        deleteNoteBtn: 'Excluir',
        titlePlaceholder: 'Título da anotação...',
        bodyPlaceholder: 'Escreva observações sobre os casos, domínios ou lembretes pessoais...',
        emptyState: 'Crie uma nota ou selecione uma existente na lista.',
        untitled: 'Sem título',
        headerCount: 'Notas',
      },
      creator: {
        headerTitle: 'Pedro Gabriel',
        headerSubtitle: 'Desenvolvedor Independente · Caicó, RN',
        roleLabel: 'Autor & Desenvolvedor',
        tabAbout: 'Sobre & Projetos',
        tabPix: 'Apoiar via Pix',
        bioTitle: 'Sobre o Criador',
        educationTitle: 'Formação & Atuação',
        recognitionTitle: 'Destaques',
        projectsTitle: 'Projetos Públicos no GitHub',
        linksTitle: 'Contatos & Redes Oficiais',
        externalLinksBadge: 'Links externos',
        pixTitle: 'Apoiar o Projeto via Pix (Offline)',
        pixSubtitle: 'Se "Você Clicaria?" te ajudou ou divertiu, você pode apoiar diretamente copiando a chave Pix oficial do criador.',
        pixKeyLabel: 'Chave Aleatória Pix',
        pixCopiaLabel: 'Código Pix Copia e Cola',
        copyBtn: 'Copiar',
        copiedMsg: 'Copiado!',
        beneficiaryLabel: 'Recebedor:',
        qrHelperText: 'Ambiente simulado offline: copie o código acima para usar no aplicativo do seu banco.',
        externalConfirmTitle: 'Abrir link externo?',
        externalConfirmBody: 'Você está prestes a abrir uma página externa real fora do ambiente simulado do jogo:',
        externalOpenBtn: 'Abrir página',
        enlargeQr: 'Ampliar QR Code',
        closeQr: 'Fechar QR ampliado',
        qrGenerating: 'Gerando QR Code...',
        crcVerified: 'BR Code verificado localmente',
        crcFailed: 'Atenção: falha na verificação',
        pixOfflineNote: 'QR Code gerado 100% offline a partir do payload oficial Pix Copia e Cola.',
        pixVoluntaryHeader: 'Apoio Voluntário ao Projeto',
        pixFreeHeadline: 'Você Clicaria? é gratuito e sem anúncios',
        pixBody1: 'Se você gostou da experiência e quiser apoiar voluntariamente os estudos e novos projetos independentes de',
        pixBody2: 'utilize o aplicativo do seu banco para escanear o QR Code ou copiar uma das opções abaixo.',
        pixDisclaimer: 'Este jogo não processa pagamentos nem solicita dados bancários internamente. Qualquer transferência acontece apenas fora do jogo, diretamente no seu banco.',
        pixUuidLabel: 'Chave Pix Aleatória (UUID)',
        pixStandardLabel: 'Padrão BCB',
        pixCopyKeyBtn: 'Copiar Chave Aleatória',
        pixCopiedKeyBtn: 'Chave Aleatória Copiada!',
        pixPayloadTitle: 'Pix Copia e Cola (EMV Completo)',
        pixCopyPayloadBtn: 'Copiar Pix Copia e Cola',
        pixCopiedPayloadBtn: 'Pix Copia e Cola Copiado!',
        qrScanHint: 'Aponte a câmera do aplicativo do seu banco para este QR Code.',
      },
    },
    workbench: {
      dossierTitle: 'Dossiê do Caso',
      dossierContextTitle: 'Contexto do Caso',
      callerRequestPrefix: 'Pedido de',
      involvedPeopleTitle: 'Pessoas Envolvidas',
      restartCaseBtn: 'Reiniciar este caso',
      confirmRestartBtn: 'Confirmar reinício',
      toolsTitle: 'Ferramentas Técnicas',
      evidenceTitle: 'Quadro de Indícios',
      evidenceEmptyTitle: 'Nenhuma evidência examinada ainda',
      evidenceEmptyBody: 'Clique nos elementos interativos dentro das mensagens, e-mails, navegador e registros para inspecionar e registrar o que julgar relevante.',
      openDetailsBtn: 'Abrir detalhes',
      examinedTag: 'Examinada',
      pinnedTag: 'Registrada para parecer',
      briefingLabel: 'Resumo do Chamado',
      callerQuoteLabel: 'Relato Recebido',
      protagonistNoteLabel: 'Nota da Bancada',
      progressLabel: 'Progresso da Verificação',
      evidencesFound: 'examinados',
      evidencesPinned: 'fixados no relatório',
      readyToDecide: 'Pronto para emitir parecer',
      domainTab: 'Domínio',
      identityTab: 'Identidade',
      crossTab: 'Comparar',
      domainToolTitle: 'Analisador de Domínio (WHOIS / SSL)',
      domainPlaceholder: 'Ex.: aura-outlet-relampago.example',
      domainRunBtn: 'Consultar Domínio',
      domainResultsTitle: 'Consultas realizadas',
      domainEmpty: 'Digite um domínio .example citado nos aplicativos ou examine um link para consultá-lo aqui.',
      domainSuggestionsLabel: 'Endereços identificados:',
      showCaseHintsBtn: 'Mostrar sugestões do caso',
      hideCaseHintsBtn: 'Ocultar sugestões',
      noDomainRecordsHint: 'Este caso não envolve registros de domínios externos.',
      identityToolTitle: 'Verificador de Identidade, CNPJ & Remetente',
      identityPlaceholder: 'Ex.: 48.291.004/0001-19 ou @clara.mendes.vc',
      identityRunBtn: 'Verificar Identidade',
      identityEmpty: 'Consulte CNPJs, remetentes de e-mail, telefones ou @handles citados no caso.',
      identitySuggestionsLabel: 'Registros identificados:',
      noIdentityRecordsHint: 'Digite um CNPJ, @perfil, telefone ou e-mail visto nos apps.',
      statusAttention: 'Atenção',
      statusEstablished: 'Consolidado',
      statusVerified: 'Consistente',
      statusMismatch: 'Divergente',
      statusUnregistered: 'Sem vínculo',
      whoisCreated: 'Criação',
      whoisRegistrar: 'Registrador',
      whoisRegistrant: 'Titular',
      whoisSsl: 'SSL/TLS',
      crossToolTitle: 'Comparador Cruzado de Evidências',
      crossSelectA: 'Evidência A',
      crossSelectB: 'Evidência B',
      crossCompareBtn: 'Cruzar Evidências',
      crossEmpty: 'Selecione duas pistas examinadas para testar contradições ou confirmações.',
      crossNeedTwo: 'Examine pelo menos 2 indícios nos aplicativos do caso para habilitá-los no comparador.',
      crossPickSameError: 'Selecione dois indícios distintos para cruzar os dados.',
      crossNoMatch: 'Esses dois indícios não formam uma contradição ou confirmação direta entre si.',
      crossAlreadyFound: 'Análise já registrada',
      crossDiscoveredTitle: 'Conexões Descobertas',
      crossSelectFirst: 'Selecionar primeiro indício...',
      crossSelectSecond: 'Selecionar segundo indício...',
      pinEvidence: 'Fixar no parecer',
      unpinEvidence: 'Remover do parecer',
      inspectBtn: 'Examinar',
      sendToDomainTool: 'Analisar domínio na ferramenta',
      sendToIdentityTool: 'Verificar identidade na ferramenta',
      categoryLabels: {
        domain: 'Domínio',
        identity: 'Identidade',
        financial: 'Financeiro',
        context: 'Contexto',
        behavior: 'Comportamento',
        metadata: 'Metadados',
      },
      relevanceLabels: {
        critical: 'Crítica',
        supporting: 'Apoio',
        noise: 'Ruído visual',
        easter_egg: 'Detalhe oculto',
      },
      evidenceStatusLabels: {
        unexamined: 'Não examinada',
        inspected: 'Examinada',
        needs_verification: 'Pede checagem em Ferramentas',
        verified_consistent: 'Verificada · Consistente',
        verified_risk: 'Verificada · Sinal de alerta',
        corroborated: 'Confirmada em cruzamento',
        contradicted: 'Contradita em cruzamento',
      },
      sourceCoverageTitle: 'Fontes do Caso',
      sourceVisited: 'Aberta',
      sourceUnopened: 'Não aberta',
      hypothesisTitle: 'Hipótese de Trabalho',
      hypothesisSubtitle: 'Registre sua leitura atual conforme compara fontes e revisa premissas.',
      hypothesisNotePlaceholder: 'Anotação rápida de raciocínio (opcional)...',
      hypothesisOptions: {
        fraud: 'Fraude provável',
        legitimate: 'Situação legítima',
        misunderstanding: 'Mal-entendido / ruído',
        insufficient: 'Dados insuficientes',
      },
      hintTitle: 'Empurrãozinho (Sem Penalidade)',
      hintShowBtn: 'Ver primeira dica (1/3)',
      hintNextBtn: 'Próxima dica',
      hintMaxReached: 'Todas as 3 dicas desta pista já estão abertas.',
      verificationFindingLabel: 'Resultado da Verificação Técnica',
      linkedCrossChecksLabel: 'Cruzamentos Ligados a Este Indício',
      filterAll: 'Todas',
      filterPinned: 'Fixadas',
      filterNeedsCheck: 'Com checagem / risco',
      toolGuidanceDomain: 'Leia URLs, rodapés e links nos apps para descobrir quais domínios .example testar aqui.',
      toolGuidanceIdentity: 'Digite ou envie um CNPJ, @perfil, telefone ou remetente encontrado nos documentos do caso.',
      prefillReadyHint: 'Alvo carregado no campo acima. Revise e execute a consulta para verificar os dados.',
      crossHelperTip: 'Dica: junte um indício de um canal (ex.: Mensagens) com outro de site, e-mail ou documento para achar contradições ou confirmações.',
      pendingCheckBadge: 'pendente',
      crossRelationTypes: {
        contradiction: 'Contradição',
        confirmation: 'Confirmação',
        neutral: 'Contexto',
      },
      hintsDisabledNote: 'Dicas de investigação desativadas nas Configurações.',
    },
    decision: {
      title: 'Emitir Parecer Investigativo',
      subtitle: 'Escolha o veredito, selecione as evidências que o sustentam e aponte a síntese mais precisa.',
      stepVerdict: '1. Veredito Final',
      stepEvidence: '2. Evidências Principais',
      stepReasoning: '3. Síntese da Investigação',
      pinnedHint: 'Indícios marcados previamente já vêm selecionados, mas você pode ajustar.',
      continueBtn: 'Continuar Investigando',
      noEvidenceWarning:
        'Você ainda não examinou indícios nos aplicativos. Pode emitir o parecer assim mesmo, mas seu relatório ficará sem provas anexadas.',
      zeroSelectedWarning:
        'Nenhuma evidência está anexada ao parecer. Selecione ao menos 1 prova examinada para fundamentar sua conclusão.',
      unverifiedAttachedWarning:
        'Um ou mais indícios anexados ainda possuem checagem externa pendente nas Ferramentas Técnicas.',
      hypothesisReminder: 'Sua hipótese no dossiê:',
      verifiedChecksLabel: 'Verificações técnicas',
      crossChecksFoundLabel: 'Cruzamentos encontrados',
      submitBtn: 'Registrar Parecer Final',
      confirmSubmitTitle: 'Confirmar envio do parecer final?',
      confirmSubmitBody: 'Revise sua conclusão e provas anexadas. Ao confirmar, o relatório do caso será encerrado.',
      confirmSubmitAction: 'Confirmar e Enviar',
      needSelection: 'Selecione um veredito e uma síntese para concluir.',
    },
    report: {
      title: 'Relatório do Caso',
      correctVerdict: 'Veredito Correto',
      incorrectVerdict: 'Veredito Incorreto',
      scoreBreakdown: 'Pontuação Detalhada',
      verdictPts: 'Veredito',
      discoveryPts: 'Indícios examinados',
      registrationPts: 'Evidências no parecer',
      toolsPts: 'Uso das ferramentas',
      synthesisPts: 'Síntese escolhida',
      bonusPts: 'Bônus por provas cruzadas',
      totalPts: 'Pontuação Total',
      keyTakeawaysTitle: 'Lições do Caso',
      discoveredCrossChecksTitle: 'Provas Cruzadas Encontradas',
      processAuditTitle: 'Auditoria do Método Investigativo',
      sourcesVerifiedStat: 'Fontes verificadas',
      relevantCluesStat: 'Pistas centrais levantadas',
      distractorsAttachedStat: 'Ruídos anexados como prova',
      crossChecksStat: 'Cruzamentos realizados',
      distractorWarningNote: 'Dica: um ou mais indícios anexados eram só aparência (como selo ou visual bonito) e não provavam o caso sozinhos.',
      luckyGuessBanner: 'Você acertou o desfecho, mas quase sem checar as pistas — vale dar uma olhada nas Ferramentas na próxima vez!',
      qualityLabels: {
        rigorous: 'Investigação Rigorosa',
        solid: 'Investigação Consistente',
        partial: 'Análise Parcial',
        lucky_guess: 'Na Mosca, Mas Sem Checar',
        premature: 'Faltou Investigar Mais',
      },
      qualityDescriptions: {
        rigorous: 'Você reuniu as provas essenciais, validou fontes externas e fundamentou o veredito sem se deixar levar por ruído.',
        solid: 'Você examinou boas fontes e validou pistas relevantes, embora ainda houvesse detalhes ou cruzamentos adicionais.',
        partial: 'Parte das pistas relevantes ficou de fora ou faltaram verificações independentes antes do parecer.',
        lucky_guess: 'O veredito bateu com a realidade, mas poucas pistas foram abertas e nenhuma fonte técnica confirmou sua leitura.',
        premature: 'A decisão saiu antes de reunir indícios suficientes ou comparar as fontes entre si.',
      },
      nextCaseBtn: 'Próximo Caso',
      replayBtn: 'Reinvestigar Caso',
      backToHubBtn: 'Voltar para Central de Casos',
      backToDesktopBtn: 'Ir para Área de Trabalho Livre',
    },
    pause: {
      title: 'Sessão Pausada',
      resumeBtn: 'Retomar Bancada',
      restartBtn: 'Reiniciar Este Caso',
      restartTutorialBtn: 'Reiniciar Tutorial',
      skipTutorialBtn: 'Pular Tutorial · Ir para Caso 01',
      howToPlayBtn: 'Como Jogar',
      settingsBtn: 'Configurações',
      hubBtn: 'Central de Casos',
      menuBtn: 'Sair para Menu Principal',
    },
    notifications: {
      drawerTitle: 'Central de Notificações',
      empty: 'Nenhuma notificação recente nesta sessão.',
      simulateEventBtn: 'Verificar novidade do mundo',
      markAllRead: 'Marcar todas como lidas',
      newEvidenceTitle: 'Indício Examinado',
      curiousDiscoveryTitle: 'Descoberta Curiosa',
      contradictionTitle: 'Contradição Detectada!',
      confirmationTitle: 'Confirmação Cruzada!',
      crossCheckNeutralTitle: 'Ligação Analisada',
      achievementUnlockedTitle: 'Conquista Desbloqueada',
      domainNotFound: 'Domínio não consta na base simulada deste caso.',
      identityNotFound: 'Nenhum registro encontrado para essa consulta neste caso.',
    },
    guide: {
      manualTagline: 'MANUAL DE VERIFICAÇÃO',
      title: 'Como Investigar na Bancada',
      subtitle: 'Um guia rápido para cruzar pistas reais sem cair em armadilhas ou alarmes falsos.',
      sections: [
        {
          title: '1. Examine mensagens, e-mails e páginas por dentro',
          body: 'Detalhes clicáveis dentro dos aplicativos acendem sutilmente ao passar o cursor ou ao ativar o realce nas opções. Clique neles para abrir cabeçalhos (SPF/DKIM), o recebedor real do Pix e rodapés.',
        },
        {
          title: '2. Use as Ferramentas Técnicas para ir além da aparência',
          body: 'Consulte a idade real dos domínios .example no Analisador de Domínio, cheque CNPJs e handles no Verificador de Identidade e cruze duas pistas no Comparador Cruzado para destravar bônus.',
        },
        {
          title: '3. Lembre-se: nem tudo é fraude',
          body: 'Em alguns casos, a compra é verdadeira ou faltam provas conclusivas. Um bom investigador sabe diferenciar fraude confirmada, comunicação legítima e situação inconclusiva.',
        },
        {
          title: '4. Aproveite a Área de Trabalho Livre',
          body: 'Fora dos casos, explore o navegador NavegaBR, assista aos canais do TelaFio com animações ilustradas e vozes simuladas, escreva notas e personalize seu papel de parede.',
        },
      ],
      shortcutsTitle: 'Atalhos de Teclado',
      backBtn: 'Voltar ao Menu',
      backToWorkbenchBtn: 'Voltar à Bancada',
    },
    credits: {
      title: 'Créditos & Ficha do Projeto',
      subtitle: 'Você Clicaria? foi idealizado e construído de forma independente por Pedro Gabriel.',
      gameNoteTitle: 'Propósito Educativo e Criativo',
      gameNoteBody:
        'Todo o universo de casos, empresas, domínios .example e personagens de apoio foi escrito para refletir dúvidas reais do cotidiano digital brasileiro com clareza, respeito ao jogador e acessibilidade.',
      backBtn: 'Voltar ao Menu',
    },
    phone: {
      deviceName: 'Celular',
      openPhoneBtn: 'Celular',
      closePhoneBtn: 'Guardar celular',
      shortcutHint: 'Atalho P',
      backBtn: 'Voltar',
      homeBtn: 'Início',
      networkLabel: 'MesaNet 4G',
      silentLabel: 'Silencioso',
      unreadLabel: 'não lidas',
      homeSubtitle: 'Dispositivo pessoal conectado à bancada',
      appLabels: {
        messages: 'Mensagens',
        social: 'ConectaBR',
        contacts: 'Contatos',
        notifications: 'Alertas',
        tasks: 'Tarefas',
        browser: 'Navegador',
        calls: 'Chamadas',
        gallery: 'Galeria',
        email: 'E-mail',
        settings: 'Ajustes',
        pulse: 'Pulso',
        relance: 'Relance',
      },
      messages: {
        title: 'Mensagens',
        searchPlaceholder: 'Buscar conversa...',
        empty: 'Nenhuma conversa encontrada.',
        openOnDesktop: 'Abrir no PC',
        openLinkMobile: 'Abrir no celular',
        unreadDot: 'Nova',
        allRead: 'Em dia',
        inspectClue: 'Examinar indício',
        clueRecorded: 'Indício registrado',
        replyPromptTitle: 'Responder para apurar',
        pendingDelivery: 'Não entregue (sem sinal)',
      },
      social: {
        title: 'ConectaBR Móvel',
        empty: 'Nenhum perfil social disponível.',
        inspectClue: 'Examinar detalhe',
        clueRecorded: 'Registrado',
        verifyHandle: 'Checar @perfil',
        openOnDesktop: 'Abrir no PC',
        visitLink: 'Abrir link',
        accountCreatedLabel: 'Conta criada',
        followersLabel: 'Seguidores',
      },
      contacts: {
        title: 'Contatos',
        searchPlaceholder: 'Filtrar contatos...',
        empty: 'Nenhum contato encontrado.',
        openChat: 'Enviar mensagem',
        openSocial: 'Ver perfil ConectaBR',
        inspectContact: 'Conferir número e cadastro',
        contactVerified: 'Cadastro conferido',
        verifyInTools: 'Checar na Identidade',
        phoneLabel: 'Telefone',
        handleLabel: 'Perfil / @',
        verificationLabel: 'Situação do número',
        noChatLinked: 'Sem conversa ativa neste modo',
        sourceChat: 'Conversa local',
        sourceCase: 'Contato de caso',
        sourceSocial: 'Rede ConectaBR',
      },
      notifications: {
        title: 'Central de Alertas',
        empty: 'Nenhum alerta pendente no aparelho.',
        emptyHint: 'Novidades de notícias, vídeos e mensagens aparecem aqui em tempo real.',
        markAllRead: 'Ler todos',
        dismiss: 'Dispensar',
        checkUpdates: 'Buscar novidade',
        openAction: 'Abrir',
        silentBanner: 'Modo silencioso do celular ativo',
        caseFeedBanner: 'Alertas e SMS recebidos no aparelho durante este chamado',
        inspectAlert: 'Examinar alerta',
        alertInspected: 'Examinado',
        verifyTool: 'Verificar dado',
        openChat: 'Abrir conversa',
        openSocial: 'Abrir perfil',
        openLinkMobile: 'Abrir link aqui',
        openLinkDesktop: 'Abrir no PC',
      },
      tasks: {
        title: 'Tarefas & Objetivos',
        filterAll: 'Todas',
        filterActive: 'Ativas',
        filterDone: 'Concluídas',
        emptyActive: 'Todas as tarefas atuais foram concluídas.',
        emptyDone: 'Nenhuma tarefa concluída ainda.',
        freeRoamLabel: 'Exploração Livre',
        caseLabel: 'Caso Ativo',
        openTarget: 'Ir agora',
        openHubCase: 'Ver na Central',
      },
      browser: {
        title: 'NavegaBR Móvel',
        urlPlaceholder: 'Endereço .example ou buscar...',
        bookmarksTitle: 'Acesso rápido',
        openOnDesktop: 'Abrir no PC',
        notFoundTitle: 'Página indisponível',
        notFoundBody: 'Este endereço não responde na rede local (.example).',
        goHome: 'Voltar ao AchaTudo',
        inspectClue: 'Examinar detalhe',
        clueRecorded: 'Registrado',
        analyzeDomain: 'Checar domínio',
        reviewsTitle: 'Avaliações na página',
        paymentTitle: 'Cobrança e beneficiário',
      },
      settings: {
        title: 'Ajustes do Celular',
        silentMode: 'Modo silencioso do aparelho',
        silentModeDesc: 'Silencia toques de alerta no telefone.',
        masterAudio: 'Áudio geral do jogo',
        masterAudioDesc: 'Sincronizado com as configurações da bancada.',
        wallpaperTitle: 'Tema de fundo da tela',
        wallpaperGraphite: 'Grafite',
        wallpaperMidnight: 'Noturno',
        wallpaperAmber: 'Âmbar',
        wallpaperSlate: 'Ardósia',
        languageLabel: 'Idioma do sistema',
        shortcutsTitle: 'Atalhos rápidos',
        openProfile: 'Identidade Local',
        openDesktopSettings: 'Ajustes Gerais',
        openCaseHub: 'Central de Casos',
      },
      calls: {
        title: 'Telefone & Chamadas',
        recentTab: 'Recentes',
        keypadTab: 'Teclado',
        callAction: 'Ligar',
        hangUp: 'Encerrar chamada',
        callingStatus: 'Chamando na rede local...',
        lineNoticeTitle: 'Nota da Linha Simulada',
        backspace: 'Apagar dígito',
      },
      gallery: {
        title: 'Galeria do Aparelho',
        openFilesOnPc: 'Abrir Arquivos no PC',
      },
      email: {
        title: 'CaixaPostal Móvel',
      },
    },
    notebook: {
      windowTitle: 'Caderno de Investigação',
      hudButton: 'Caderno',
      shortcutHint: 'Atalho N',
      tabBriefing: 'Briefing',
      tabObjectives: 'Objetivos',
      tabNotes: 'Anotações',
      situationLabel: 'Situação Recebida',
      contextLabel: 'Contexto da Bancada',
      goalLabel: 'Objetivo da Investigação',
      startingPointLabel: 'Ponto de Partida',
      callerLabel: 'Solicitante',
      openStartingApp: 'Abrir canal inicial',
      primarySectionTitle: 'Objetivos Principais',
      optionalSectionTitle: 'Verificações Opcionais',
      statusDone: 'Concluído',
      statusInProgress: 'Em andamento',
      statusPending: 'Pendente',
      progressSummary: 'concluídos',
      allPrimaryDoneHint: 'Objetivos centrais concluídos — você já pode consolidar seu parecer.',
      nonBlockingNote: 'Guia vivo: você pode emitir seu parecer a qualquer momento, mesmo com itens opcionais abertos.',
      openTargetBtn: 'Abrir canal',
      openToolsBtn: 'Abrir ferramenta',
      openPhoneBtn: 'Abrir celular',
      openDecisionBtn: 'Emitir parecer',
      notesTitle: 'Caderno de Campo do Caso',
      notesSubtitle: 'Suas anotações pessoais ficam salvas separadamente para este caso.',
      notesPlaceholder: 'Anote aqui contradições, datas, domínios verificados, CNPJs ou hipóteses antes de emitir o parecer...',
      notesSavedLocal: 'Salvo automaticamente neste caso',
      notesClearBtn: 'Limpar notas',
      notesInsertSummaryBtn: 'Inserir modelo de checagem',
      notesSummaryTemplate: '• Fonte principal:\n• Domínio / Identidade:\n• Contradição ou confirmação:\n• Parecer provável: ',
      notesCharCount: 'caracteres',
      objectiveCompletedToast: 'Objetivo concluído',
      hintDrawerLabel: 'Precisa de um empurrãozinho?',
      hintZeroPenaltyNote: 'Dicas sem penalidade · 3 níveis progressivos',
      hudHintBtn: 'Dica',
    },
    tutorial: {
      badgeLabel: 'TREINO INTERATIVO',
      stepCounterPrefix: 'Etapa',
      skipBtn: 'Pular tutorial',
      backBtn: 'Voltar etapa',
      nextBtn: 'Próximo passo',
      startCase01Btn: 'Iniciar Caso 01 Agora',
      retryHintLabel: 'Sem punição — ajuste sua leitura e tente de novo:',
      practiceSubmitTitle: 'Prática de Parecer Final',
      practiceSubmitSubtitle: 'Escolha o veredito que combina com as pistas verificadas. Se errar no treino, explicamos na hora para você tentar novamente.',
      practiceFeedbackWrongVerdict:
        'Olhe mais de perto: o domínio cafe-premio-relampago.example foi criado há só 2 dias e o site oficial da Padaria do Sol nega cupons por ZapVer.',
      practiceFeedbackWeakReason:
        'Quase lá! Em vez de confiar no visual ou bloquear tudo por impulso, escolha a explicação que combina domínio recente, cobrança externa e aviso oficial.',
      practiceFeedbackNeedVerify:
        'Boa leitura! Dica extra: nas investigações reais, anexe ao menos uma pista examinada clicando nela antes de fechar o parecer.',
      loopTitle: 'Os 5 passos de toda investigação',
      loopSteps: [
        { number: '1', verb: 'Observar', detail: 'Repare em remetente, pressa artificial e detalhes estranhos.' },
        { number: '2', verb: 'Investigar', detail: 'Abra os aplicativos certos e navegue além da primeira tela.' },
        { number: '3', verb: 'Inspecionar', detail: 'Clique em elementos destacados para ler metadados ocultos.' },
        { number: '4', verb: 'Verificar', detail: 'Confira domínio, CNPJ e fonte oficial nas Ferramentas.' },
        { number: '5', verb: 'Decidir', detail: 'Junte suas provas no parecer e dê sua recomendação.' },
      ],
      stages: {
        objective: {
          title: '1. Não adivinhe — investigue com método',
          body: 'Tia Lúcia recebeu um cupom de "1 ano de café grátis". Nem todo site bonito é seguro, e nem toda mensagem urgente é golpe: seu objetivo é checar os fatos.',
          cta: 'Começar prática',
        },
        interact: {
          title: '2. Como usar os aplicativos da mesa',
          body: 'Esta é a Mesa Digital: janelas funcionam como num computador real. Observe a janela do ZapVer Mensagens aberta ao lado.',
          cta: 'Focar no ZapVer',
        },
        message: {
          title: '3. Leia a mensagem recebida com atenção',
          body: 'Repare na promessa ("1 ano grátis"), na pressa ("só mais 12 cupons") e no endereço do link. Algo chama atenção?',
          cta: 'Ver o que clicar',
        },
        inspect: {
          title: '4. Clique no indício destacado',
          body: 'Elementos com lupa sutil podem ser examinados! Clique no balão destacado da mensagem de Tia Lúcia para abrir o Inspetor de Evidências.',
          cta: 'Abrir mensagem destacada',
        },
        verify: {
          title: '5. Confira fora da mensagem original',
          body: 'Nunca confie só no que a mensagem diz. Clique em "Analisar domínio na ferramenta" ou abra padariadosol.example/oficial no NavegaBR.',
          cta: 'Abrir Ferramenta de Domínio',
        },
        notebook: {
          title: '6. Acompanhe seu Caderno de Investigação',
          body: 'Seus avanços e pistas ficam organizados no Caderno de Investigação. Tudo em ordem? Agora vamos praticar a decisão final!',
          cta: 'Praticar Decisão',
        },
        decision: {
          title: '7. Emita seu parecer de treino (sem punição)',
          body: 'Clique em "Emitir Parecer" no topo e escolha sua conclusão sobre o cupom. Se escolher algo impreciso, explicamos na hora para você ajustar.',
          cta: 'Abrir Tela de Parecer',
        },
        feedback: {
          title: '8. Resultado imediato da sua análise',
          body: 'Acertou em cheio! Ao conferir o domínio recente e o aviso da padaria, você protegeu Tia Lúcia com base em evidências concretas.',
          cta: 'Ver resumo dos 5 passos',
        },
        complete: {
          title: '9. Bancada dominada — pronto para o Caso 01!',
          body: 'Tio Nelson acabou de mandar uma oferta suspeita de smartphone. Lembre-se sempre do ciclo abaixo e boa investigação!',
          cta: 'Iniciar Caso 01 Agora',
        },
      },
    },
  },
  en: {
    meta: {
      pageTitle: 'Would You Click? — Digital Investigation Desk',
      pageDescription:
        'Narrative digital investigation game set in everyday Brazilian online life. Inspect links, emails, profiles, and payments before clicking.',
    },
    common: {
      back: 'Back',
      close: 'Close',
      save: 'Save',
      cancel: 'Cancel',
      open: 'Open',
      search: 'Search',
      loading: 'Loading...',
      yes: 'Yes',
      no: 'No',
      on: 'On',
      off: 'Off',
      verified: 'Verified',
      optional: 'Optional',
      defaultLabel: 'Default',
      customLabel: 'Custom',
      languageLabel: 'Language',
      portugueseLabel: 'Português (BR)',
      englishLabel: 'English',
    },
    appNames: {
      messages: 'ZapVer Messages',
      email: 'CaixaPostal Mail',
      browser: 'NavegaBR Browser',
      social: 'ConectaBR',
      records: 'ConsultaLocal',
      videos: 'TelaFio Videos',
      files: 'Local Files',
      notes: 'Desk Notes',
      creator: 'About the Creator',
      pulse: 'Pulso Feed',
      relance: 'Relance Snaps',
    },
    appShortNames: {
      messages: 'ZapVer',
      email: 'CaixaPostal',
      browser: 'NavegaBR',
      social: 'ConectaBR',
      records: 'Records',
      videos: 'TelaFio',
      files: 'Files',
      notes: 'Notes',
      creator: 'Creator',
      pulse: 'Pulso',
      relance: 'Relance',
    },
    windowNames: {
      messages: 'ZapVer Messages',
      email: 'CaixaPostal Mail',
      browser: 'NavegaBR · AchaTudo',
      social: 'ConectaBR',
      records: 'ConsultaLocal',
      videos: 'TelaFio',
      files: 'Files',
      notes: 'Workbench Notes',
      creator: 'About the Creator · Pedro Gabriel',
      pulse: 'Pulso · Live Feed',
      relance: 'Relance · Stories & Snaps',
      dossier: 'Case Dossier',
      tools: 'Verification Tools',
      evidence: 'Pinned Evidence',
      notebook: 'Investigation Notebook',
      settings: 'Mesa OS Settings',
    },
    menu: {
      tagline: 'Digital Investigation · Night Workstation',
      heroHeadline: 'Check twice before you click.',
      heroBody:
        'Examine forwarded messages, emails, storefronts, and social profiles on your desk to separate real traps from honest mistakes.',
      continueAction: 'Continue',
      startInvestigationAction: 'Start Investigation',
      freeRoamAction: 'Free Roam',
      caseArchiveAction: 'Case Archive',
      settingsAction: 'Settings',
      creditsAction: 'Credits',
      exitAction: 'Exit',
      noSavedSessionHint: 'No saved session found on this device',
      standbyTitle: 'Session Closed Safely',
      standbyBody:
        'Your progress and settings are saved locally. Because the game is running in a browser, closing the window is handled by your browser tab.',
      standbyResumeBtn: 'Return to Menu',
      standbyCloseBlockedNote: 'You can safely close this browser tab whenever you wish.',
      playCampaign: 'Start Investigation',
      continueCase: 'Continue',
      playTutorialBtn: 'Interactive Tutorial',
      replayTutorialBtn: 'Replay Tutorial',
      freeDesktop: 'Free Roam',
      casesBtn: 'Case Archive',
      howToPlayBtn: 'Field Manual',
      settingsBtn: 'Settings',
      creditsBtn: 'Credits',
      profileBtn: 'Local Identity',
      statsCasesSolved: 'cases solved',
      statsAchievements: 'achievements',
      statsModeFree: 'Free Roam Active',
      statsModeGuided: 'Guided Campaign',
      creatorBadge: 'Created by Pedro Gabriel · EETIJA / Caicó-RN',
      languageHint: 'Switch game language',
      legalBtn: 'Legal & Privacy',
      classIndBadge: '10',
      classIndTooltip: 'Content Rating: Age 10 (Recommended Self-Rating). Simulated virtual fraud and mild tension.',
    },
    hub: {
      title: 'Case Hub',
      subtitle: 'Pick a request to examine on your investigation desk.',
      freeModeBanner: 'Free Mode enabled — all cases unlocked for immediate play.',
      completedCount: 'solved',
      caseNumberPrefix: 'Case',
      bonusBadge: 'Bonus Case',
      solvedBadge: 'Solved',
      pendingBadge: 'Open',
      gradeLabel: 'Grade',
      startCaseBtn: 'Investigate Case',
      replayCaseBtn: 'Re-investigate',
      viewReportBtn: 'View Report',
      achievementsTitle: 'Workbench Achievements',
      achievementsLocked: 'Locked',
      backToMenu: 'Main Menu',
      openFreeDesktop: 'Open Free Desktop',
      replayTutorialBtn: 'Replay Interactive Tutorial',
    },
    boot: {
      loadingSystem: 'Initializing Mesa Digital OS v2.4...',
      mountingDesktop: 'Mounting local desktop apps & files...',
      connectingLocalNet: 'Isolating offline (.example) sandbox network...',
      checkingProfile: 'Loading local profile:',
      welcomePrefix: 'Session ready for',
      readyLabel: 'Launching desktop',
      tutorialHeaderTag: 'INTERACTIVE PRACTICE',
    },
    intro: {
      skipBtn: 'Skip intro',
      continueBtn: 'Continue',
      step1Title: '10:40 PM · Night Desk',
      step1Body:
        'Soft rain taps the window as you review your monitor. Almost every week someone close forwards an "urgent alert" or unbelievable deal.',
      step2Title: 'Calm verification beats paranoia',
      step2Body:
        'Not every odd link is a scam, and not every polished storefront is safe. Your job is to cross-check domains, email headers, records, and real context.',
      step3Title: 'First request coming in...',
      step3Body:
        'Uncle Nelson just sent an anxious message about a smartphone at 81% off. Time to open the desk.',
      tutorialStep3Title: 'Quick warm-up before live cases',
      tutorialStep3Body:
        'Before Uncle Nelson’s smartphone offer in Case 01, neighbor Aunt Lúcia sent a practice coupon. Try the core desk actions safely in under 2 minutes.',
    },
    desktop: {
      campaignWorkstation: 'Investigation Desk',
      personalDesktopBadge: 'Free Desktop',
      personalizeBtn: 'Personalize',
      caseHubBtn: 'Cases',
      notificationsBtn: 'Notifications',
      profileBtn: 'Profile',
      settingsBtn: 'Settings',
      menuBtn: 'Menu',
      openCaseApps: 'Case Apps',
      openWindows: 'Windows',
      minimize: 'Minimize',
      maximize: 'Maximize',
      restore: 'Restore',
      closeWindow: 'Close window',
      launcherTitle: 'System Applications',
      submitVerdictBtn: 'Submit Verdict',
      freeDesktopStatus: 'Free roam · Living world events active',
      activeSessionLabel: 'Local session active',
      doubleClickHint: 'Click any desktop icon to open its window',
      noOpenWindows: 'No open windows on your desktop.',
      openLauncherHint: 'Use the desktop icons or taskbar below to open any application.',
      resetLayoutBtn: 'Reset window layout',
      snapLeft: 'Snap left',
      snapRight: 'Snap right',
      newNoteAction: 'Quick desk note',
      refreshDesktop: 'Refresh desktop',
      closeMenu: 'Close menu',
      clockPopoverTitle: 'Workbench clock',
      clockNightNote: 'Late-night session · Local desk',
      workstationLabel: 'Local desk',
      freeRoamWelcomeTitle: 'Your free desk between cases',
      freeRoamWelcomeBody:
        'Browse TelaFio, NavegaBR, Notes, or Personalize at your own pace, press P for your smartphone, and hit Cases in the top bar whenever you want to investigate.',
    },
    personalize: {
      title: 'Personalize Desktop',
      subtitle: 'Pick your wallpaper, tune text contrast, and choose your taskbar layout.',
      tabWallpaper: 'Wallpaper',
      tabLayout: 'Icons, Dock & Theme',
      wallpaperGalleryTitle: 'Workstation Gallery',
      uploadCustomBtn: 'Upload custom image',
      removeCustomBtn: 'Remove custom image',
      uploadHint: 'Supports PNG, JPEG, or WebP up to 5 MB (stored locally in your browser).',
      uploadErrorInvalid: 'Invalid file or larger than 5 MB. Use PNG, JPEG, or WebP.',
      fitModeLabel: 'Image fit mode',
      fitCover: 'Fill screen',
      fitContain: 'Fit whole image',
      fitCenter: 'Center',
      overlayDimLabel: 'Readability scrim darkness',
      iconSizeLabel: 'Desktop icon size',
      iconCompact: 'Compact',
      iconMedium: 'Medium',
      iconLarge: 'Large',
      dockStyleLabel: 'Taskbar style',
      dockBar: 'Bottom full bar',
      dockFloating: 'Floating dock',
      osThemeLabel: 'Window & panel tone',
      themeDark: 'Deep Night',
      themeSoft: 'Soft Slate',
      accentThemeLabel: 'System accent color',
      accentTungsten: 'Neutral Graphite',
      accentRain: 'Cool Slate',
      accentPhosphor: 'Muted Sage',
      accentArchival: 'Brushed Silver',
      previewTitle: 'Live desk preview',
      applyDone: 'Appearance updated',
      customUploadedLabel: 'Uploaded by you',
    },
    settings: {
      title: 'System Settings',
      subtitle: 'Audio mixer, display calibration, accessibility, subtitles, gameplay, and controls.',
      categories: {
        audio: 'Audio',
        display: 'Display',
        accessibility: 'Accessibility',
        subtitlesAndLanguage: 'Subtitles & Language',
        gameplay: 'Gameplay',
        controls: 'Controls',
        legal: 'Legal & Privacy',
      },
      languageSection: 'Interface & Story Language',
      languageDesc: 'Updates all menus, cases, news pages, videos, and tools immediately.',
      profileAndDesktopSection: 'Identity & Desktop',
      audioSection: 'Audio Mixer',
      masterAudio: 'Master game audio',
      masterAudioDesc: 'Enable or mute all synthesized UI effects, ambience, and speech.',
      masterVolumeLabel: 'Master volume',
      sfxVolume: 'Sound effects (SFX)',
      ambienceToggle: 'Rain window & quiet room hum',
      ambienceVolume: 'Ambience volume',
      videoAudioToggle: 'TelaFio video audio',
      dialogueAudioToggle: 'Simulated character chatter',
      dialogueAudioDesc: 'Original melodic vocal syllables synced with video subtitles.',
      musicAudioToggle: 'Scene music cues',
      musicVolumeLabel: 'Music & cue volume',
      fullscreenToggle: 'Fullscreen mode',
      fullscreenDesc: 'Toggle browser fullscreen when supported by your display.',
      fullscreenUnsupported: 'Fullscreen is unavailable inside this embedded frame.',
      uiScaleLabel: 'Interface scale',
      uiScaleDesc: 'Scales menus, dialogs, and desk controls proportionally.',
      brightnessLabel: 'Brightness / scene gamma',
      brightnessDesc: 'Calibrates overall desk and interface luminance.',
      visualSection: 'Visual Comfort & Reading',
      reducedMotion: 'Reduced motion',
      reducedMotionDesc: 'Disables camera parallax and broad transitions.',
      highContrast: 'High-contrast mode',
      highContrastDesc: 'Strengthens borders, outlines, and inspectable links.',
      textScaleLabel: 'Text scale',
      textScaleDesc: 'Enlarges reading copy, notes, and case dialogues.',
      readabilityModeLabel: 'Readability improvements',
      readabilityModeDesc: 'Increases line height and typographic clarity.',
      highlightClues: 'Highlight inspectable clues',
      highlightCluesDesc: 'Adds a subtle surface highlight behind clickable investigation items.',
      subtitlesEnabledLabel: 'Subtitles',
      subtitlesEnabledDesc: 'Displays captions during the cinematic opening and TelaFio playback.',
      subtitleSizeLabel: 'Subtitle size',
      subtitleSizeSmall: 'Small',
      subtitleSizeMedium: 'Medium',
      subtitleSizeLarge: 'Large',
      subtitleHighContrastLabel: 'High-contrast subtitles',
      subtitleHighContrastDesc: 'Places a solid dark backing behind all captions.',
      hintsEnabledLabel: 'Investigation hints',
      hintsEnabledDesc: 'Allows opening progressive zero-penalty hints in the Notebook.',
      confirmDecisionsLabel: 'Confirm important decisions',
      confirmDecisionsDesc: 'Prompts for a quick review before submitting your final verdict.',
      controlsDesc: 'Keyboard shortcuts and direct workstation interactions.',
      controlsGroups: {
        global: 'Menu & System',
        workbench: 'Investigation Desk',
        navigation: 'Phone & Apps',
      },
      freeMode: 'Unlock all cases (Free Mode)',
      freeModeDesc: 'Unlocks all 12 cases in the Archive immediately.',
      notificationsSection: 'Living World Notifications',
      notifEnabled: 'Enable live world events',
      notifQuietMode: 'Quiet mode (no pop-up toasts)',
      notifSound: 'Subtle notification chime',
      notifFrequency: 'Event pacing',
      freqMinimal: 'Minimal',
      freqNormal: 'Normal',
      freqFrequent: 'Frequent',
      openPersonalizeBtn: 'Personalize Wallpaper & Desktop',
      replayTutorialBtn: 'Replay Interactive Tutorial',
      replayTutorialDesc: 'Reopens the guided practice scenario before Case 01 to review core controls.',
      resetSection: 'Local Save Data',
      resetBtn: 'Reset campaign progress',
      resetConfirmTitle: 'Delete saved reports & progress?',
      resetConfirmText: 'This clears your locally saved case verdicts and achievements.',
      resetConfirmBtn: 'Confirm reset',
      legal: {
        categoryLabel: 'Legal Compliance & Privacy',
        title: 'Transparency, Privacy & Legal Framework',
        subtitle: 'Brazilian LGPD (Law nº 13.709/2018), Marco Civil da Internet (Law nº 12.965/2014), Game Legal Framework (Law nº 14.852/2024), and ClassInd (Ordinance MJSP nº 502/2021).',
        classIndHeading: 'Content Rating (Recommended Self-Rating)',
        classIndAge: 'Age 10',
        classIndBadgeText: 'NOT RECOMMENDED FOR MINORS UNDER 10 YEARS OLD',
        classIndDescriptors: 'Simulated Cybercrimes (Virtual Scams) · Mild Tension',
        classIndLegalNotice: 'Self-classification grounded in Ordinance MJSP nº 502/2021 and the Brazilian Ministry of Justice Practical Rating Guide. Educational scenarios designed for digital hygiene and scam awareness, free from physical violence, nudity, or drugs.',
        privacyHeading: 'Privacy by Design (LGPD Compliance)',
        privacySubtitle: 'Your personal data and investigation notes never leave your computer.',
        privacyLocalFirst: 'All campaign progress, case notes, custom avatar, and display settings are stored purely in your local browser cache (localStorage and IndexedDB).',
        privacyNoTelemetry: 'We do not run Google Analytics, Meta Pixel, tracking beacons, or behavioral profiling tools.',
        privacyNoServer: 'We operate no remote database servers and collect no emails, phone numbers, passwords, or personal identity records.',
        privacyFontsLocal: 'All typography, illustrations, and audio cues are bundled locally within the compiled package, guaranteeing zero unintentional telemetry leak to external CDNs.',
        rightsHeading: 'Data Subject Rights & Portability (Art. 18 LGPD)',
        rightsSubtitle: 'You retain full control to export or erase your stored data at any time.',
        rightsEraseBtn: 'Reset All & Delete Local Data',
        rightsExportBtn: 'Export Save (.JSON)',
        rightsImportBtn: 'Import Save (.JSON)',
        rightsImportSuccess: 'Save restored successfully! Your session has been updated.',
        rightsImportError: 'Import failed: invalid or corrupt JSON save file.',
        termsHeading: 'Terms of Use & Game Framework (Law nº 14.852/2024)',
        termsSubtitle: 'Free educational interactive simulation with zero predatory mechanics.',
        termsFreeAccess: '100% free access. All 12 campaign cases, tutorials, and forensic tools are fully playable without subscription, registration, or paywalls.',
        termsNoLootboxes: 'In strict adherence to Law nº 14.852/2024, there are no in-app purchases, loot boxes, chance-based mechanics, or microtransactions.',
        termsPixNotice: 'Voluntary Pix Donations: Any optional Pix contribution constitutes a non-commercial, spontaneous personal gift to encourage independent game development. It does not sell goods/services or grant in-game competitive perks.',
        disclaimerHeading: 'Legal Disclaimer & Fictional Universe (Laws nº 9.609/98 & 9.610/98)',
        disclaimerSubtitle: 'Artistic educational simulation set in a fictional metropolis.',
        disclaimerNotLegalAdvice: 'In-game forensic reports, evidentiary trees, and detective tips are gameplay mechanics and do not constitute formal criminalistics expert testimony or legal consultation.',
        disclaimerVeridia: 'Verídia (Cascádia) Setting: All narratives occur within the fictional city of Verídia. All names, businesses, agencies, and characters are works of fiction.',
        disclaimerReservedDomains: 'Safe Reserved Domains (.example): All simulated web links use the international reserved .example TLD (RFC 2606 / RFC 6761), making redirection to live public websites technically impossible.',
        disclaimerParody: 'Parody Fair Use: In-game simulated applications (ZapVer, Telefil, Pulso, FeiraJá) are creative pastiches protected under Brazilian Copyright Law (Art. 47, Law nº 9.610/1998). No commercial affiliation or endorsement with real corporations exists.',
        docsSectionTitle: 'Official Technical & Compliance Documents in Repository',
        docsAvailableNote: 'Complete legal documentation available in /docs: Compliance Audit Report (legal-compliance-audit.md), Privacy Policy (privacy-policy.md), Terms of Use (terms-of-use.md), Legal Disclaimer (legal-disclaimer.md), Fictional Notice (fictional-universe-notice.md), and Checklist (compliance-review-checklist.md).',
      },
    },
    profile: {
      titleEdit: 'Local Player Identity',
      titleOnboarding: 'Set Up Your Digital Desk Profile',
      subtitle: 'Customize how your name, @handle, and portrait appear across chats, emails, and TelaFio comments.',
      displayNameLabel: 'Display name',
      handleLabel: 'Handle (@username)',
      bioLabel: 'Short bio',
      avatarLabel: 'Profile picture or illustrated portrait',
      uploadAvatarBtn: 'Upload image',
      removeAvatarBtn: 'Use illustrated portrait',
      useDefaultBtn: 'Use default identity (Alex Menezes)',
      saveContinueBtn: 'Save & Enter',
      saveChangesBtn: 'Save Changes',
      validationName: 'Please enter a name with at least 2 characters.',
    },
    browser: {
      backTooltip: 'Back',
      forwardTooltip: 'Forward',
      reloadTooltip: 'Reload',
      newTabTooltip: 'New tab',
      historyTooltip: 'Tab history',
      historyTitle: 'Recently visited in this tab',
      historyEmpty: 'No previous pages in this tab.',
      bookmarksLabel: 'Bookmarks',
      urlPlaceholder: 'Enter a .example URL or search on AchaTudo...',
      goBtn: 'Go',
      secureLabel: 'HTTPS Encrypted',
      warningLabel: 'Check domain carefully',
      achatudoSubtitle: 'Simulated local web index for news, shops, forums, and portals (.example)',
      achatudoSearchPlaceholder: 'Search websites, companies, keywords, or URLs...',
      achatudoSearchBtn: 'Search',
      achatudoQuickTopics: 'Quick topics',
      achatudoAllFilter: 'All',
      achatudoNewsFilter: 'News',
      achatudoForumFilter: 'Community',
      achatudoShopFilter: 'Stores',
      achatudoCreatorsFilter: 'Creators',
      sponsoredLabel: 'Sponsored',
      notFoundTitle: 'Address not reachable in offline sandbox',
      notFoundBody: 'NavegaBR runs inside an isolated .example environment. Check spelling or browse via AchaTudo Search.',
      notFoundBackHome: 'Return to AchaTudo',
      verifiedShopTag: 'Verified Business',
      urgentPromoTag: 'Flash Sale',
      legalFooterTitle: 'Legal Footer',
      inspectElementHint: 'Click underlined details to inspect clues.',
      inspectPrice: 'Inspect pricing claim',
      inspectPayment: 'Inspect payment beneficiary',
      inspectReviews: 'Inspect review pattern',
      inspectFooter: 'Inspect company ID & footer',
      paymentBoxTitle: 'Checkout Payment Details',
      beneficiaryLabel: 'Recipient shown',
      reviewsTitle: 'Customer Reviews',
      openSiteAction: 'Visit',
    },
    videos: {
      platformName: 'TelaFio',
      searchPlaceholder: 'Search videos, channels, or tags...',
      allCategories: 'All',
      tabPlayer: 'Player',
      tabExplore: 'Explore',
      tabSaved: 'Saved',
      tabHistory: 'History',
      expandPlayer: 'Expand player',
      compactPlayer: 'Standard view',
      timelineLabel: 'Video timeline',
      viewGrid: 'Browse grid',
      categories: {
        tech: 'Technology',
        security: 'Digital Safety',
        daily: 'Daily Life',
        maker: 'Maker & Robotics',
        music: 'Music & Focus',
        gamingComedy: 'Gaming & Comedy',
      },
      play: 'Play',
      pause: 'Pause',
      replay: 'Replay',
      muteVideo: 'Mute video',
      unmuteVideo: 'Unmute video',
      dialogueAudioOn: 'Voices on',
      dialogueAudioOff: 'Voices muted',
      subtitlesOn: 'Subtitles',
      subtitlesOff: 'Subtitles off',
      like: 'Like',
      liked: 'Liked',
      save: 'Save',
      saved: 'Saved',
      subscribe: 'Subscribe',
      subscribed: 'Subscribed',
      subscribersSuffix: 'subscribers',
      viewsSuffix: 'views',
      commentsTitle: 'Community comments',
      commentPlaceholder: 'Write a public comment on this video...',
      commentSubmit: 'Post comment',
      noResults: 'No videos match this filter.',
      upNextTitle: 'Explore more channels',
      watchedBadge: 'Watched',
      scenePrefix: 'Scene',
      chatterBadge: 'Simulated voice',
    },
    apps: {
      messages: {
        searchPlaceholder: 'Filter chats...',
        threadsTitle: 'Conversations',
        forwardedTag: 'Forwarded',
        openLink: 'Open in browser',
        inspectEvidence: 'Inspect clue',
        noThreads: 'No conversations found.',
        playerBadge: 'You',
      },
      email: {
        inboxTitle: 'Inbox',
        fromLabel: 'From:',
        toLabel: 'To:',
        replyToLabel: 'Reply-To:',
        returnPathLabel: 'Return-Path:',
        headersToggle: 'Technical Headers',
        attachmentsLabel: 'Attachments',
        inspectHeaderBtn: 'Inspect full header',
        noEmails: 'No messages in this inbox.',
      },
      social: {
        followersLabel: 'followers',
        followingLabel: 'following',
        joinedLabel: 'Joined:',
        websiteLabel: 'Website:',
        postsTitle: 'Posts',
        commentsTitle: 'Replies',
        inspectProfile: 'Inspect account history',
        inspectPost: 'Inspect engagement',
      },
      records: {
        title: 'Local Records & Receipts',
        subtitle: 'Purchase history, bank statements, and official policies for cross-checking.',
        filterAll: 'All',
        filterOrders: 'Orders',
        filterStatements: 'Statements',
        filterPolicies: 'Policies',
        referenceLabel: 'Reference',
        inspectRecord: 'Record as clue',
        empty: 'No linked personal records or statements.',
        freeRoamLead: 'Personal records and local workstation references.',
        caseLead: 'Compare these local official records against received messages, invoices, and emails.',
        headerTag: 'Personal Ledger & Policies',
      },
      files: {
        title: 'Local File Explorer',
        foldersLabel: 'Local folders',
        allFolders: 'All',
        openExternalLink: 'Open in NavegaBR',
        previewTitle: 'File preview',
        noFileSelected: 'Select a file on the left to read its contents.',
        readBadge: 'Read',
        newBadge: 'New',
        folderDocs: 'Documents',
        folderDownloads: 'Downloads',
        folderSystem: 'System Files',
        folderSavedCases: 'Saved Cases',
        reportsTitle: 'Completed Case Reports Archive',
        reportsSubtitle: 'Finalized reports from your investigation campaign.',
        reportsEmpty: 'No saved investigation reports yet.',
        startCase1Btn: 'Start Case 01',
        openReportBtn: 'Open Report',
        gradePrefix: 'Grade',
        verdictRight: 'Accurate ruling',
        verdictWrong: 'Divergent',
      },
      notes: {
        title: 'Workbench Notes',
        newNoteBtn: 'New Note',
        deleteNoteBtn: 'Delete',
        titlePlaceholder: 'Note title...',
        bodyPlaceholder: 'Jot down case observations, suspicious domains, or reminders...',
        emptyState: 'Create a note or pick one from the list.',
        untitled: 'Untitled',
        headerCount: 'Notes',
      },
      creator: {
        headerTitle: 'Pedro Gabriel',
        headerSubtitle: 'Indie Developer · Caicó, RN — Brazil',
        roleLabel: 'Creator & Developer',
        tabAbout: 'About & Projects',
        tabPix: 'Support via Pix',
        bioTitle: 'About the Creator',
        educationTitle: 'Education & Experience',
        recognitionTitle: 'Highlights',
        projectsTitle: 'Public GitHub Repositories',
        linksTitle: 'Official Contacts & Links',
        externalLinksBadge: 'External links',
        pixTitle: 'Support via Pix (Offline)',
        pixSubtitle: 'If "Would You Click?" taught or entertained you, you can support the developer directly by copying his official Pix key.',
        pixKeyLabel: 'Official Random Pix Key',
        pixCopiaLabel: 'Pix Copy & Paste Payload',
        copyBtn: 'Copy',
        copiedMsg: 'Copied!',
        beneficiaryLabel: 'Beneficiary:',
        qrHelperText: 'Offline simulation: copy the payload above to paste inside your banking app.',
        externalConfirmTitle: 'Open external link?',
        externalConfirmBody: 'You are about to open a real external webpage outside the simulated game world:',
        externalOpenBtn: 'Open link',
        enlargeQr: 'Enlarge QR Code',
        closeQr: 'Close enlarged QR',
        qrGenerating: 'Generating QR Code...',
        crcVerified: 'BR Code verified locally',
        crcFailed: 'Warning: verification failed',
        pixOfflineNote: 'QR Code generated 100% offline from the official Pix payload.',
        pixVoluntaryHeader: 'Voluntary Project Support',
        pixFreeHeadline: 'Would You Click? is free and ad-free',
        pixBody1: 'If you enjoyed the experience and want to voluntarily support the studies and indie projects of',
        pixBody2: 'use your banking app to scan the QR code or copy one of the keys below.',
        pixDisclaimer: 'This game never processes payments or requests banking details internally. Any transfer happens outside the game in your own banking app.',
        pixUuidLabel: 'Random Pix Key (UUID)',
        pixStandardLabel: 'BCB Standard',
        pixCopyKeyBtn: 'Copy Random Key',
        pixCopiedKeyBtn: 'Random Key Copied!',
        pixPayloadTitle: 'Pix Copy & Paste (Full EMV)',
        pixCopyPayloadBtn: 'Copy Pix Payload',
        pixCopiedPayloadBtn: 'Pix Payload Copied!',
        qrScanHint: 'Point your banking app camera at this QR code.',
      },
    },
    workbench: {
      dossierTitle: 'Case Dossier',
      dossierContextTitle: 'Case Context',
      callerRequestPrefix: 'Request from',
      involvedPeopleTitle: 'People Involved',
      restartCaseBtn: 'Restart this case',
      confirmRestartBtn: 'Confirm restart',
      toolsTitle: 'Verification Tools',
      evidenceTitle: 'Pinned Evidence Board',
      evidenceEmptyTitle: 'No clues examined yet',
      evidenceEmptyBody: 'Click interactive details inside messages, emails, browser pages, and records to inspect and pin relevant clues.',
      openDetailsBtn: 'Open details',
      examinedTag: 'Examined',
      pinnedTag: 'Pinned for verdict',
      briefingLabel: 'Case Briefing',
      callerQuoteLabel: 'Incoming Request',
      protagonistNoteLabel: 'Desk Note',
      progressLabel: 'Verification Progress',
      evidencesFound: 'examined',
      evidencesPinned: 'pinned for report',
      readyToDecide: 'Ready to submit verdict',
      domainTab: 'Domain',
      identityTab: 'Identity',
      crossTab: 'Compare',
      domainToolTitle: 'Domain Analyzer (WHOIS / SSL)',
      domainPlaceholder: 'e.g. aura-outlet-relampago.example',
      domainRunBtn: 'Check Domain',
      domainResultsTitle: 'Completed lookups',
      domainEmpty: 'Enter a .example domain seen in the apps or inspect a link to look up its details.',
      domainSuggestionsLabel: 'Discovered addresses:',
      showCaseHintsBtn: 'Show case address hints',
      hideCaseHintsBtn: 'Hide hints',
      noDomainRecordsHint: 'This case does not involve external domain records.',
      identityToolTitle: 'Identity Verifier (CNPJ / Header / @)',
      identityPlaceholder: 'e.g. 48.291.004/0001-19 or @clara.mendes.vc',
      identityRunBtn: 'Verify Identity',
      identityEmpty: 'Inspect tax IDs, email headers, phone numbers, or @handles seen in the case.',
      identitySuggestionsLabel: 'Discovered records:',
      noIdentityRecordsHint: 'Type a tax ID, @handle, phone number, or email seen in the apps.',
      statusAttention: 'Attention',
      statusEstablished: 'Established',
      statusVerified: 'Consistent',
      statusMismatch: 'Mismatch',
      statusUnregistered: 'Unverified',
      whoisCreated: 'Created',
      whoisRegistrar: 'Registrar',
      whoisRegistrant: 'Registrant',
      whoisSsl: 'SSL/TLS',
      crossToolTitle: 'Cross-Check Comparator',
      crossSelectA: 'Clue A',
      crossSelectB: 'Clue B',
      crossCompareBtn: 'Cross-Check Clues',
      crossEmpty: 'Select two examined clues to uncover contradictions or confirmations.',
      crossNeedTwo: 'Examine at least 2 clues in the case apps to unlock cross-checking.',
      crossPickSameError: 'Select two different clues to compare.',
      crossNoMatch: 'These two clues do not form a direct contradiction or confirmation.',
      crossAlreadyFound: 'Connection already recorded',
      crossDiscoveredTitle: 'Discovered Connections',
      crossSelectFirst: 'Choose first clue...',
      crossSelectSecond: 'Choose second clue...',
      pinEvidence: 'Pin to report',
      unpinEvidence: 'Unpin from report',
      inspectBtn: 'Inspect',
      sendToDomainTool: 'Analyze domain in tool',
      sendToIdentityTool: 'Verify identity in tool',
      categoryLabels: {
        domain: 'Domain',
        identity: 'Identity',
        financial: 'Financial',
        context: 'Context',
        behavior: 'Behavior',
        metadata: 'Metadata',
      },
      relevanceLabels: {
        critical: 'Critical',
        supporting: 'Supporting',
        noise: 'Visual Noise',
        easter_egg: 'Hidden Detail',
      },
      evidenceStatusLabels: {
        unexamined: 'Unexamined',
        inspected: 'Inspected',
        needs_verification: 'Can be checked in Tools',
        verified_consistent: 'Verified · Consistent',
        verified_risk: 'Verified · Warning signal',
        corroborated: 'Corroborated link',
        contradicted: 'Contradicted link',
      },
      sourceCoverageTitle: 'Case Channels',
      sourceVisited: 'Opened',
      sourceUnopened: 'Not opened',
      hypothesisTitle: 'Working Hypothesis',
      hypothesisSubtitle: 'Track your current reading as you compare sources and test assumptions.',
      hypothesisNotePlaceholder: 'Brief investigation note (optional)...',
      hypothesisOptions: {
        fraud: 'Likely fraud',
        legitimate: 'Legitimate',
        misunderstanding: 'Misunderstanding / noise',
        insufficient: 'Insufficient proof',
      },
      hintTitle: 'Gentle Hints (No Penalty)',
      hintShowBtn: 'Show first hint (1/3)',
      hintNextBtn: 'Next hint',
      hintMaxReached: 'All 3 hints for this case are open.',
      verificationFindingLabel: 'Technical Verification Result',
      linkedCrossChecksLabel: 'Cross-Checks Connected to This Clue',
      filterAll: 'All',
      filterPinned: 'Pinned',
      filterNeedsCheck: 'Checked / flagged',
      toolGuidanceDomain: 'Inspect links, footers, and emails inside the apps to spot which .example domains to check here.',
      toolGuidanceIdentity: 'Type or send a tax ID, @handle, phone number, or email sender observed in the case.',
      prefillReadyHint: 'Target loaded above. Review and run the lookup to verify the record.',
      crossHelperTip: 'Tip: pair a clue from one channel (e.g. Messages) with a clue from a site, email, or document to spot contradictions or confirmations.',
      pendingCheckBadge: 'pending',
      crossRelationTypes: {
        contradiction: 'Contradiction',
        confirmation: 'Confirmation',
        neutral: 'Context',
      },
      hintsDisabledNote: 'Investigation hints are disabled in Settings.',
    },
    decision: {
      title: 'Submit Investigation Verdict',
      subtitle: 'Choose your final ruling, attach supporting evidence, and select the most accurate synthesis.',
      stepVerdict: '1. Final Ruling',
      stepEvidence: '2. Supporting Evidence',
      stepReasoning: '3. Investigation Synthesis',
      pinnedHint: 'Evidence pinned during your investigation is pre-selected below.',
      continueBtn: 'Keep Investigating',
      noEvidenceWarning:
        'You have not examined any clues inside the apps yet. You can still submit your ruling, though your report will have no attached proof.',
      zeroSelectedWarning:
        'No evidence is attached to your ruling. Select at least one inspected clue to back your conclusion.',
      unverifiedAttachedWarning:
        'One or more attached clues still have an unverified external target in Verification Tools.',
      hypothesisReminder: 'Your working hypothesis:',
      verifiedChecksLabel: 'Technical checks',
      crossChecksFoundLabel: 'Cross-checks found',
      submitBtn: 'Submit Final Verdict',
      confirmSubmitTitle: 'Confirm final verdict submission?',
      confirmSubmitBody: 'Review your ruling and attached proof. Confirming will finalize this case report.',
      confirmSubmitAction: 'Confirm & Submit',
      needSelection: 'Select both a ruling and a synthesis before submitting.',
    },
    report: {
      title: 'Case Report',
      correctVerdict: 'Accurate Verdict',
      incorrectVerdict: 'Incorrect Verdict',
      scoreBreakdown: 'Score Breakdown',
      verdictPts: 'Verdict',
      discoveryPts: 'Clues examined',
      registrationPts: 'Report evidence',
      toolsPts: 'Tools usage',
      synthesisPts: 'Chosen synthesis',
      bonusPts: 'Cross-check bonus',
      totalPts: 'Total Score',
      keyTakeawaysTitle: 'Key Takeaways',
      discoveredCrossChecksTitle: 'Cross-Checks Uncovered',
      processAuditTitle: 'Investigative Process Audit',
      sourcesVerifiedStat: 'Sources verified',
      relevantCluesStat: 'Core clues uncovered',
      distractorsAttachedStat: 'Noise attached as proof',
      crossChecksStat: 'Cross-checks completed',
      distractorWarningNote: 'Note: one or more attached clues were surface details (like a badge or clean layout) that don’t prove the case on their own.',
      luckyGuessBanner: 'You called the right outcome, though almost without checking the clues — try running a quick lookup next time!',
      qualityLabels: {
        rigorous: 'Rigorous Investigation',
        solid: 'Solid Investigation',
        partial: 'Partial Analysis',
        lucky_guess: 'Right Call, Skipped Checks',
        premature: 'Concluded Too Early',
      },
      qualityDescriptions: {
        rigorous: 'You gathered core clues, verified independent records, and backed your ruling without relying on visual noise.',
        solid: 'You inspected key sources and verified relevant details, with room for a few extra cross-checks.',
        partial: 'Important clues or independent verification steps were skipped before issuing the ruling.',
        lucky_guess: 'Your call matched the outcome, though few clues were checked and no technical record confirmed it.',
        premature: 'The verdict went out before gathering enough clues or comparing sources.',
      },
      nextCaseBtn: 'Next Case',
      replayBtn: 'Replay Case',
      backToHubBtn: 'Back to Case Hub',
      backToDesktopBtn: 'Open Free Desktop',
    },
    pause: {
      title: 'Session Paused',
      resumeBtn: 'Resume Investigation',
      restartBtn: 'Restart This Case',
      restartTutorialBtn: 'Restart Tutorial',
      skipTutorialBtn: 'Skip Tutorial · Go to Case 01',
      howToPlayBtn: 'How to Play',
      settingsBtn: 'Settings',
      hubBtn: 'Case Hub',
      menuBtn: 'Exit to Main Menu',
    },
    notifications: {
      drawerTitle: 'Notification Center',
      empty: 'No recent notifications in this session.',
      simulateEventBtn: 'Check world updates',
      markAllRead: 'Mark all as read',
      newEvidenceTitle: 'Clue Examined',
      curiousDiscoveryTitle: 'Curious Discovery',
      contradictionTitle: 'Contradiction Uncovered!',
      confirmationTitle: 'Cross-Confirmation!',
      crossCheckNeutralTitle: 'Connection Analyzed',
      achievementUnlockedTitle: 'Achievement Unlocked',
      domainNotFound: 'Domain not found in this case’s simulated registry.',
      identityNotFound: 'No matching identity record found for this query.',
    },
    guide: {
      manualTagline: 'INVESTIGATION MANUAL',
      title: 'How to Investigate',
      subtitle: 'A quick field manual for reading digital clues without falling for traps or false alarms.',
      sections: [
        {
          title: '1. Inspect messages, emails, and pages up close',
          body: 'Clickable details inside apps highlight subtly on hover or with clue highlights enabled. Click them to expand email technical headers (SPF/DKIM), check actual Pix recipients, and read footers.',
        },
        {
          title: '2. Look past clean layouts with Verification Tools',
          body: 'Check real domain registration age in the Domain Analyzer, verify tax IDs and handles in Identity Verifier, and pair clues in the Cross-Check Comparator for bonus insights.',
        },
        {
          title: '3. Remember: not everything is a scam',
          body: 'Sometimes a purchase is completely real, or the data is genuinely inconclusive. Great investigators distinguish fraud, legitimate requests, and insufficient proof.',
        },
        {
          title: '4. Enjoy the Free Desktop',
          body: 'Between cases, browse NavegaBR, watch TelaFio channels with illustrated animations and simulated character voices, keep desk notes, and customize your wallpaper.',
        },
      ],
      shortcutsTitle: 'Keyboard Shortcuts',
      backBtn: 'Back to Menu',
      backToWorkbenchBtn: 'Back to Workbench',
    },
    credits: {
      title: 'Credits & Project Info',
      subtitle: 'Would You Click? (Você Clicaria?) was independently designed and built by Pedro Gabriel.',
      gameNoteTitle: 'Educational & Creative Purpose',
      gameNoteBody:
        'All cases, companies, .example domains, and supporting cast were crafted to mirror everyday digital dilemmas in Brazil with clarity, zero panic, and accessible design.',
      backBtn: 'Back to Menu',
    },
    phone: {
      deviceName: 'Phone',
      openPhoneBtn: 'Phone',
      closePhoneBtn: 'Put away phone',
      shortcutHint: 'Shortcut P',
      backBtn: 'Back',
      homeBtn: 'Home',
      networkLabel: 'MesaNet 4G',
      silentLabel: 'Silent',
      unreadLabel: 'unread',
      homeSubtitle: 'Personal handset synced with your desk',
      appLabels: {
        messages: 'Messages',
        social: 'ConectaBR',
        contacts: 'Contacts',
        notifications: 'Alerts',
        tasks: 'Tasks',
        browser: 'Browser',
        calls: 'Calls',
        gallery: 'Gallery',
        email: 'Mail',
        settings: 'Settings',
        pulse: 'Pulso',
        relance: 'Relance',
      },
      messages: {
        title: 'Messages',
        searchPlaceholder: 'Filter threads...',
        empty: 'No conversations found.',
        openOnDesktop: 'Open on PC',
        openLinkMobile: 'Open on phone',
        unreadDot: 'New',
        allRead: 'Caught up',
        inspectClue: 'Inspect clue',
        clueRecorded: 'Clue recorded',
        replyPromptTitle: 'Send follow-up question',
        pendingDelivery: 'Not delivered (no signal)',
      },
      social: {
        title: 'ConectaBR Mobile',
        empty: 'No social profile available.',
        inspectClue: 'Inspect detail',
        clueRecorded: 'Recorded',
        verifyHandle: 'Check @handle',
        openOnDesktop: 'Open on PC',
        visitLink: 'Open link',
        accountCreatedLabel: 'Account created',
        followersLabel: 'Followers',
      },
      contacts: {
        title: 'Contacts',
        searchPlaceholder: 'Search contacts...',
        empty: 'No contacts found.',
        openChat: 'Message',
        openSocial: 'View ConectaBR profile',
        inspectContact: 'Check number & registration',
        contactVerified: 'Registration checked',
        verifyInTools: 'Check in Identity tool',
        phoneLabel: 'Phone',
        handleLabel: 'Profile / @',
        verificationLabel: 'Number status',
        noChatLinked: 'No active chat in this mode',
        sourceChat: 'Local thread',
        sourceCase: 'Case contact',
        sourceSocial: 'ConectaBR',
      },
      notifications: {
        title: 'Alerts Center',
        empty: 'No pending alerts on your phone.',
        emptyHint: 'World news, videos, and messages appear here as they arrive.',
        markAllRead: 'Read all',
        dismiss: 'Dismiss',
        checkUpdates: 'Check updates',
        openAction: 'Open',
        silentBanner: 'Phone silent mode enabled',
        caseFeedBanner: 'Alerts and SMS received on this handset for the active case',
        inspectAlert: 'Inspect alert',
        alertInspected: 'Inspected',
        verifyTool: 'Verify detail',
        openChat: 'Open chat',
        openSocial: 'Open profile',
        openLinkMobile: 'Open link here',
        openLinkDesktop: 'Open on PC',
      },
      tasks: {
        title: 'Tasks & Objectives',
        filterAll: 'All',
        filterActive: 'Active',
        filterDone: 'Done',
        emptyActive: 'All current objectives are completed.',
        emptyDone: 'No completed tasks yet.',
        freeRoamLabel: 'Free Roam',
        caseLabel: 'Active Case',
        openTarget: 'Go now',
        openHubCase: 'View in Hub',
      },
      browser: {
        title: 'NavegaBR Mobile',
        urlPlaceholder: 'Enter .example URL or search...',
        bookmarksTitle: 'Quick bookmarks',
        openOnDesktop: 'Open on PC',
        notFoundTitle: 'Page unreachable',
        notFoundBody: 'This address did not respond on the local (.example) network.',
        goHome: 'Back to AchaTudo',
        inspectClue: 'Inspect detail',
        clueRecorded: 'Recorded',
        analyzeDomain: 'Check domain',
        reviewsTitle: 'Page reviews',
        paymentTitle: 'Payment & beneficiary',
      },
      settings: {
        title: 'Phone Settings',
        silentMode: 'Handset silent mode',
        silentModeDesc: 'Mutes phone alert chimes.',
        masterAudio: 'Master game audio',
        masterAudioDesc: 'Synced with global desk settings.',
        wallpaperTitle: 'Screen wallpaper tone',
        wallpaperGraphite: 'Graphite',
        wallpaperMidnight: 'Midnight',
        wallpaperAmber: 'Amber',
        wallpaperSlate: 'Slate',
        languageLabel: 'System language',
        shortcutsTitle: 'Quick shortcuts',
        openProfile: 'Local Identity',
        openDesktopSettings: 'System Settings',
        openCaseHub: 'Case Hub',
      },
      calls: {
        title: 'Phone & Calls',
        recentTab: 'Recents',
        keypadTab: 'Keypad',
        callAction: 'Call',
        hangUp: 'End call',
        callingStatus: 'Calling over local sandbox...',
        lineNoticeTitle: 'Simulated Line Notice',
        backspace: 'Delete digit',
      },
      gallery: {
        title: 'Device Gallery',
        openFilesOnPc: 'Open Files on PC',
      },
      email: {
        title: 'CaixaPostal Mobile',
      },
    },
    notebook: {
      windowTitle: 'Investigation Notebook',
      hudButton: 'Notebook',
      shortcutHint: 'Shortcut N',
      tabBriefing: 'Briefing',
      tabObjectives: 'Objectives',
      tabNotes: 'Notes',
      situationLabel: 'Incoming Situation',
      contextLabel: 'Desk Context',
      goalLabel: 'Investigation Goal',
      startingPointLabel: 'Starting Point',
      callerLabel: 'Requester',
      openStartingApp: 'Open starting channel',
      primarySectionTitle: 'Primary Objectives',
      optionalSectionTitle: 'Optional Leads',
      statusDone: 'Completed',
      statusInProgress: 'In progress',
      statusPending: 'Pending',
      progressSummary: 'completed',
      allPrimaryDoneHint: 'Core objectives complete — you are ready to finalize your verdict.',
      nonBlockingNote: 'Live field guide: you can submit your ruling anytime, even if optional leads remain open.',
      openTargetBtn: 'Open channel',
      openToolsBtn: 'Open tool',
      openPhoneBtn: 'Open phone',
      openDecisionBtn: 'Submit verdict',
      notesTitle: 'Case Field Scratchpad',
      notesSubtitle: 'Your personal notes are saved automatically per case, separate from system objectives.',
      notesPlaceholder: 'Record contradictions, dates, checked domains, tax IDs, or working hypotheses before ruling...',
      notesSavedLocal: 'Autosaved for this case',
      notesClearBtn: 'Clear notes',
      notesInsertSummaryBtn: 'Insert check template',
      notesSummaryTemplate: '• Primary source:\n• Domain / Identity check:\n• Contradiction or match:\n• Working ruling: ',
      notesCharCount: 'chars',
      objectiveCompletedToast: 'Objective completed',
      hintDrawerLabel: 'Need a gentle nudge?',
      hintZeroPenaltyNote: 'Zero-penalty tips · 3 progressive steps',
      hudHintBtn: 'Hint',
    },
    tutorial: {
      badgeLabel: 'INTERACTIVE TUTORIAL',
      stepCounterPrefix: 'Step',
      skipBtn: 'Skip tutorial',
      backBtn: 'Previous step',
      nextBtn: 'Next step',
      startCase01Btn: 'Start Case 01 Now',
      retryHintLabel: 'No penalty — adjust your reading and try again:',
      practiceSubmitTitle: 'Practice Final Verdict',
      practiceSubmitSubtitle: 'Choose the ruling that matches the verified clues. Any mistake gives instant guidance so you can retry right away.',
      practiceFeedbackWrongVerdict:
        'Look closer: cafe-premio-relampago.example was created just 2 days ago and Sun Bakery’s official site denies running ZapVer coupon links.',
      practiceFeedbackWeakReason:
        'Almost there! Instead of trusting page polish or blocking blindly, pick the synthesis combining the 2-day domain, unrelated fee payee, and official bakery notice.',
      practiceFeedbackNeedVerify:
        'Good eye! Extra tip: in real cases, click highlighted clues inside apps so at least one verified piece of evidence supports your ruling.',
      loopTitle: 'The 5 steps of every investigation',
      loopSteps: [
        { number: '1', verb: 'Observe', detail: 'Spot sender quirks, artificial urgency, and odd claims.' },
        { number: '2', verb: 'Investigate', detail: 'Open the relevant apps and look beyond the first screen.' },
        { number: '3', verb: 'Inspect', detail: 'Click highlighted elements to inspect hidden metadata.' },
        { number: '4', verb: 'Verify', detail: 'Confirm domains, tax IDs, and official sites in Tools.' },
        { number: '5', verb: 'Decide', detail: 'Back your ruling with verified evidence and submit.' },
      ],
      stages: {
        objective: {
          title: '1. Don’t guess — investigate step by step',
          body: 'Aunt Lúcia received a "1 year of free coffee" coupon. Polished sites aren’t always safe, and odd messages aren’t always scams — check the facts first.',
          cta: 'Start practice',
        },
        interact: {
          title: '2. How the desk windows work',
          body: 'Welcome to Mesa Digital: windows behave like a real computer. Notice ZapVer Messages open beside your notebook.',
          cta: 'Focus ZapVer',
        },
        message: {
          title: '3. Read the incoming message closely',
          body: 'Notice the big freebie claim ("1 year free"), artificial scarcity ("only 12 left"), and the external link. What stands out?',
          cta: 'See what to click',
        },
        inspect: {
          title: '4. Click the highlighted clue bubble',
          body: 'Blocks with a subtle search icon are inspectable! Click Aunt Lúcia’s highlighted coupon message to open the Evidence Inspector.',
          cta: 'Open highlighted clue',
        },
        verify: {
          title: '5. Verify outside the original message',
          body: 'Never rely solely on what a message claims. Click "Analyze domain in tool" or check padariadosol.example/oficial in NavegaBR.',
          cta: 'Open Domain Tool',
        },
        notebook: {
          title: '6. Track everything in your Notebook',
          body: 'Inspected clues and progress sync automatically in your Investigation Notebook. Ready to test your judgment on this practice check?',
          cta: 'Practice Decision',
        },
        decision: {
          title: '7. Make your practice ruling (no penalty)',
          body: 'Click "Submit Verdict" at the top and judge the coupon link. If you pick an inaccurate answer, we’ll explain why so you can retry.',
          cta: 'Open Verdict Screen',
        },
        feedback: {
          title: '8. Clear feedback on your conclusion',
          body: 'Spot on! Checking both the 2-day domain and the bakery’s official page protected Aunt Lúcia using concrete facts.',
          cta: 'View 5-step summary',
        },
        complete: {
          title: '9. Desk mastered — ready for Case 01!',
          body: 'Uncle Nelson just sent an urgent smartphone offer. Keep this 5-step loop handy and enjoy your first real case!',
          cta: 'Start Case 01 Now',
        },
      },
    },
  },
};
