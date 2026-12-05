import type {
  SimulatedChatThread,
  SimulatedEmailItem,
  SimulatedRecordEntry,
  SimulatedSearchEntry,
  SimulatedSocialProfile,
  SimulatedWebPage,
  WorldFileItem,
} from '../types/game';

export const ACHIEVEMENTS_EN: Record<
  string,
  { title: string; description: string; hint: string }
> = {
  'first-case': {
    title: 'First Verdict',
    description: 'Complete your first digital investigation on the workbench.',
    hint: 'Complete any campaign case.',
  },
  'sharp-eye': {
    title: 'Eye for Detail',
    description: 'Uncover every critical and supporting clue in a single case.',
    hint: 'Inspect chats, email headers, and pages until all key clues are logged.',
  },
  'evidence-curator': {
    title: 'Immaculate Dossier',
    description: 'Solve a case correctly with an S rank.',
    hint: 'Achieve top score using tools and accurate synthesis.',
  },
  'cross-examiner': {
    title: 'Cross-Examined',
    description: 'Uncover a contradiction or confirmation using the Cross-Check Comparator.',
    hint: 'Compare two related clues inside the Tools panel.',
  },
  'verified-not-paranoid': {
    title: 'Skeptical, Not Paranoid',
    description: 'Clear a legitimate case without raising a false alarm.',
    hint: 'Investigate Case 05 (Confirmed Purchase) and confirm its authenticity.',
  },
  'easter-egg-hunter': {
    title: 'Dream Delivery',
    description: 'Find the absurd hidden review on the fake storefront in Case 01.',
    hint: 'Read every customer review on Case 01’s storefront.',
  },
  'honest-doubt': {
    title: 'Investigative Rigor',
    description: 'Accurately recognize when evidence is insufficient for certainty.',
    hint: 'Solve bonus Case 06 ("The Quiet Notice") with the proper ruling.',
  },
  'campaign-master': {
    title: 'Case File Closed',
    description: 'Solve all 5 core campaign cases accurately.',
    hint: 'Solve Cases 01 through 05 with accurate verdicts.',
  },
  'source-verifier': {
    title: 'Unedited Source',
    description: 'Debunk a viral rumor by tracking down the uncropped original video.',
    hint: 'Solve Case 10 (The Viral Clip) by verifying full broadcast context on TelaFio.',
  },
  'archive-detective': {
    title: 'Timeline Reconstructor',
    description: 'Piece together local contracts and dates to refute an abusive demand.',
    hint: 'Solve Case 11 (Crossed Versions) with the accurate verdict.',
  },
  'full-season': {
    title: 'Full Case Archive',
    description: 'Solve all 12 workbench cases with accurate rulings.',
    hint: 'Complete all 12 available cases with accurate verdicts.',
  },
  'public-voice': {
    title: 'Network Voice',
    description: 'Publish a prepared briefing on Pulso after completing an investigation.',
    hint: 'Open your Pulso profile tab and publish a prepared briefing.',
  },
  'studio-on-air': {
    title: 'Channel On Air',
    description: 'Create your personal TelaFio channel and publish your first breakdown video.',
    hint: 'Open My Channel in TelaFio, set up your channel, and publish an unlocked episode.',
  },
  'civic-ripple': {
    title: 'Civic Ripple',
    description: 'Read reactive press coverage and contribute your own briefing or video breakdown.',
    hint: 'Open reactive coverage on Folha da Rede and publish on Pulso or TelaFio.',
  },
};

export const WORLD_EVENTS_EN: Record<
  string,
  { notificationTitle: string; notificationSummary: string }
> = {
  'evt-video-frete-novo': {
    notificationTitle: 'New video on TelaFio',
    notificationSummary: 'Ponto Digital BR posted: "URGENT? Why parcel fee texts race the clock".',
  },
  'evt-email-boletim-extra': {
    notificationTitle: 'New email in CaixaPostal',
    notificationSummary: 'Folha da Rede Newsletter sent a special issue on parcel tracking links.',
  },
  'evt-news-liquidacao-alerta': {
    notificationTitle: 'Folha da Rede updated',
    notificationSummary: 'Consumer bulletin posted about fake flash sales following your ruling.',
  },
  'evt-chat-cleide-agradecimento': {
    notificationTitle: 'New message on ZapVer',
    notificationSummary: 'Aunt Cleide sent a thank-you note for your advice.',
  },
  'evt-news-comercio-honesto': {
    notificationTitle: 'Article on Folha da Rede',
    notificationSummary: 'Column published on spotting honest small shops vs fake outlets.',
  },
  'evt-social-dica-pix': {
    notificationTitle: 'New post on ConectaBR',
    notificationSummary: 'New replies discussing checking recipient names before Pix transfers.',
  },
  'evt-rare-radio-tape': {
    notificationTitle: 'Rare broadcast on TelaFio',
    notificationSummary: 'Estação 23h released an archival late-night amateur radio tape.',
  },
};

export const WORLD_VIDEOS_EN: Record<
  string,
  {
    title: string;
    channelBio: string;
    publishedLabel: string;
    description: string;
    scenes: Record<string, { headline: string; subline: string; caption: string }>;
    comments: Record<string, { timestampLabel: string; text: string }>;
  }
> = {
  'vid-cafeteria-wifi': {
    title: 'What happens when you join open Wi-Fi without checking the portal',
    channelBio: 'Straightforward guides on everyday safety, privacy, and Brazilian tech.',
    publishedLabel: '2 days ago',
    description:
      'Hands-on comparison between an ordinary café captive portal and a cloned page asking for social logins or card numbers.',
    scenes: {
      s1: {
        headline: 'Packed café, 12% battery, and open signal',
        subline: 'Network "CafeCentro_Livre" shows up unlocked.',
        caption: 'When rushing, folks tap through any login page without reading the domain.',
      },
      s2: {
        headline: 'Watch what the login gate asks for',
        subline: 'Normal portals only ask for terms acceptance or simple email — never bank passwords.',
        caption: 'If free Wi-Fi demands your main email password or Pix code, close it immediately.',
      },
      s3: {
        headline: 'Three checks in 10 seconds',
        subline: 'Active HTTPS, valid certificate, and exact SSID confirmed at the counter.',
        caption: 'Asking the barista for the exact network name blocks most rogue hotspots.',
      },
      s4: {
        headline: 'Use mobile data for sensitive tasks',
        subline: 'Keep banking apps off unfamiliar public networks.',
        caption: 'For transfers and purchases, stick to 4G/5G or your home router.',
      },
    },
    comments: {
      'cm-1': {
        timestampLabel: '1 day ago',
        text: 'Saw someone typing their full tax ID and email password just for bus station Wi-Fi. Super clear video.',
      },
      'cm-2': {
        timestampLabel: '18 hours ago',
        text: 'Some airports really do ask for long signups though, which confuses less technical travelers.',
      },
      'cm-3': {
        timestampLabel: '6 hours ago',
        text: 'Bonus tip: turn off auto-join for open networks on your phone.',
      },
    },
  },
  'vid-gaming-terminal-knight': {
    title: 'Zero Delay #14 — Beating "Terminal Knight 64" no-hit on the final boss',
    channelBio: 'Retro indie gameplay, 16-bit platformer runs, and zero save-state challenges.',
    publishedLabel: '1 day ago',
    description:
      'After 42 runs on the Clockwork Tower stage, we finally nailed the double-jump pixel ledge on the 16-bit finale.',
    scenes: {
      s1: {
        headline: 'Room 09 · Clockwork Tower Stage',
        subline: 'One slip sends our knight all the way back to floor one.',
        caption: 'If I miss that corner pixel jump one more time I swear I’m shutting the console off!',
      },
      s2: {
        headline: 'Brass Knight’s attack cycle',
        subline: 'Two short hops, dash on the third blue spark.',
        caption: 'Wait for the rhythm... nailed it! Whole combo landed without losing a heart!',
      },
      s3: {
        headline: 'Cleared with 1 HP left on the clock',
        subline: 'High score saved straight to memory cartridge.',
        caption: 'We got it! Now nobody can ruin my Friday night sleep.',
      },
    },
    comments: {
      'cm-game-1': {
        timestampLabel: '20 hours ago',
        text: 'That 16-bit tower broke my patience last week, huge respect for clearing it hitless!',
      },
      'cm-game-2': {
        timestampLabel: '9 hours ago',
        text: 'Landing on the single blue ledge pixel was wild lmao.',
      },
    },
  },
  'vid-humor-css-madrugada': {
    title: 'Sketch: 3 AM trying to center a single CSS box before deadline',
    channelBio: 'Tiny-apartment recipes, dev humor, and late-night stories.',
    publishedLabel: '3 days ago',
    description:
      'You tweak one footer margin line and suddenly the whole sidebar decides to move into the top-right corner.',
    scenes: {
      s1: {
        headline: '"Just a 2-pixel tweak, I’ll be done in 5 minutes"',
        subline: 'Famous last words before pulling an all-nighter.',
        caption: 'I only wanted to center one button. Why did the sidebar teleport to the ceiling?',
      },
      s2: {
        headline: 'Trying display: grid, flex, and silent prayers',
        subline: 'When removing padding breaks everything else.',
        caption: 'Wait... I touched nothing and now mobile works while desktop exploded!',
      },
      s3: {
        headline: 'It was one missing semicolon on line 14',
        subline: 'Officially time to close the editor and brew coffee.',
        caption: 'Lesson learned: past 1 AM your eyes read code in spirals.',
      },
    },
    comments: {
      'cm-humor-1': {
        timestampLabel: '2 days ago',
        text: 'Anyone who hasn’t lost 40 minutes to a parent container missing explicit height can cast the first stone.',
      },
      'cm-humor-2': {
        timestampLabel: '1 day ago',
        text: 'The jump from empty coffee mug to missing semicolon felt way too personal.',
      },
    },
  },
  'vid-vlog-centro-chuva': {
    title: 'Night walk: used vinyl shop, drizzle, and street pastry downtown',
    channelBio: 'Urban chronicles, late-evening strolls, and quiet city corners.',
    publishedLabel: '2 days ago',
    description:
      'Wandering out unscripted after Thursday’s rain to dig through cassette bins, grab sugarcane juice, and chat at the night market.',
    scenes: {
      s1: {
        headline: '19:45 · Wet asphalt after light drizzle',
        subline: 'Quiet evening crowd inside the used bookstore arcade.',
        caption: 'Once the rain eases up, downtown takes on a completely different pace and scent.',
      },
      s2: {
        headline: 'Found in the R$ 10 bin: 1994 electronics manual',
        subline: 'Hand-drawn cover art that looks like vintage theater posters.',
        caption: 'Look at the craft on these old repair shop covers! Makes me want to frame one.',
      },
      s3: {
        headline: 'Wrapping the night at the corner stand',
        subline: 'Warm bulbs, slow buses, and a pocket notebook.',
        caption: 'Have a restful weekend if you tuned in. Catch you on the next walk.',
      },
    },
    comments: {
      'cm-vlog-1': {
        timestampLabel: '1 day ago',
        text: 'Your walks always bring that calm end-of-shift evening feeling.',
      },
    },
  },
  'vid-bancada-manutencao': {
    title: 'Cleaning a used laptop & repasting thermal compound step by step',
    channelBio: 'Hardware repair, practical workbenches, and clear fixes straight from RN.',
    publishedLabel: '5 days ago',
    description:
      'Took a 2019 laptop hitting 92°C on light browsing. Here is the fan cleanup, fresh paste, and real thermal drop.',
    scenes: {
      s1: {
        headline: 'Initial bench diagnostics',
        subline: 'Heatsink fins clogged with fine dust and chalky dry paste.',
        caption: 'Before swapping pricey parts, always check airflow and thermal paste first.',
      },
      s2: {
        headline: 'Sorted tray disassembly',
        subline: 'Unplugging the battery first is rule number one.',
        caption: 'Every screw goes into its own tray slot so we don’t strip chassis threads.',
      },
      s3: {
        headline: 'Before vs after temperature curve',
        subline: 'Peak dropped from 92°C down to 68°C under sustained load.',
        caption: 'Just clearing the fins and repasting cut fan noise in half.',
      },
      s4: {
        headline: 'Post-assembly bench checklist',
        subline: '15-minute stress check across keyboard, USB ports, and speakers.',
        caption: 'When someone relies on this laptop for class, every port leaves tested.',
      },
    },
    comments: {
      'cm-4': {
        timestampLabel: '4 days ago',
        text: 'Reminder to unplug the battery before touching display ribbons should be mandatory in every teardown.',
      },
      'cm-5': {
        timestampLabel: '2 days ago',
        text: 'Which isopropyl alcohol percentage do you folks use on boards?',
      },
      'cm-6': {
        timestampLabel: '2 days ago',
        text: '99.8% isopropyl only, Davi! Never use standard 70% rubbing alcohol on PCBs.',
      },
    },
  },
  'vid-lofi-chuva-bancada': {
    title: 'Rain on the window & analog synth — 1 hour of quiet focus',
    channelBio: 'Minimalist soundscapes for reading, studying, and late-night desk work.',
    publishedLabel: '1 week ago',
    description:
      'Continuous light rain on a steel window frame layered over soft electric piano chords for deep reading.',
    scenes: {
      s1: {
        headline: '23:10 · Soft rain on the sidewalk',
        subline: 'Brown-noise bed filtered smoothly at 480 Hz.',
        caption: '[Gentle ambient rain texture with distant mechanical keyboard taps]',
      },
      s2: {
        headline: 'Low desk lamp and open notebook',
        subline: 'Warm sustained chords in A minor and Fmaj7.',
        caption: '[Slow analog synth pads keeping steady midnight pace]',
      },
      s3: {
        headline: 'Steady rhythm until late night',
        subline: 'No loud spikes or jarring ad cuts.',
        caption: '[Smooth fade holding a calm atmosphere for study]',
      },
    },
    comments: {
      'cm-7': {
        timestampLabel: '5 days ago',
        text: 'Kept this playing while proofing my entire thesis. Pure peace.',
      },
      'cm-8': {
        timestampLabel: '3 days ago',
        text: 'Love that there are no blown-out bass drops halfway through.',
      },
    },
  },
  'vid-robotica-educacional': {
    title: 'Building a line-follower rover from salvaged parts',
    channelBio: 'Maker workshops, educational robotics, and accessible prototyping.',
    publishedLabel: '6 days ago',
    description:
      'Behind the scenes of a school robotics lab: scrap MDF chassis, simple IR sensors, and calibration on electrical-tape tracks.',
    scenes: {
      s1: {
        headline: 'Prototype on the classroom desk',
        subline: 'Two basic DC motors and a battery pack.',
        caption: 'You don’t need pricey import kits to grasp sensor logic hands-on.',
      },
      s2: {
        headline: 'Tuning light vs dark sensor thresholds',
        subline: 'Offsetting afternoon sunlight streaming through the windows.',
        caption: 'When room brightness shifts, code needs clean hysteresis margins.',
      },
      s3: {
        headline: 'First clean lap without leaving the line',
        subline: 'Tight S-curves handled by scaling inner-wheel PWM.',
        caption: 'Missed the hairpin three times before dialing in response timing. Part of the craft!',
      },
    },
    comments: {
      'cm-9': {
        timestampLabel: '4 days ago',
        text: 'Showed this to my vocational tech class this morning. Great seeing calibration mistakes left in.',
      },
      'cm-10': {
        timestampLabel: '1 day ago',
        text: 'That scrap MDF chassis came out super clean!',
      },
    },
  },
  'vid-cnpj-mei-checagem': {
    title: '3 clues an online store copied another company’s real tax ID',
    channelBio: 'Consumer awareness, storefront analysis, and practical online safety.',
    publishedLabel: '3 days ago',
    description:
      'Fake outlets paste legitimate tax IDs into their footer to appear credible. Learn how to cross-check business sector, Pix holder, and domain age.',
    scenes: {
      s1: {
        headline: 'The "clean footer" illusion',
        subline: 'Scammers lift real IDs from neighborhood shops that have no website.',
        caption: 'Having a valid CNPJ in the footer doesn’t prove the storefront owns it.',
      },
      s2: {
        headline: 'Cross-check #1: Business activity & Pix name',
        subline: 'An electronics deal registered under a bakery or random personal ID.',
        caption: 'Always read the full recipient name on your bank screen before confirming Pix.',
      },
      s3: {
        headline: 'Cross-check #2: Domain age',
        subline: '"Since 2012" on a domain registered five days ago.',
        caption: 'If the "About Us" says ten years and the domain was born this week, walk away.',
      },
    },
    comments: {
      'cm-11': {
        timestampLabel: '2 days ago',
        text: 'Reading the Pix recipient name before typing my PIN saved me from losing R$ 420 last month.',
      },
      'cm-12': {
        timestampLabel: '1 day ago',
        text: 'What about tiny corner shops that genuinely use the owner’s personal Pix? Still gotta check context, not everything is a trap.',
      },
    },
  },
  'vid-cafe-coado-casa': {
    title: 'Zero-fuss pour-over coffee to survive late-night study sessions',
    channelBio: 'Tiny-apartment recipes, dev humor, and zero fancy gear.',
    publishedLabel: '4 days ago',
    description:
      'No precision scales or digital kettles: spoon ratios and letting boiled water rest 30 seconds so your brew stays smooth.',
    scenes: {
      s1: {
        headline: 'Let boiled water rest 30 seconds off heat',
        subline: 'Prevents scorching the grounds on the first pour.',
        caption: 'Once it boils, cut the heat and wait for bubbles to settle before blooming.',
      },
      s2: {
        headline: 'Quick 20-second bloom',
        subline: 'Just enough hot water to saturate the grounds evenly.',
        caption: 'Then pour steadily in circles. Comes out clean without bitter ash notes.',
      },
      s3: {
        headline: 'Mug full, desk tidy',
        subline: 'Now we’re ready to review code and notes calmly.',
        caption: 'Simple, cheap, and carries any late-night project.',
      },
    },
    comments: {
      'cm-13': {
        timestampLabel: '3 days ago',
        text: 'Finally a coffee tutorial that doesn’t require a R$ 2,000 burr grinder lol.',
      },
      'cm-14': {
        timestampLabel: '2 days ago',
        text: 'Waiting 30 seconds off boil genuinely changed the taste at home.',
      },
    },
  },
  'vid-biblioteca-web-demo': {
    title: 'Organizing school book catalogs with clean, accessible web software',
    channelBio: 'Hardware repair, practical workbenches, and clear fixes straight from RN.',
    publishedLabel: '1 day ago',
    description:
      'Why school and library tools work best when they prioritize legible contrast, keyboard shortcuts, and zero visual bloat.',
    scenes: {
      s1: {
        headline: 'The trouble with scattered spreadsheets',
        subline: 'Lost loan records, sluggish search, and zero student history.',
        caption: 'Too many school libraries still juggle torn notebooks or freezing spreadsheets.',
      },
      s2: {
        headline: 'Built for everyday front-desk speed',
        subline: 'Instant lookup by title, author, and return window.',
        caption: 'When interfaces respect keyboard focus and contrast, staff save minutes per queue.',
      },
      s3: {
        headline: 'Useful tech solves real local needs',
        subline: 'Well-crafted small projects make a massive difference at school.',
        caption: 'No need to reinvent the web — just solve one concrete problem right near you.',
      },
    },
    comments: {
      'cm-15': {
        timestampLabel: '19 hours ago',
        text: 'Wish every school tool had readable type and direct buttons instead of 15 nested menus.',
      },
    },
  },
  'vid-alerta-frete-falso': {
    title: 'URGENT? Why "held parcel fee" texts rely on countdown pressure',
    channelBio: 'Consumer awareness, storefront analysis, and practical online safety.',
    publishedLabel: 'Just published',
    description:
      'Extra bulletin breaking down the latest wave of SMS and texts warning of held parcels with 2-hour deadlines.',
    scenes: {
      s1: {
        headline: 'The ticking-clock trigger',
        subline: '"Pay within 2 hours or the package returns today."',
        caption: 'Artificial urgency exists solely to stop you from opening your real store app.',
      },
      s2: {
        headline: 'Compare against your actual order code',
        subline: 'Real tracking codes match your original receipt letter by letter.',
        caption: 'Never tap links inside random texts — visit the merchant directly.',
      },
      s3: {
        headline: 'Checked the real source? Case closed',
        subline: 'If the package arrived or doesn’t exist, delete and block.',
        caption: 'Calm verification beats panic every single time.',
      },
    },
    comments: {
      'cm-16': {
        timestampLabel: '14 min ago',
        text: 'My mom got an identical text last week! Glad she showed me before tapping.',
      },
    },
  },
  'vid-bastidores-noite-chuvosa': {
    title: 'Rare broadcast: Late-night amateur radio & vintage repair-shop tapes',
    channelBio: 'Minimalist soundscapes for reading, studying, and late-night desk work.',
    publishedLabel: 'Aired tonight',
    description:
      'Rare cassette archive featuring old electronics workshop announcements, downtown rain, and advice from veteran technicians.',
    scenes: {
      s1: {
        headline: 'TDK Cassette 1998 · Side B',
        subline: 'Raw tape transfer keeping authentic analog warmth.',
        caption: '"Whenever unsure about a gadget or deal, ask for a receipt, read the fine print, and distrust miracles."',
      },
      s2: {
        headline: 'Preserved late-night Veridia tape',
        subline: 'Temporarily featured in the Estação 23h schedule.',
        caption: '[Soft FM static and distant street rain closing the tape]',
      },
    },
    comments: {
      'cm-17': {
        timestampLabel: '4 min ago',
        text: 'My uncle ran a repair stall off Timbiras back then. This audio brought back real memories.',
      },
    },
  },
};

export const WORLD_BOOKMARKS_EN: Array<{ label: string; url: string }> = [
  { label: 'AchaTudo Search', url: 'https://achatudo.example' },
  { label: 'Folha da Rede', url: 'https://folhadarede.example' },
  { label: 'Pulso', url: 'https://pulso.example' },
  { label: 'FeiraJá', url: 'https://feiraja.example' },
  { label: 'Open Hardware Forum', url: 'https://forumbancada.example' },
  { label: 'Pedro Gabriel', url: 'https://pedrogabriel.example' },
  { label: 'Ateliê Veridia', url: 'https://ateliecaico.example' },
];

export const WORLD_SEARCH_EN: SimulatedSearchEntry[] = [
  {
    id: 'ws-folha',
    title: 'Folha da Rede — Daily Life, Tech & Digital Safety',
    url: 'https://folhadarede.example',
    displayUrl: 'folhadarede.example',
    snippet: 'Local reporting on online scams, hardware repair, everyday finance, and city culture.',
    keywords: ['news', 'noticias', 'jornal', 'folha', 'safety', 'seguranca', 'tech', 'tecnologia'],
  },
  {
    id: 'ws-pulso',
    title: 'Pulso — Real-Time Microblog & Trending Topics',
    url: 'https://pulso.example',
    displayUrl: 'pulso.example',
    snippet: 'Live timeline with trending topics, journalists, creators, and technical discussions.',
    keywords: ['pulso', 'microblog', 'twitter', 'x', 'trending', 'social'],
  },
  {
    id: 'ws-feiraja',
    title: 'FeiraJá — Local Tech, Crafts & Workbench Marketplace',
    url: 'https://feiraja.example',
    displayUrl: 'feiraja.example',
    snippet: 'Catalog with verified sellers, buyer escrow, honest reviews, and deals to inspect.',
    keywords: ['feiraja', 'marketplace', 'shop', 'shopee', 'deals', 'hardware', 'notebook'],
  },
  {
    id: 'ws-forum',
    title: 'Open Hardware Forum & Bench Community',
    url: 'https://forumbancada.example',
    displayUrl: 'forumbancada.example',
    snippet: 'Bench troubleshooting threads, online shopping tips, parcel checks, and gear advice.',
    keywords: ['forum', 'hardware', 'bench', 'tech', 'community', 'support'],
  },
  {
    id: 'ws-pedro',
    title: 'Pedro Gabriel — Creator & Indie Support',
    url: 'https://pedrogabriel.example',
    displayUrl: 'pedrogabriel.example',
    snippet: 'IT student in Veridia (EETIJA), open-source projects, Maratona Tech 2026, and official links.',
    keywords: ['pedro gabriel', 'creator', 'criador', 'developer', 'caico', 'pix', 'github'],
  },
  {
    id: 'ws-atelie',
    title: 'Ateliê Veridia & Handmade Stationery — Verified Shop',
    url: 'https://ateliecaico.example',
    displayUrl: 'ateliecaico.example',
    snippet: 'Hand-stitched notebooks, ruled pads, and honest shipping timelines.',
    keywords: ['atelie', 'stationery', 'notebooks', 'caico', 'shop', 'loja'],
  },
];

export const WORLD_WEB_PAGES_EN: SimulatedWebPage[] = [
  {
    url: 'https://folhadarede.example',
    title: 'Folha da Rede — Digital Edition',
    siteName: 'Folha da Rede',
    kind: 'article',
    layoutVariant: 'corporate_clean',
    isSecureBadge: true,
    themeAccent: '#0F172A',
    navLinks: ['Brazil', 'Tech', 'Economy', 'Field Guide'],
    heroTitle: 'Today’s Edition: Staying sharp on everyday digital shortcuts',
    heroSubtitle:
      'Independent coverage on verification habits, urban tech culture, hardware care, and safe shopping.',
    sections: [
      {
        id: 'fr-sec-1',
        heading: 'Urgency scams target shoppers right after real purchases',
        body: 'Consumer advisors report rising waves of messages demanding immediate customs or sorting fees within two hours. The rule remains clear: check tracking strictly inside the store app where you bought.',
      },
      {
        id: 'fr-sec-2',
        heading: 'Vocational schools expand robotics and repair labs across the interior',
        body: 'Low-cost outreach workshops connect high-school IT students with practical hardware troubleshooting, accessible web apps, and maker prototyping.',
      },
      {
        id: 'fr-sec-case1',
        heading: 'Update · Fake earbud & smartphone flash sales return to sponsored feeds',
        body: 'Readers flagged brand-new storefronts running 75% markdowns that vanished after collecting third-party Pix payments. Always check the recipient screen before confirming.',
        unlockConditionEventId: 'evt-news-liquidacao-alerta',
      },
      {
        id: 'fr-sec-case5',
        heading: 'Consumer Note · Telling honest small shops apart from fraud',
        body: 'Small merchants often run modest templates, yet maintain realistic delivery timelines and consistent CNPJ records.',
        unlockConditionEventId: 'evt-news-comercio-honesto',
      },
    ],
    footerLegal: {
      companyName: 'Folha da Rede Digital Journalism Ltd. (Fictional)',
      cnpj: 'CNPJ 19.442.810/0001-08',
      address: 'Grand Avenue, 1410 — Veridia, Cascadia',
    },
  },
  {
    url: 'https://forumbancada.example',
    title: 'Open Hardware Forum — Tech Community',
    siteName: 'Open Hardware Forum',
    kind: 'portal',
    layoutVariant: 'bureaucratic',
    isSecureBadge: true,
    themeAccent: '#334155',
    navLinks: ['Workbench', 'Networks', 'Alerts', 'Rules'],
    heroTitle: 'Open Hardware Forum · Bench talk & daily field notes',
    heroSubtitle:
      'Run by technicians, students, and tinkerers to answer real questions without panic.',
    sections: [
      {
        id: 'fi-sec-1',
        heading: '[Pinned] Quick sanity check before flagging any email or storefront',
        body: '1) Read the real domain after @ or before the first slash. 2) Check SPF/DKIM if headers look off. 3) Not every simple layout is a scam, and not every glossy site is honest.',
      },
      {
        id: 'fi-sec-2',
        heading: '[Discussion] Is a SATA SSD upgrade worth it on a 2016 laptop?',
        body: 'Consensus from the bench: for browsing, docs, and online classes, a reliable SSD plus fresh thermal paste doubles usable lifespan for a fraction of a new laptop.',
      },
      {
        id: 'fi-sec-3',
        heading: '[Thread by @natan.support] Documenting everyday dilemmas in an investigation sim',
        body: 'Collecting real-world message patterns sent by friends each week. Drop everyday scenarios you think would help train new eyes.',
        ctaUrl: 'https://pedrogabriel.example',
        ctaLabel: 'Visit Pedro Gabriel’s page',
      },
    ],
    footerLegal: {
      companyName: 'Open Hardware Tech Community (Simulated)',
      cnpj: 'Non-profit community board',
      address: 'Local Community Board — Brazil',
    },
  },
  {
    url: 'https://pedrogabriel.example',
    title: 'Pedro Gabriel — Creator of Would You Click?',
    siteName: 'pedrogabriel.example',
    kind: 'portal',
    layoutVariant: 'indie_modest',
    isSecureBadge: true,
    themeAccent: '#18181B',
    navLinks: ['About', 'Education', 'Projects', 'Support'],
    heroTitle: 'Pedro Gabriel · Creator of "Would You Click?"',
    heroSubtitle:
      'IT Maintenance & Support technical student at EETIJA (Veridia, RN). Building clear, accessible, educational web projects.',
    sections: [
      {
        id: 'pg-sec-1',
        heading: 'Background & recognition',
        body: 'Honorable Mention Finalist at Maratona Tech 2026 and participant in educational robotics & maker outreach at IFRN Veridia. "Believe in yourself."',
      },
      {
        id: 'pg-sec-2',
        heading: 'Verified public GitHub repositories',
        body: 'library-hub (TypeScript) · gerador-de-nome-militar (JavaScript) · ecoserido (HTML) · kairon-technology (HTML). Open the "About the Creator" app on your desktop for full bio and official Pix support details.',
      },
    ],
    footerLegal: {
      companyName: 'Pedro Gabriel — Veridia, Rio Grande do Norte',
      cnpj: 'contato.pedrogabriel18@gmail.com',
      address: 'github.com/pedrogabriel18-dev · @pedrogabriel_dev',
    },
  },
  {
    url: 'https://ateliecaico.example',
    title: 'Ateliê Veridia & Handmade Stationery',
    siteName: 'Ateliê Veridia',
    kind: 'ecommerce',
    layoutVariant: 'indie_modest',
    isSecureBadge: true,
    themeAccent: '#92400E',
    navLinks: ['Notebooks', 'Orders', 'Lead Times', 'Contact'],
    heroTitle: 'Hand-stitched notebooks for study and workbench logs',
    heroSubtitle:
      'Small-batch weekly binding. Registered shipping with tracking posted straight to your order.',
    priceInfo: {
      originalPrice: 'R$ 54.00',
      offerPrice: 'R$ 46.00',
      discountLabel: 'Weekly batch · 240g kraft cover',
    },
    sections: [
      {
        id: 'at-sec-1',
        heading: 'Honest crafting lead times',
        body: 'Each notebook takes up to 3 business days for stitching and pressing prior to dispatch. We never promise unrealistic same-day out-of-state delivery.',
      },
    ],
    footerLegal: {
      companyName: 'Ateliê Veridia Papelaria ME (Fictional)',
      cnpj: 'CNPJ 34.118.920/0001-45',
      address: 'Centro — Veridia, RN',
    },
  },
  {
    url: 'https://pulso.example',
    title: 'Pulso — Real-Time Posts & Discussions',
    siteName: 'Pulso',
    kind: 'portal',
    layoutVariant: 'corporate_clean',
    isSecureBadge: true,
    themeAccent: '#0EA5E9',
    navLinks: ['For You', 'Following', 'Trending', 'Bookmarks'],
    heroTitle: 'Pulso · Live local network stream',
    heroSubtitle: 'Follow reporters, technicians, shops, and creators in real time.',
    sections: [],
    footerLegal: {
      companyName: 'Pulso Social Network Inc. (Fictional)',
      cnpj: 'CNPJ 41.908.312/0001-72',
      address: 'Cascadia Boulevard, 890 — Veridia, Cascadia',
    },
  },
  {
    url: 'https://feiraja.example',
    title: 'FeiraJá — Local Marketplace',
    siteName: 'FeiraJá',
    kind: 'ecommerce',
    layoutVariant: 'corporate_clean',
    isSecureBadge: true,
    themeAccent: '#EE4D2D',
    navLinks: ['Featured', 'Electronics', 'Stationery', 'Orders'],
    heroTitle: 'FeiraJá · Buyer-protected local catalog',
    heroSubtitle: 'Compare real buyer reviews, store history, and escrow payment safety.',
    sections: [],
    footerLegal: {
      companyName: 'FeiraJá Digital Commerce Ltd. (Fictional)',
      cnpj: 'CNPJ 28.610.445/0001-31',
      address: 'Centro Empresarial Sul — Veridia, Cascadia',
    },
  },
];

export const BASE_WORLD_FILES_EN: WorldFileItem[] = [
  {
    id: 'file-guia-bancada',
    filename: 'quick_verification_checklist.md',
    folder: 'Documentos',
    extension: 'md',
    sizeLabel: '2.4 KB',
    modifiedLabel: 'Yesterday, 21:40',
    preview: 'Practical checklist before clicking unfamiliar links.',
    content: `# Quick Digital Verification Checklist

1. **Who actually sent it?**
   Check if the phone number, handle, or email domain truly belongs to the cited organization.

2. **Why the rush?**
   Countdowns and 2-hour lock threats exist to stop you from checking the official app.

3. **Where does payment go?**
   Before confirming any Pix transfer, read the full recipient name and tax ID on your bank screen.

4. **Not everything is a trap**
   Weigh the full picture before ruling fraud, legitimate, or inconclusive.`,
  },
  {
    id: 'file-notas-rafael',
    filename: 'workbench_notes.txt',
    folder: 'Documentos',
    extension: 'txt',
    sizeLabel: '1.8 KB',
    modifiedLabel: 'Today, 09:15',
    preview: 'Quick note on organizing desk apps and local files.',
    content: `Digital Desk — Quick Guide

While using Free Mode, feel free to browse AchaTudo, watch channels on TelaFio, or read Folha da Rede.

Whenever you want to investigate a new request, open the Case Hub from the top bar or main menu.`,
  },
  {
    id: 'file-sobre-projeto',
    filename: 'readme_creator.txt',
    folder: 'Arquivos do Sistema',
    extension: 'txt',
    sizeLabel: '1.2 KB',
    modifiedLabel: 'Local build',
    preview: 'Info on Pedro Gabriel, developer of Would You Click?.',
    content: `WOULD YOU CLICK? (VOCÊ CLICARIA?) — LIVING WORLD EDITION

Author & Developer: Pedro Gabriel (Veridia, RN — Brazil)
Education: Technical Degree in IT Maintenance & Support — EETIJA, Veridia (2024–2026)

Open the "About the Creator" app on your desktop or visit https://pedrogabriel.example in NavegaBR for full bio, GitHub links, and voluntary Pix support.`,
    linkedUrl: 'https://pedrogabriel.example',
  },
  {
    id: 'file-telafio-log',
    filename: 'local_network.log',
    folder: 'Downloads',
    extension: 'log',
    sizeLabel: '0.9 KB',
    modifiedLabel: 'Current session',
    preview: 'Technical log for the isolated local simulation sandbox.',
    content: `[INFO] Offline simulation sandbox initialized cleanly
[INFO] Live external traffic isolated; local .example index active
[INFO] TelaFio video platform running locally with pixel-art renderer
[INFO] Living world scheduler monitoring active session time`,
  },
  {
    id: 'file-img-estacao',
    filename: 'night_desk_setup.img',
    folder: 'Imagens',
    extension: 'img',
    sizeLabel: '420 KB',
    modifiedLabel: 'Yesterday, 23:05',
    preview: 'Visual snapshot of the late-night investigation desk and notebook.',
    imageVisual: 'office_workspace',
    content: `Local image asset — Mesa Digital
Resolution: 1280x720 · Internal desk lighting reference capture
Note: Preserved locally for layout and ambient color calibration.`,
  },
  {
    id: 'file-img-robotica',
    filename: 'serido_workshop_poster.img',
    folder: 'Imagens',
    extension: 'img',
    sizeLabel: '385 KB',
    modifiedLabel: '3 days ago',
    preview: 'Community flyer for the Veridia hardware & repair lab.',
    imageVisual: 'robotics_flyer',
    content: `Local image asset — Veridia Lab
Resolution: 1280x720 · Open electronics & repair meetup poster
Source: Open Hardware Forum`,
    linkedUrl: 'https://forumbancada.example',
  },
];

export const WORLD_RECORDS_EN: SimulatedRecordEntry[] = [
  {
    id: 'rec-world-01',
    category: 'politica_oficial',
    title: 'Safe Use Guide for Mesa Digital OS',
    subtitle: 'Offline Local Sandbox',
    date: 'Updated',
    statusLabel: 'Active',
    referenceCode: 'LOCAL-SANDBOX-V2',
    details:
      'All .example links and simulated accounts stay strictly local. Real external links for creator Pedro Gabriel always prompt confirmation before opening outside the game.',
  },
  {
    id: 'rec-world-02',
    category: 'pedido',
    title: 'Hand-Stitched Kraft Notebook — Weekly Batch',
    subtitle: 'Ateliê Veridia Papelaria ME',
    date: '4 days ago',
    amount: 'R$ 46.00',
    referenceCode: 'AT-4410-RN',
    statusLabel: 'Dispatched',
    details:
      'Sample legitimate personal record: real order with matching tracking code and verified shop.',
  },
];

export function buildPersonalChatsEn(playerName: string, playerHandle: string): SimulatedChatThread[] {
  return [
    {
      id: 'chat-rafael-free',
      characterId: 'natan-rocha',
      contactName: 'Natan Rocha',
      contactSubtitle: 'Community · Tech Support',
      contactHandle: '@natan.support',
      avatarInitials: 'NR',
      avatarColor: '#1F2937',
      messages: [
        {
          id: 'm-raf-1',
          sender: 'Natan Rocha',
          senderCharacterId: 'natan-rocha',
          timestamp: '19:42',
          text: `Hey ${playerName}! Desktop apps are unlocked here whenever you feel like reading the paper, browsing Pulso or FeiraJá, or checking TelaFio.`,
        },
        {
          id: 'm-raf-voice',
          sender: 'Natan Rocha',
          senderCharacterId: 'natan-rocha',
          timestamp: '19:43',
          text: 'Sent a quick voice note about that weird FeiraJá phone ad.',
          voiceDurationSec: 18,
          voiceTranscript: `Hey ${playerName}, take a look at the mechanical keyboard listing I sent on Relance — compare its verified invoice against the sketchy 84% off phone listing.`,
        },
        {
          id: 'm-raf-2',
          sender: playerName,
          isPlayer: true,
          timestamp: '19:45',
          replyToSender: 'Natan Rocha',
          replyToText: 'Sent a quick voice note about that weird FeiraJá phone ad.',
          text: `Thanks, Natan! Getting everything set up on the desk here (${playerHandle}). Checking it out now!`,
        },
        {
          id: 'm-raf-3',
          sender: 'Natan Rocha',
          senderCharacterId: 'natan-rocha',
          timestamp: '19:47',
          text: 'If you want to browse the hardware forum where folks swap repair notes and verification tips, I pinned it in browser bookmarks.',
          linkText: 'forumbancada.example',
          linkUrl: 'https://forumbancada.example',
        },
      ],
    },
    {
      id: 'chat-amigos-free',
      characterId: 'ch-lucia-explica',
      contactName: 'Coffee & Code Group',
      contactSubtitle: '4 members · Lúcia, Davi, Natan, You',
      isGroup: true,
      avatarInitials: 'CC',
      avatarColor: '#0F766E',
      messages: [
        {
          id: 'm-grp-1',
          sender: 'Lúcia Explica',
          senderCharacterId: 'ch-lucia-explica',
          timestamp: '18:10',
          text: 'Just uploaded a new TelaFio video on open café Wi-Fi portals. Let me know what you think when you get a minute!',
        },
        {
          id: 'm-grp-img',
          sender: 'Oficina Veridia',
          senderCharacterId: 'ch-oficina-caico',
          timestamp: '18:15',
          text: 'Bench is prepped for tonight’s SSD benchmark tests.',
          imageVisual: 'office_workspace',
          imageCaption: 'Repair bench in Veridia set up prior to thermal paste run',
        },
        {
          id: 'm-grp-2',
          sender: 'Davi Martins',
          timestamp: '18:19',
          replyToSender: 'Lúcia Explica',
          replyToText: 'Just uploaded a new TelaFio video on open café Wi-Fi portals.',
          text: `On it! Also ${playerName}, did you see the #CheckThePixName thread trending on Pulso?`,
          linkText: 'pulso.example',
          linkUrl: 'https://pulso.example',
        },
      ],
    },
    {
      id: 'chat-atelie-free',
      characterId: 'ch-sertao-maker',
      contactName: 'Ateliê Veridia Stationery',
      contactSubtitle: 'Verified Business Account',
      contactHandle: '@atelieserido',
      avatarInitials: 'AS',
      avatarColor: '#92400E',
      messages: [
        {
          id: 'm-at-1',
          sender: 'Ateliê Veridia',
          senderCharacterId: 'ch-sertao-maker',
          timestamp: 'Yesterday',
          text: 'Hello! Your kraft notebook from the weekly run shipped with tracking code AT-4410-RN. Reach out here or on FeiraJá anytime.',
          linkText: 'ateliecaico.example',
          linkUrl: 'https://ateliecaico.example',
        },
      ],
    },
    {
      id: 'chat-cleide-followup',
      characterId: 'tia-cleide',
      contactName: 'Aunt Cleide',
      contactSubtitle: 'Family',
      avatarInitials: 'TC',
      avatarColor: '#9A3412',
      unlockConditionEventId: 'evt-chat-cleide-agradecimento',
      messages: [
        {
          id: 'm-cl-1',
          sender: 'Aunt Cleide',
          senderCharacterId: 'tia-cleide',
          timestamp: 'Now',
          text: 'Hi dear! Just wanted to thank you again for helping with that weird parcel alert. I even showed my neighbor how to check the real shopping app first!',
        },
      ],
    },
  ];
}

export function buildPersonalEmailsEn(playerName: string, playerHandle: string): SimulatedEmailItem[] {
  return [
    {
      id: 'em-boas-vindas',
      characterId: 'rafael-costa',
      fromName: 'Mesa Digital Center',
      fromAddress: 'system@mesadigital.example',
      toAddress: `${playerHandle.replace('@', '')}@caixa.example`,
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: `Personal session configured for ${playerName}`,
      timestamp: 'Today, 14:00',
      preview: 'Welcome to your free local desktop environment.',
      paragraphs: [
        `Hello ${playerName}. Your local profile (${playerHandle}) is ready to browse AchaTudo offline index, watch TelaFio channels, keep notes, and inspect local files.`,
        'Whenever you want to investigate an official campaign case, click "Cases" in the top bar or return to the main menu.',
      ],
      ctaButton: {
        label: 'Open Folha da Rede',
        targetUrl: 'https://folhadarede.example',
      },
    },
    {
      id: 'em-digest-telafio',
      characterId: 'ch-oficina-caico',
      fromName: 'TelaFio Weekly',
      fromAddress: 'digest@telafio.example',
      toAddress: `${playerHandle.replace('@', '')}@caixa.example`,
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Weekly picks in Tech, Gaming & Maker',
      timestamp: 'Yesterday, 20:15',
      preview: 'Fresh uploads from Oficina Veridia Tech, Zero Delay, and Sertão Maker.',
      paragraphs: [
        'We curated recent uploads covering laptop thermal maintenance, retro pixel-art gaming, classroom robotics, and quiet late-night study soundscapes.',
      ],
    },
    {
      id: 'em-newsletter-alerta',
      characterId: 'ch-ponto-digital',
      fromName: 'Folha da Rede Bulletin',
      fromAddress: 'edition@folhadarede.example',
      toAddress: `${playerHandle.replace('@', '')}@caixa.example`,
      spfStatus: 'PASS',
      dkimStatus: 'PASS',
      subject: 'Special Edition: Spike in fake held-parcel links',
      timestamp: 'Now',
      preview: 'Read the quick guide and newly uploaded TelaFio breakdown.',
      unlockConditionEventId: 'evt-email-boletim-extra',
      paragraphs: [
        `Hello ${playerName}. We just published an updated briefing on urgent texts mimicking held customs packages.`,
        'Always verify order numbers inside the real merchant app before taking action.',
      ],
      ctaButton: {
        label: 'Read report on Folha da Rede',
        targetUrl: 'https://folhadarede.example',
      },
    },
  ];
}

export function buildPersonalSocialEn(
  playerName: string,
  playerHandle: string,
  playerBio: string,
  playerAvatar?: string | null
): SimulatedSocialProfile[] {
  const initials =
    playerName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() ?? '')
      .join('') || 'AL';

  return [
    {
      id: 'social-player-self',
      characterId: 'rafael-costa',
      displayName: playerName,
      handle: playerHandle,
      verifiedBadge: false,
      bio: playerBio || 'Exploring news, tech, and digital verification.',
      accountCreated: 'Active local account',
      followers: '128',
      following: '94',
      location: 'Brazil',
      websiteUrl: 'https://pedrogabriel.example',
      avatarImage: playerAvatar ?? undefined,
      avatarInitials: initials,
      posts: [
        {
          id: 'sp-self-1',
          timestamp: 'Today',
          caption:
            'Tidying up browser bookmarks and sorting solid tech and music channels for late-night desk work.',
          likes: 14,
          commentsCount: 2,
          comments: [
            {
              id: 'c-s1',
              characterId: 'natan-rocha',
              author: 'Natan Rocha',
              handle: '@natan.support',
              text: 'Nice! Bookmark Open Hardware Forum if you want solid repair and check threads.',
            },
          ],
        },
        {
          id: 'sp-serido-maker',
          timestamp: '2 hours ago',
          caption:
            'Wrapped up testing our salvaged-part line-follower rover in the school lab. Full build log is up on TelaFio!',
          likes: 86,
          commentsCount: 1,
          comments: [
            {
              id: 'c-s2',
              characterId: 'ch-sertao-maker',
              author: 'Sertão Maker',
              handle: '@sertaomaker',
              text: 'Huge thanks to everyone sharing sensor tuning tips!',
            },
          ],
        },
        {
          id: 'sp-case-consequence',
          timestamp: 'Just now',
          caption:
            'Habit picked up this week: never confirm a Pix transfer before calmly reading the full recipient name on screen.',
          likes: 43,
          commentsCount: 1,
          unlockConditionEventId: 'evt-social-dica-pix',
          comments: [
            {
              id: 'c-s3',
              characterId: 'ch-lucia-explica',
              author: 'Lúcia Explica',
              handle: '@luciaexplica',
              text: 'That one habit alone clears up over half the questions sent to my channel.',
            },
          ],
        },
      ],
    },
  ];
}

export const DEVELOPER_PROFILE_EN = {
  location: 'Veridia, Rio Grande do Norte — Brazil',
  roleSummary:
    'Brazilian IT student and programming enthusiast graduating in IT Maintenance & Support at EETIJA, Veridia (2024–2026).',
  shortBio:
    'I build independent web projects focused on clarity, accessibility, and practical learning. In "Would You Click?" (Você Clicaria?), my goal was turning everyday Brazilian online situations into an engaging, calm investigation experience.',
  avatarSourceNote: 'Verified public portrait from official GitHub profile (@pedrogabriel18-dev).',
  recognition: {
    title: 'Maratona Tech 2026',
    detail:
      'Honorable Mention Finalist in the 2026 edition and project presenter at vocational and technology education events.',
  },
  education: {
    'edu-eetija': {
      title: 'Technical Course in IT Maintenance & Support',
      status: 'Graduating student',
    },
    'edu-robotics': {
      title: 'Educational Robotics Extension Project',
      status: 'Participant',
    },
    'edu-oop': {
      title: 'Introduction to Object-Oriented Programming (OOP)',
      status: 'Completed',
    },
    'edu-maker': {
      title: 'Introduction to Maker Culture',
      status: 'Completed',
    },
  } as Record<string, { title: string; status: string }>,
  projects: {
    'repo-library-hub': 'Modern, accessible web platform for library management.',
    'repo-gerador-militar': 'Interactive web app generating stylized military codenames.',
    'repo-ecoserido': 'Web project spotlighting environmental awareness across the Veridia region.',
    'repo-kairon': 'Concept showcase website for a technology initiative.',
  } as Record<string, string>,
  links: {
    'link-email': { label: 'Contact Email' },
    'link-github': { label: 'GitHub' },
    'link-ig-dev': {
      label: 'Developer Instagram',
      note: 'Focused on code, projects, and tech studies.',
    },
    'link-ig-personal': {
      label: 'Personal Instagram',
      note: 'Personal account (not a technical portfolio).',
    },
  } as Record<string, { label: string; note?: string }>,
};
