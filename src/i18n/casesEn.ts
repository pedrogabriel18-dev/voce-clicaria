import { TUTORIAL_CASE_EN, TUTORIAL_CASE_ID } from '../data/tutorialCase';
import type { CaseBriefingStructured, CaseDefinition } from '../types/game';

export type CaseEnglishOverlay = {
  title: string;
  subtitle: string;
  categoryLabel: string;
  difficulty: string;
  briefing: string;
  protagonistNote: string;
  callerQuote: string;
  structuredBriefing?: CaseBriefingStructured;
  objectives?: Record<string, { title: string; description?: string }>;
  characters: Record<
    string,
    { name: string; role: string; personality: string; phoneVerificationNote?: string }
  >;
  evidences: Record<
    string,
    {
      title: string;
      summary: string;
      detailedObservation: string;
      sourceLabel: string;
      rawMetadata?: Array<{ label: string; value: string }>;
      reportExplanation: string;
    }
  >;
  domainRecords?: Record<
    string,
    {
      createdAtLabel: string;
      registrantName: string;
      sslNote: string;
      riskNotes: string[];
      trustNotes: string[];
    }
  >;
  identityRecords: Record<
    string,
    {
      entityName: string;
      summary: string;
      details: Array<{ label: string; value: string }>;
    }
  >;
  crossCheckRules: Record<string, { title: string; explanation: string }>;
  messages?: Record<
    string,
    {
      contactName: string;
      contactSubtitle: string;
      items: Record<string, { sender: string; text: string }>;
      replyChoices?: Record<
        string,
        { label: string; responseSender?: string; responseText: string }
      >;
    }
  >;
  phoneNotifications?: Record<
    string,
    {
      appLabel: string;
      title: string;
      body: string;
      timestamp?: string;
      senderMeta?: string;
    }
  >;
  emails?: Record<
    string,
    {
      fromName: string;
      subject: string;
      timestamp: string;
      preview: string;
      paragraphs: string[];
      bodyEvidenceMatchTexts?: Record<string, string>;
      ctaLabel?: string;
    }
  >;
  browser?: {
    bookmarks: Array<{ url: string; label: string }>;
    searchIndex?: Record<string, { title: string; snippet: string }>;
    pages: Record<
      string,
      {
        title: string;
        siteName: string;
        navLinks?: string[];
        bannerText?: string;
        heroTitle: string;
        heroSubtitle: string;
        priceInfo?: { discountLabel: string };
        urgencyNotice?: { text: string };
        paymentMethods?: {
          methods: string[];
          beneficiaryName: string;
          beneficiaryDoc: string;
          note: string;
        };
        reviews?: Record<string, { date: string; comment: string }>;
        sections: Record<string, { heading: string; body: string; ctaLabel?: string }>;
        footerLegal: { companyName: string; cnpj: string; address: string };
      }
    >;
  };
  social?: Record<
    string,
    {
      displayName: string;
      bio: string;
      accountCreated: string;
      followers: string;
      posts: Record<
        string,
        {
          timestamp: string;
          caption: string;
          comments: Record<string, { text: string }>;
        }
      >;
    }
  >;
  records?: Record<
    string,
    {
      title: string;
      subtitle: string;
      date: string;
      statusLabel: string;
      details: string;
    }
  >;
  files?: Record<
    string,
    {
      filename?: string;
      modifiedLabel: string;
      preview: string;
      content: string;
      inspectLabel?: string;
    }
  >;
  videos?: Record<
    string,
    {
      title: string;
      channelBio: string;
      publishedLabel: string;
      description: string;
      inspectLabel?: string;
      scenes: Record<string, { headline: string; subline: string; caption: string }>;
      comments: Record<string, { timestampLabel: string; text: string }>;
    }
  >;
  verdictOptions: Record<string, { label: string; description: string }>;
  reasoningOptions: Record<string, string>;
  progressiveHints?: CaseDefinition['progressiveHints'];
  aftermath: CaseDefinition['aftermath'];
};

export const CASES_EN: Record<string, CaseEnglishOverlay> = {
  [TUTORIAL_CASE_ID]: TUTORIAL_CASE_EN,
  'case-01-oferta-imperdivel': {
    title: 'Too Good to Pass Up',
    subtitle: 'Flagship smartphone listed at 81% off in a flash countdown sale',
    categoryLabel: 'Fraudulent E-commerce',
    difficulty: 'Beginner',
    briefing:
      'Uncle Nelson received a forwarded link in his condo chat promising an Aura X15 Pro smartphone for a fraction of retail price. The storefront looks crisp — examine the details before he sends an instant Pix payment.',
    protagonistNote:
      'Every month someone in the family brings a "can’t-miss" link from the building chat. Today it’s Nelson. The site looks legit at a glance — time to inspect domain age, tax ID, and who actually receives the Pix.',
    callerQuote:
      '{player}! Look at this deal someone sent in our condo group: Aura X15 Pro dropped from R$ 6,499 to R$ 1,199 via Pix! The timer says only 9 minutes left. Should I click before it sells out?',
    structuredBriefing: {
      situation:
        'Uncle Nelson received a promo link in his condo chat offering an Aura X15 Pro at 81% off under a 9-minute countdown.',
      context:
        'The storefront looks clean and takes instant Pix, and Nelson wants to know before the timer expires whether it is safe to pay.',
      goal:
        'Verify the store’s legitimacy by comparing its domain, CNPJ, and payment recipient against the manufacturer’s official channels.',
      startingPoint:
        'Start in ZapVer to review Nelson’s message, then open the link in NavegaBR to inspect the offer page.',
    },
    objectives: {
      'c1-obj-url': {
        title: 'Inspect the advertised store URL and domain',
        description: 'Open the link from ZapVer or inspect aura-outlet-relampago.example in Verification Tools.',
      },
      'c1-obj-pix': {
        title: 'Check the Pix recipient and footer CNPJ',
        description: 'Inspect checkout payment details on the storefront or check the listed CNPJ.',
      },
      'c1-obj-cruzamento': {
        title: 'Cross-check clues or verify Aura Mobile’s official site',
        description: 'Compare the offer against auramobile.example or run a Cross-Check in Tools.',
      },
      'c1-obj-opt-reviews': {
        title: 'Examine buyer reviews on the store page',
        description: 'Look at timestamps and wording patterns in the customer comments below the listing.',
      },
      'c1-obj-opt-newsletter': {
        title: 'Check recent bulletins in CaixaPostal',
        description: 'See whether Aura Mobile sent any official product announcements to the inbox.',
      },
      'c1-obj-opt-phone': {
        title: 'Advise Uncle Nelson on mobile about who tested the store',
        description: 'Use a quick reply in mobile ZapVer to ask if anyone in the group actually received the phone.',
      },
    },
    characters: {
      nelson: {
        name: 'Uncle Nelson',
        role: 'Requester · Bargain-loving retiree',
        personality: 'Well-meaning, easily rattled by countdown timers.',
        phoneVerificationNote: 'Verified family contact saved in personal directory.',
      },
      fabricio: {
        name: 'Fabrício (Condo Group)',
        role: 'Forwarded the original link',
        personality: 'Always forwards deals without checking sources.',
        phoneVerificationNote: 'Neighbor from the building chat who often forwards promo chains without testing the store first.',
      },
    },
    evidences: {
      'c1-ev-url-outlet': {
        title: 'Newly registered promo domain',
        summary: 'Link points to aura-outlet-relampago.example, distinct from the manufacturer’s official portal.',
        detailedObservation:
          'The message uses artificial urgency ("LAST 4 UNITS") and routes to a separate domain registered through FastDomain Registry just 4 days ago.',
        sourceLabel: 'ZapVer · Uncle Nelson',
        rawMetadata: [
          { label: 'Displayed URL', value: 'https://aura-outlet-relampago.example/x15-pro' },
          { label: 'Registrar', value: 'FastDomain Registry (Internal note #FD-01)' },
          { label: 'Origin', value: 'Frequently forwarded message' },
        ],
        reportExplanation:
          'The domain imitated the brand using hyphenated flash-sale keywords ("outlet-relampago") and was created only 4 days ago.',
      },
      'c1-ev-preco-desconto': {
        title: 'Extreme 81% Pix-only discount',
        summary: 'Phone listed at R$ 1,199.00 vs official retail price of R$ 5,899.00.',
        detailedObservation:
          'An 81% markdown on a recent flagship device is financially impossible even on clearance. Credit cards are blocked to force an irreversible instant Pix transfer.',
        sourceLabel: 'NavegaBR · Aura Outlet Store',
        rawMetadata: [
          { label: 'Listed Price', value: 'R$ 1,199.00 (Pix only)' },
          { label: 'Retail MSRP', value: 'R$ 6,499.00' },
        ],
        reportExplanation:
          'Far-below-cost pricing paired with instant-transfer-only checkout removes buyer chargeback protection.',
      },
      'c1-ev-pix-divergente': {
        title: 'Pix recipient mismatches electronics store',
        summary: 'Checkout sends funds to "J. Kleber Comércio de Bebidas ME" (a beverage shop) instead of an electronics retailer.',
        detailedObservation:
          'While the storefront claims to be "Aura Outlet Brasil Ltda", the Pix tax ID belongs to a recently opened beverage vendor.',
        sourceLabel: 'NavegaBR · Pix Checkout',
        rawMetadata: [
          { label: 'Beneficiary', value: 'J. Kleber Comércio de Bebidas ME' },
          { label: 'Checkout CNPJ', value: '48.291.004/0001-19' },
          { label: 'Footer CNPJ', value: '31.884.210/0001-55' },
        ],
        reportExplanation:
          'Direct mismatch between store branding, footer registration, and the actual payment recipient.',
      },
      'c1-ev-newsletter-oficial': {
        title: 'Official Aura Mobile bulletin',
        summary: 'Authentic manufacturer email confirms R$ 5,899 price and warns against fake outlets.',
        detailedObservation:
          'Your inbox holds a prior newsletter from auramobile.example confirming that X15 Pro units are sold exclusively on their official portal and authorized retailers.',
        sourceLabel: 'CaixaPostal · Aura Mobile Official',
        rawMetadata: [
          { label: 'Official Sender', value: 'novidades@auramobile.example' },
          { label: 'SPF / DKIM', value: 'PASS / PASS' },
        ],
        reportExplanation:
          'Cross-referencing the official brand newsletter immediately exposes the counterfeit domain and pricing.',
      },
      'c1-ev-reviews-fabricados': {
        title: 'Batch-posted identical-date reviews',
        summary: 'All 5-star reviews were posted today within 2-minute intervals.',
        detailedObservation:
          'Testimonials repeat generic phrasing and one even slipped through with absurd placeholder copy: "Bought yesterday and it arrived in my dream, 10/10."',
        sourceLabel: 'NavegaBR · Customer Reviews',
        rawMetadata: [
          { label: 'Timing Pattern', value: '5 reviews in 10 minutes' },
          { label: 'Review #4', value: '"Arrived in my dream, 10/10"' },
        ],
        reportExplanation:
          'Scripted fake reviews cluster around the same timestamp with unnatural wording to fabricate trust.',
      },
      'c1-ev-design-limpo': {
        title: 'Polished layout and HTTPS padlock',
        summary: 'The storefront uses modern design, studio photos, and a valid TLS certificate.',
        detailedObservation:
          'Many shoppers mistake an HTTPS padlock and clean template for legitimacy. The padlock only encrypts transit — scammers get free certificates too.',
        sourceLabel: 'NavegaBR · Address Bar',
        rawMetadata: [
          { label: 'Connection', value: 'HTTPS (Basic DV cert)' },
          { label: 'Layout', value: 'Modern retail template' },
        ],
        reportExplanation:
          'Clean UI and an HTTPS padlock only confirm encrypted transit, never merchant integrity.',
      },
    },
    domainRecords: {
      'aura-outlet-relampago.example': {
        createdAtLabel: 'Nov 22, 2026 (4 days ago)',
        registrantName: 'Privacy Shielded (Hidden owner)',
        sslNote: 'Automated 90-day DV certificate (does not verify company identity).',
        riskNotes: [
          'Newly created domain (4 days old) clashes with "Trusted since 2019" claim.',
          'Combines brand name with urgency buzzwords ("outlet-relampago").',
          'Registered via FastDomain Registry with hidden registrant.',
        ],
        trustNotes: [],
      },
      'auramobile.example': {
        createdAtLabel: 'Jan 18, 2021 (~5 years ago)',
        registrantName: 'Aura Mobile Tecnologia S.A.',
        sslNote: 'Organization-validated certificate for Aura Mobile Tecnologia S.A.',
        riskNotes: [],
        trustNotes: [
          'Established domain over 5 years old.',
          'Public registrant matches the official manufacturer.',
        ],
      },
    },
    identityRecords: {
      '48291004000119': {
        entityName: 'J. Kleber Comércio de Bebidas ME',
        summary: 'Active registration, but categorized under retail beverages with zero ties to electronics.',
        details: [
          { label: 'Legal Name', value: 'J. Kleber Comércio de Bebidas ME' },
          { label: 'Primary Activity', value: 'Retail beverage trade' },
          { label: 'Opened', value: 'Sep 14, 2026' },
        ],
      },
      '31884210000155': {
        entityName: 'Aura Outlet Brasil Ltda (Footer)',
        summary: 'Tax ID shown in footer has no active matching business record.',
        details: [
          { label: 'Status', value: 'Mismatched / Front number in footer' },
          { label: 'Note', value: 'Does not match Pix checkout beneficiary.' },
        ],
      },
    },
    crossCheckRules: {
      'c1-cc-pix-cnpj': {
        title: 'Contradiction: Brand vs Domain vs Recipient',
        explanation:
          'The site impersonates an Aura Mobile outlet on a 4-day-old domain while routing Pix payments to a newly opened beverage vendor.',
      },
      'c1-cc-preco-oficial': {
        title: 'Contradicts Official Manufacturer Price',
        explanation:
          'Aura Mobile’s official newsletter confirms the R$ 5,899 price and warns that "outlet" domains are unauthorized.',
      },
    },
    messages: {
      'chat-nelson-c1': {
        contactName: 'Uncle Nelson',
        contactSubtitle: 'Online · Family',
        items: {
          m1: {
            sender: 'Uncle Nelson',
            text: '{player}, since you check this stuff all the time, can you take a quick look at this link?',
          },
          m2: {
            sender: 'Uncle Nelson',
            text: 'AURA MOBILE CLEARANCE! Aura X15 Pro 256GB from R$ 6,499 for just R$ 1,199 via Pix! Last 4 units with free shipping today:',
          },
          m3: {
            sender: 'Uncle Nelson',
            text: 'Fabrício dropped it in the condo chat saying his cousin almost bought one. Site looks super clean — I was about to open my banking app!',
          },
        },
        replyChoices: {
          'c1-reply-hold-pix': {
            label: 'Hold the Pix! Did anyone in the group actually receive the phone?',
            responseSender: 'Uncle Nelson',
            responseText:
              'Asked in the group right now and Fabrício admitted he just forwarded the chain — nobody bought one or checked the store address!',
          },
        },
      },
      'chat-bia-c1': {
        contactName: 'Bia Martins',
        contactSubtitle: 'Colleague · Consumer Safety',
        items: {
          m4: {
            sender: 'Bia Martins',
            text: '{player}, if anyone brings a wild Aura Mobile promo today, their official newsletter hit my inbox earlier. Worth comparing there first.',
          },
        },
      },
    },
    phoneNotifications: {
      'c1-notif-promo': {
        appLabel: 'SMS · +30118',
        title: 'FINAL MINUTES: Aura X15 Pro for R$ 1,199 via Pix',
        body: 'Flash clearance ends in 9 min at aura-outlet-relampago.example/x15-pro. Claim now!',
        timestamp: '14:01',
        senderMeta: '+30118 · Bulk promo sender',
      },
      'c1-notif-grupo': {
        appLabel: 'ZapVer · Uncle Nelson',
        title: 'Link forwarded from condo group',
        body: 'Uncle Nelson asked whether he can confirm the Pix transfer before the countdown hits zero.',
        timestamp: '14:03',
      },
    },
    emails: {
      'email-aura-oficial': {
        fromName: 'Aura Mobile Brazil',
        subject: 'Customer Notice: Official X15 pricing and authorized channels',
        timestamp: 'Today · 09:15',
        preview: 'Please note the Aura X15 Pro (256GB) retails at R$ 5,899.00...',
        paragraphs: [
          'Hello,',
          'With rising interest in the Aura X15 Pro lineup, we remind customers that our sole official portal is auramobile.example alongside authorized major retailers.',
          'The official single-payment price for the 256GB edition is R$ 5,899.00. We do not run "outlet-relampago" domains or accept Pix transfers to third-party individuals.',
        ],
        ctaLabel: 'Open Official Portal',
      },
    },
    browser: {
      bookmarks: [
        { url: 'https://achatudo.example', label: 'AchaTudo Search' },
        { url: 'https://aura-outlet-relampago.example/x15-pro', label: 'Aura Outlet (Link)' },
        { url: 'https://auramobile.example/oficial', label: 'Aura Mobile Official' },
      ],
      searchIndex: {
        's1-oficial': {
          title: 'Aura Mobile Brazil — Official Store & Portal',
          snippet: 'Official X15 Pro lineup at R$ 5,899.00. Consumer alert against fake "outlet" domains.',
        },
        's1-outlet': {
          title: 'Aura X15 Pro · Flash Sale 81% OFF',
          snippet: 'Today-only clearance at R$ 1,199 via Pix! Last units left in cart.',
        },
        's1-ad-gta': {
          title: 'SPONSORED · "Get Rich Before Lunch" Course (100% Guaranteed)',
          snippet: 'Turn R$ 50 into R$ 50,000 clicking random web links. (Satirical ad blocked by local filter)',
        },
      },
      pages: {
        'https://aura-outlet-relampago.example/x15-pro': {
          title: 'Aura X15 Pro · Flash Sale 81% OFF',
          siteName: 'Aura Outlet Brasil',
          navLinks: ['Today’s Deals', 'Last Units', 'Express Tracking'],
          bannerText: 'FREE NATIONWIDE SHIPPING · LIMITED STOCK · TODAY ONLY',
          heroTitle: 'Aura X15 Pro 256GB Titanium',
          heroSubtitle: 'Triple 108MP camera, 120Hz OLED display, and national factory warranty.',
          priceInfo: { discountLabel: '81% OFF exclusive on Pix' },
          urgencyNotice: { text: 'Offer ends in 08:47 · 31 people viewing this item right now.' },
          paymentMethods: {
            methods: ['Instant Pix (Only option available today)'],
            beneficiaryName: 'J. Kleber Comércio de Bebidas ME',
            beneficiaryDoc: 'CNPJ 48.291.004/0001-19',
            note: 'Credit card checkout temporarily under maintenance. Pay via Pix to reserve.',
          },
          reviews: {
            'rev-1': { date: 'Today · 13:10', comment: 'Amazing phone, arrived super fast highly recommend!!' },
            'rev-2': { date: 'Today · 13:12', comment: 'Very good fair price guaranteed delivery 10/10.' },
            'rev-3': { date: 'Today · 13:14', comment: 'Bought yesterday and it already arrived in my dream, 10/10.' },
          },
          sections: {
            'sec-garantia': {
              heading: 'About This Store',
              body: 'Trusted since 2019 delivering electronics at the lowest prices across Brazil.',
            },
          },
          footerLegal: {
            companyName: 'Aura Outlet Brasil Ltda',
            cnpj: 'CNPJ 31.884.210/0001-55',
            address: 'Av. Central Fictícia, 400 · Veridia, Cascadia',
          },
        },
        'https://auramobile.example/oficial': {
          title: 'Aura Mobile Brazil — Official Channel',
          siteName: 'Aura Mobile',
          navLinks: ['Smartphones', 'Authorized Retailers', 'Support'],
          heroTitle: 'Aura X15 Pro 256GB — Official Store',
          heroSubtitle: 'Official distribution with invoice and up to 12 interest-free installments.',
          priceInfo: { discountLabel: '9% upfront or 12x R$ 491.58' },
          sections: {
            'sec-alerta': {
              heading: 'Consumer Security Notice',
              body: 'Beware of discounts over 50% on domains outside auramobile.example. We never request Pix payments to unrelated third parties.',
            },
          },
          footerLegal: {
            companyName: 'Aura Mobile Tecnologia S.A.',
            cnpj: 'CNPJ 10.222.333/0001-44',
            address: 'Alameda das Inovações, 1200 · Campinas/SP',
          },
        },
      },
    },
    verdictOptions: {
      'v-fraud': {
        label: 'Confirmed Fraud (Fake Storefront)',
        description: 'Tell Uncle Nelson to cancel the Pix transfer and block the link.',
      },
      'v-legit': {
        label: 'Legitimate Offer',
        description: 'Confirm the promotion is real and clear the purchase.',
      },
      'v-inconclusive': {
        label: 'Inconclusive',
        description: 'Insufficient evidence to clear or reject this storefront.',
      },
    },
    reasoningOptions: {
      'r-combo':
        'Combination of 4-day domain age, impossible pricing, unrelated beverage company on Pix checkout, and official brand contradiction.',
      'r-discount-only': 'Any steep online discount is automatically a scam.',
      'r-https': 'The storefront had an HTTPS padlock, so it was impossible to be certain.',
    },
    progressiveHints: {
      targetApp: 'browser',
      level1:
        'Before Uncle Nelson’s countdown hits zero, open the store from ZapVer or NavegaBR and peek at the address bar up top and who actually receives the Pix down below.',
      level2:
        'Test the promo domain in the Domain Analyzer and run the Pix recipient’s CNPJ in Identity Check. Also check CaixaPostal Email to compare against the brand’s official price.',
      level3:
        'If a supposed official brand outlet launched four days ago and routes Pix payments to a beverage shop, does the story hold up or fall apart?',
    },
    aftermath: {
      correctTitle: 'Pix stopped just in time!',
      correctNarrative:
        'Uncle Nelson closed the tab before confirming the transfer and warned the whole building chat. You noted FastDomain Registry in your notebook — sensing this wouldn’t be the last time you saw that name.',
      incorrectTitle: 'R$ 1,199 lost via instant Pix...',
      incorrectNarrative:
        'Trusting the slick layout and ticking clock, Uncle Nelson paid "J. Kleber Comércio de Bebidas". Two days later the site vanished and no phone ever shipped.',
      keyTakeaways: [
        'Clean design and an HTTPS padlock never prove merchant honesty — they only encrypt traffic.',
        'Combining multiple contradictions (domain age + mismatched Pix beneficiary + unrealistic price) builds a solid conclusion.',
        'Checking the manufacturer’s official website settles suspicious flash-sale doubts within seconds.',
      ],
    },
  },

  'case-02-entrega-pendente': {
    title: 'Package Held at Sorting',
    subtitle: 'Urgent clearance fee for an order that may have already arrived',
    categoryLabel: 'Fake Delivery Fee',
    difficulty: 'Beginner',
    briefing:
      'Bia Martins received an urgent email saying parcel BR-9041-XP is stuck at sorting and will be returned unless she pays R$ 34.90 within two hours. Cross-check the email against her real order log.',
    protagonistNote:
      'Bia asked me because she actually bought books last week. Delivery scams rely on blasting thousands until they hit someone waiting for a box. Let’s check tracking codes and headers.',
    callerQuote:
      '{player}, I got this alert saying my parcel is held at sorting and needs R$ 34.90 to release. I really did order books last week — could it be that box?',
    structuredBriefing: {
      situation:
        'Bia Martins received an email charging R$ 34.90 within two hours to release a parcel under tracking code BR-9041-XP.',
      context:
        'Because she ordered books online last week, she is unsure whether this charge belongs to her actual shipment.',
      goal:
        'Check email technical headers, the cited tracking code, and Bia’s real order log to verify where the request originated.',
      startingPoint:
        'Start in CaixaPostal by examining the sender address and header details on the delivery notice.',
    },
    objectives: {
      'c2-obj-header': {
        title: 'Inspect the technical headers of the delivery email',
        description: 'Open full email headers in CaixaPostal or check suporte@logistica-expressa-aviso.example in Identity.',
      },
      'c2-obj-historico': {
        title: 'Check Bia’s real order history in ConsultaLocal',
        description: 'Compare code BR-9041-XP against her recorded book order and delivery status.',
      },
      'c2-obj-dominio': {
        title: 'Check the tracking portal domain',
        description: 'Look up rastreio-logistica-br.example in Verification Tools.',
      },
      'c2-obj-opt-politica': {
        title: 'Review official domestic shipping guidelines',
        description: 'Read the postal policy note in ConsultaLocal regarding fees on domestic orders.',
      },
      'c2-obj-opt-portaria': {
        title: 'Check the building desk alert and reply to Bia on mobile',
        description: 'Compare the fee SMS against the front-desk notice in Notifications or ask in ZapVer about yesterday’s box.',
      },
      'c2-obj-opt-cc': {
        title: 'Run an evidence Cross-Check',
        description: 'Compare the claimed tracking ID against her order history or email headers.',
      },
    },
    characters: {
      bia: {
        name: 'Bia Martins',
        role: 'Requester · Content Analyst',
        personality: 'Organized and keeps receipts, but thrown off by the coincidence of ordering books.',
        phoneVerificationNote: 'Verified contact · Last real parcel delivered yesterday via Transportadora Sul (TS-77412-BR).',
      },
    },
    evidences: {
      'c2-ev-header-email': {
        title: 'Spoofed sender & mismatched Return-Path',
        summary: 'Claims to be "Express Logistics" yet shows Return-Path promo-cloud99.example and SPF FAIL.',
        detailedObservation:
          'Expanding technical headers reveals the sender domain is logistica-expressa-aviso.example while bounce routing points to bulk mailer promo-cloud99.example.',
        sourceLabel: 'CaixaPostal · Header',
        rawMetadata: [
          { label: 'From', value: 'suporte@logistica-expressa-aviso.example' },
          { label: 'Return-Path', value: 'bounce@promo-cloud99.example' },
          { label: 'SPF / DKIM', value: 'FAIL / NONE' },
        ],
        reportExplanation:
          'Failed SPF/DKIM authentication and bait domain suffixes ("-aviso") point to mass phishing.',
      },
      'c2-ev-codigo-retido': {
        title: 'Unmatched tracking ID BR-9041-XP',
        summary: 'Demands R$ 34.90 via Pix citing generic tracking ID BR-9041-XP.',
        detailedObservation:
          'The message omits merchant name, parcel contents, or street address, relying on a generic tracking string.',
        sourceLabel: 'CaixaPostal · Message Body',
        rawMetadata: [
          { label: 'Cited Code', value: 'BR-9041-XP' },
          { label: 'Requested Fee', value: 'R$ 34.90 (2h limit)' },
        ],
        reportExplanation:
          'Mass delivery scams avoid specific store names because they bet on coincidence.',
      },
      'c2-ev-historico-real': {
        title: 'Real order #LIV-330 already delivered yesterday',
        summary: 'Bia’s records show her sole recent purchase shipped via Transportadora Sul (TS-77412-BR).',
        detailedObservation:
          'Local records confirm the Livraria Horizonte parcel arrived yesterday at 16:40 under TS-77412-BR — with zero pending deliveries.',
        sourceLabel: 'ConsultaLocal · My Orders',
        rawMetadata: [
          { label: 'Real Order', value: '#LIV-330 · Livraria Horizonte' },
          { label: 'Real Tracking', value: 'TS-77412-BR (Transportadora Sul)' },
          { label: 'Status', value: 'Delivered yesterday at 16:40' },
        ],
        reportExplanation:
          'Checking her real order log immediately proves the tracking ID, carrier, and status contradict the email.',
      },
      'c2-ev-portal-falso': {
        title: 'Fake tracking portal accepts any input',
        summary: 'rastreio-logistica-br.example flags everything as "held" and asks for Pix.',
        detailedObservation:
          'Registered 2 days ago via CloudAlias and routes straight to a Pix payment for Veloce / Intermediações Sul.',
        sourceLabel: 'NavegaBR · Tracking Portal',
        rawMetadata: [
          { label: 'Domain', value: 'rastreio-logistica-br.example' },
          { label: 'Payment', value: 'Admin Pix fee R$ 34.90' },
        ],
        reportExplanation:
          'Fake courier portals hardcode "customs/sorting hold" screens to collect bogus fees.',
      },
      'c2-ev-politica-oficial': {
        title: 'Official domestic shipping rules',
        summary: 'Domestic shipments between Brazilian states never charge clearance fees.',
        detailedObservation:
          'Transportadora Sul and postal guidelines confirm domestic packages never require email Pix links for release.',
        sourceLabel: 'ConsultaLocal · Postal Policy',
        reportExplanation:
          'Knowing baseline domestic delivery rules exposes impossible "sorting release" charges.',
      },
    },
    domainRecords: {
      'rastreio-logistica-br.example': {
        createdAtLabel: 'Nov 24, 2026 (2 days ago)',
        registrantName: 'Privacy Enabled',
        sslNote: 'Newly issued basic certificate.',
        riskNotes: [
          'Domain registered just 48 hours ago.',
          'Zero affiliation with licensed carriers.',
        ],
        trustNotes: [],
      },
    },
    identityRecords: {
      'suporte@logistica-expressa-aviso.example': {
        entityName: 'Unauthenticated Sender (promo-cloud99.example)',
        summary: 'SPF FAIL and relay server unrelated to any logistics company.',
        details: [
          { label: 'Sender Domain', value: 'logistica-expressa-aviso.example' },
          { label: 'Return-Path', value: 'bounce@promo-cloud99.example' },
          { label: 'SPF Check', value: 'FAIL (Unauthorized IP)' },
          { label: 'DKIM', value: 'NONE (Unsigned)' },
        ],
      },
    },
    crossCheckRules: {
      'c2-cc-codigo-historico': {
        title: 'Contradiction: Fee Code vs Real Order History',
        explanation:
          'The email demands a fee for BR-9041-XP, yet Bia’s only purchase (#LIV-330) carried tracking TS-77412-BR and is already delivered.',
      },
      'c2-cc-header-portal': {
        title: 'Mass Mailer Relay + 2-Day-Old Domain',
        explanation:
          'An SPF-FAIL email from a bulk relay links directly to a 48-hour-old tracking clone.',
      },
    },
    messages: {
      'chat-bia-c2': {
        contactName: 'Bia Martins',
        contactSubtitle: 'Colleague · Online',
        items: {
          'c2-m1': {
            sender: 'Bia Martins',
            text: '{player}, forwarded you an email I just got about a held delivery. Since I ordered books last week, I froze wondering if something got stuck.',
          },
          'c2-m2': {
            sender: 'Bia Martins',
            text: 'I left my order log open in ConsultaLocal so you can compare. Honestly I didn’t even open the box the doorman took last night!',
          },
        },
        replyChoices: {
          'c2-reply-portaria': {
            label: 'Check the front-desk box label — does it match TS-77412-BR?',
            responseSender: 'Bia Martins',
            responseText:
              'Just checked the front-desk notice and the box label: Livraria Horizonte, tracking TS-77412-BR delivered yesterday at 16:40! There is no other package pending!',
          },
        },
      },
    },
    phoneNotifications: {
      'c2-notif-sms-taxa': {
        appLabel: 'SMS · +30120',
        title: 'Parcel BR-9041-XP held — clear within 2h',
        body: 'Pending R$ 34.90 fee to prevent return: rastreio-logistica-br.example/br-9041-xp',
        timestamp: '10:09',
        senderMeta: '+30120 · Automated dispatch without store name',
      },
      'c2-notif-portaria': {
        appLabel: 'Front Desk App · Block B',
        title: 'Parcel logged for Bia Martins (Yesterday 16:40)',
        body: 'Livraria Horizonte box · Tracking TS-77412-BR (Transportadora Sul) collected at reception.',
        timestamp: 'Yesterday · 16:40',
        senderMeta: 'Internal building reception log · Physical record',
      },
    },
    emails: {
      'email-retencao': {
        fromName: 'Express Logistics Center',
        subject: 'URGENT: Parcel BR-9041-XP held — clear within 2 hours',
        timestamp: 'Today · 10:08',
        preview: 'Your parcel is currently held at National Sorting pending a release fee...',
        paragraphs: [
          'Dear recipient,',
          'Tracking object BR-9041-XP has been held at sorting due to an address mismatch and a pending operational fee of R$ 34.90.',
          'If regularization is not completed within 2 hours, the parcel will be returned to sender with an administrative fine.',
        ],
        ctaLabel: 'Release Delivery (R$ 34.90)',
      },
    },
    browser: {
      bookmarks: [
        { url: 'https://achatudo.example', label: 'AchaTudo Search' },
        { url: 'https://rastreio-logistica-br.example/br-9041-xp', label: 'Tracking Portal (Email)' },
      ],
      searchIndex: {
        's2-portal': {
          title: 'National Tracking · Object BR-9041-XP',
          snippet: 'Shipment status and operational release fee via Pix.',
        },
        's2-ad': {
          title: 'SPONSORED · Flash Broker "We Clear Even Credit Bureaus"',
          snippet: 'Never pay fees without talking to our imaginary consultants. (Satirical ad blocked)',
        },
      },
      pages: {
        'https://rastreio-logistica-br.example/br-9041-xp': {
          title: 'National Tracking · Object BR-9041-XP',
          siteName: 'Express Logistics Portal',
          navLinks: ['Track Parcel', 'Fees', 'Support'],
          bannerText: 'AUTOMATED ALERT · TIME REMAINING: 01:48:12',
          heroTitle: 'Object BR-9041-XP: Pending Clearance',
          heroSubtitle: 'Current stage: Held at National Hub · Balance due: R$ 34.90.',
          paymentMethods: {
            methods: ['Pix Copy & Paste (Instant release)'],
            beneficiaryName: 'Intermediações Digitais Sul LTDA (Veloce Pay)',
            beneficiaryDoc: 'Simulated Random Key #9921-AA',
            note: 'Delivery reschedules within 24 business hours after payment.',
          },
          sections: {
            'c2-sec-1': {
              heading: 'Tracking Timeline',
              body: 'Nov 24 08:10 Posted · Nov 25 19:22 In transit · Nov 26 09:50 Held pending operational fee.',
            },
          },
          footerLegal: {
            companyName: 'Central Logística Expressa',
            cnpj: 'CNPJ not disclosed',
            address: 'Online form support only',
          },
        },
      },
    },
    records: {
      'rec-pedido-livros': {
        title: 'Order #LIV-330 — Livraria Horizonte',
        subtitle: '2 tech books · Paid Nov 19, 2026 via Virtual Card',
        date: 'Delivered Nov 25, 2026 at 16:40',
        statusLabel: 'Delivered to lobby',
        details:
          'Carrier: Transportadora Sul (TS-77412-BR). Route: Curitiba/PR → Veridia, Cascadia. Zero other open orders in the past 30 days.',
      },
      'rec-politica-postal': {
        title: 'Domestic Parcel Guidelines',
        subtitle: 'Interstate domestic shipping rules in Brazil',
        date: 'Current reference',
        statusLabel: 'Official policy',
        details:
          'Domestic purchases shipped within Brazil do not undergo customs clearance and never demand Pix release fees via email links.',
      },
    },
    verdictOptions: {
      'v-fraud': {
        label: 'Fraud (Fake Delivery Fee)',
        description: 'Confirm both email and fee portal are bogus and tell Bia to ignore them.',
      },
      'v-legit': {
        label: 'Legitimate Fee',
        description: 'Confirm the charge is genuine and needed to release her books.',
      },
      'v-inconclusive': {
        label: 'Inconclusive',
        description: 'Not enough clues to determine the fee’s origin.',
      },
    },
    reasoningOptions: {
      'r-contradiction':
        'Her real order log shows a different delivered tracking code, the email failed SPF, and the fee domain is 2 days old.',
      'r-urgency': 'Any email with a 2-hour deadline is automatically impossible.',
      'r-coincidence': 'Since she actually bought books, it could be a separate split box.',
    },
    progressiveHints: {
      targetApp: 'email',
      level1:
        'Expand the full email headers in CaixaPostal and jot down the tracking code claimed (BR-9041-XP). Then peek into Local Records or Bia’s phone notifications.',
      level2:
        'Compare the charged tracking code against Bia’s real bookstore order in Local Records, and test the fee portal’s domain in Domain Analyzer.',
      level3:
        'When a "held parcel" notice gets the real tracking number wrong, fails SPF, and charges domestic Pix on a brand-new site, what is it really fishing for?',
    },
    aftermath: {
      correctTitle: 'Another ghost parcel exposed!',
      correctNarrative:
        'Bia checked the lobby and found her Livraria Horizonte box labeled TS-77412-BR. You flagged "Intermediações Digitais Sul / promo-cloud99" in your archive — patterns are starting to connect.',
      incorrectTitle: 'Paid a fee for a box already downstairs',
      incorrectNarrative:
        'Fearing she would lose her books, Bia sent R$ 34.90 — only for the doorman to tell her minutes later that her real box arrived yesterday.',
      keyTakeaways: [
        'Delivery scams bank on the statistical coincidence that someone is waiting for a parcel.',
        'Checking the original store order and tracking code settles doubts immediately.',
        'Email technical headers (SPF FAIL and mismatched Return-Path) expose spoofed senders.',
      ],
    },
  },

  'case-03-perfil-perfeito': {
    title: 'The Polished Profile',
    subtitle: 'Exclusive mentorship and articulate DMs from a suspiciously young account',
    categoryLabel: 'Impersonation & Social Engineering',
    difficulty: 'Intermediate',
    briefing:
      'An influential executive named Clara Mendes messaged junior designer Lucas Prado on ConectaBR, praising his portfolio and offering entry to a private investor roundtable — for a "symbolic" R$ 280 credential fee. Investigate the profile.',
    protagonistNote:
      'No broken grammar or sloppy links here. Real social engineering uses warmth and flattery. Lucas is inches from paying for that "VIP pass". Let’s check account age and Clara’s official site.',
    callerQuote:
      '{player}! Clara Mendes from Mendes Ventures DM’d me praising my work! Zero typos and 18k followers. She only asked for R$ 280 to issue a private event pass. Looks totally real, right?',
    structuredBriefing: {
      situation:
        'A profile named Clara Mendes messaged Lucas Prado on ConectaBR praising his portfolio and inviting him to a private meetup for a R$ 280 credential fee.',
      context:
        'The messages are polished and the account shows over 18k followers, leaving Lucas tempted to pay before tonight’s cutoff.',
      goal:
        'Verify whether the account genuinely belongs to Mendes Ventures by checking account history, engagement, and official channels.',
      startingPoint:
        'Start in ConectaBR to examine account creation age and posts on @clara.mendes.vc.',
    },
    objectives: {
      'c3-obj-conta': {
        title: 'Inspect the profile’s creation date and follower count',
        description: 'Check when @clara.mendes.vc was opened compared to its follower total.',
      },
      'c3-obj-site-oficial': {
        title: 'Check the official Mendes Ventures website',
        description: 'Visit mendesventures.example in NavegaBR to confirm Clara’s official handle and policies.',
      },
      'c3-obj-identidade': {
        title: 'Look up the social handles in Identity Lookup',
        description: 'Query @clara.mendes.vc or @claramendes.oficial under the Identity tab.',
      },
      'c3-obj-opt-dm': {
        title: 'Review the DM details in ZapVer',
        description: 'Check the payment link sent in Lucas’s chat or advise holding payment via mobile.',
      },
      'c3-obj-opt-cc': {
        title: 'Run a Cross-Check between profile and official portal',
        description: 'Use the Cross-Check panel to compare collected evidence.',
      },
    },
    characters: {
      lucas: {
        name: 'Lucas Prado',
        role: 'Requester · Junior Designer',
        personality: 'Talented, eager for recognition, vulnerable to praise from authority figures.',
        phoneVerificationNote: 'Verified contact · Friend of Bia Martins looking for freelance work and mentorship.',
      },
      clara_clone: {
        name: 'Clara Mendes (@clara.mendes.vc)',
        role: 'Supposed Investor & Mentor',
        personality: 'Polite, articulate, builds fast rapport paired with subtle exclusivity.',
        phoneVerificationNote: 'Profile created 19 days ago with no corporate phone or link to official mendesventures.example.',
      },
    },
    evidences: {
      'c3-ev-conta-recente': {
        title: '18.4k-follower account created 19 days ago',
        summary: 'Despite projecting a years-long track record, @clara.mendes.vc was opened this month.',
        detailedObservation:
          'Clone accounts buy followers in bulk to look established overnight, yet the account creation date exposes the facade.',
        sourceLabel: 'ConectaBR · Profile Header',
        rawMetadata: [
          { label: 'Handle', value: '@clara.mendes.vc' },
          { label: 'Account Created', value: 'Nov 07, 2026 (19 days ago)' },
          { label: 'Followers', value: '18,420 (anomalous spike)' },
        ],
        reportExplanation:
          'An established venture partner would not have an account opened under three weeks ago with 18k overnight followers.',
      },
      'c3-ev-comentarios-bot': {
        title: 'Lopsided engagement & bot comments',
        summary: '18k followers yet only 4 generic replies from blank accounts.',
        detailedObservation:
          'Office photos carry inflated likes while comments come from faceless accounts repeating "Inspiring!! Always winning".',
        sourceLabel: 'ConectaBR · Posts',
        rawMetadata: [
          { label: 'Genuine Replies', value: 'Near zero / generic' },
          { label: 'Pattern', value: 'Low organic engagement' },
        ],
        reportExplanation:
          'Wide gaps between follower count and authentic interaction signal purchased audiences.',
      },
      'c3-ev-site-clara-real': {
        title: 'Mendes Ventures official site lists a different @',
        summary: 'mendesventures.example confirms the real Clara uses @claramendes.oficial and warns of clones.',
        detailedObservation:
          'Clara Mendes’ corporate portal displays her sole verified handle (@claramendes.oficial) and warns against impersonators using her conference photos.',
        sourceLabel: 'NavegaBR · Mendes Ventures',
        rawMetadata: [
          { label: 'Official Handle', value: '@claramendes.oficial' },
          { label: 'Public Notice', value: 'We never charge DM fees for mentorship' },
        ],
        reportExplanation:
          'Checking the impersonated person’s real website immediately reveals the true handle.',
      },
      'c3-ev-engenharia-dm': {
        title: 'Targeted flattery followed by fast fee request',
        summary: 'DM builds fast rapport and asks for R$ 280 via external link before midnight.',
        detailedObservation:
          'Impeccable tone and tailored compliments lower suspicion while imposing a tight evening cutoff.',
        sourceLabel: 'ZapVer · Lucas & Clara DM',
        rawMetadata: [
          { label: 'Link Sent', value: 'https://clara-mendes-club.example/vip' },
          { label: 'Fee Requested', value: 'R$ 280.00 (Last-minute slot)' },
        ],
        reportExplanation:
          'Flawless grammar and courtesy do not prove authenticity when paired with urgent private fees.',
      },
      'c3-ev-foto-real': {
        title: 'Authentic portrait photograph',
        summary: 'The avatar is indeed a real photo of Clara Mendes — copied from a public talk.',
        detailedObservation:
          'Stolen conference photos make impersonations convincing, yet a real face in an avatar never proves who runs the keyboard.',
        sourceLabel: 'ConectaBR · Avatar',
        reportExplanation:
          'Public photos are trivial to copy; identity must be verified against official handles and domains.',
      },
    },
    domainRecords: {
      'clara-mendes-club.example': {
        createdAtLabel: 'Nov 15, 2026 (11 days ago)',
        registrantName: 'Privacy Shielded',
        sslNote: 'Basic certificate with zero organization validation.',
        riskNotes: [
          'Domain built 11 days ago solely to collect fake private club fees.',
          'Absent from Mendes Ventures official links.',
        ],
        trustNotes: [],
      },
      'mendesventures.example': {
        createdAtLabel: 'Nov 08, 2022 (4 years ago)',
        registrantName: 'Mendes Ventures Participações S.A.',
        sslNote: 'Organization-validated SSL certificate.',
        riskNotes: [],
        trustNotes: [
          'Corporate domain active for 4 years.',
          'Lists verifiable official social channels.',
        ],
      },
    },
    identityRecords: {
      '@clara.mendes.vc': {
        entityName: 'Profile @clara.mendes.vc (ConectaBR)',
        summary: '19-day-old unverified profile diverging from official company records.',
        details: [
          { label: 'Inspected Handle', value: '@clara.mendes.vc' },
          { label: 'Official Handle', value: '@claramendes.oficial' },
          { label: 'Account Age', value: '19 days' },
          { label: 'Follower Spike', value: 'Artificial surge within 48h' },
        ],
      },
      '@claramendes.oficial': {
        entityName: 'Clara Mendes — Mendes Ventures',
        summary: 'Official account linked directly from mendesventures.example.',
        details: [
          { label: 'Created', value: 'March 2021' },
          { label: 'Linked Domain', value: 'mendesventures.example' },
        ],
      },
    },
    crossCheckRules: {
      'c3-cc-handle-oficial': {
        title: 'Direct Conflict with Official Identity',
        explanation:
          'mendesventures.example proves Clara only uses @claramendes.oficial and warns against recent clones like @clara.mendes.vc.',
      },
      'c3-cc-dm-club': {
        title: 'Private Fee Violates Public Company Policy',
        explanation:
          'While the DM requests R$ 280 at clara-mendes-club.example, the real site states Clara never charges DM fees.',
      },
    },
    social: {
      'perfil-clara-clone': {
        displayName: 'Clara Mendes · Investor',
        bio: 'Partner at Mendes Ventures | Product Mentorship & Seed Funding | Private group 👇',
        accountCreated: 'Joined Nov 07, 2026 (19 days ago)',
        followers: '18.4k',
        posts: {
          'post-1': {
            timestamp: '3 days ago',
            caption:
              'Morning coffee at the studio reviewing emerging Brazilian design talent. Opening 5 final seats for our closed December roundtable!',
            comments: {
              'cm-1': { text: 'Inspiring!! Always winning 👏👏' },
              'cm-2': { text: 'Amazing work, congrats!! 🚀' },
            },
          },
          'post-2': {
            timestamp: '16 days ago',
            caption: 'Starting a new chapter here. Connect with me on this mentorship-focused account!',
            comments: {
              'cm-3': { text: 'So good!' },
            },
          },
        },
      },
    },
    messages: {
      'chat-lucas-c3': {
        contactName: 'Lucas Prado',
        contactSubtitle: 'Designer · Online',
        items: {
          'c3-m1': {
            sender: 'Lucas Prado',
            text: '{player}, Bia gave me your contact! Look at the chat Clara Mendes started with me. Sounds almost too good to be true, though maybe this is my big break?',
          },
          'c3-m2': {
            sender: 'Lucas Prado',
            text: '[Clara Mendes @clara.mendes.vc]: "Lucas, I track new designers and found your craft remarkably mature. Our private SP roundtable closes at 8 PM tonight — just confirm the symbolic R$ 280 pass below so I can hold your seat."',
          },
        },
        replyChoices: {
          'c3-reply-hold': {
            label: 'Don’t transfer R$ 280 yet — let’s verify her official @ handle on the website.',
            responseSender: 'Lucas Prado',
            responseText:
              'Got it! Holding my banking app right here. I’ll check mendesventures.example while you inspect her profile.',
          },
        },
      },
    },
    phoneNotifications: {
      'c3-notif-conecta': {
        appLabel: 'ConectaBR · DM Received',
        title: '@clara.mendes.vc · "Private roundtable invite (closes at 8 PM)"',
        body: '18.4k-follower account sent clara-mendes-club.example/vip link to Lucas Prado.',
        timestamp: '16:18',
        senderMeta: 'ConectaBR Mobile · Account created 19 days ago',
      },
      'c3-notif-lucas': {
        appLabel: 'ZapVer · Lucas Prado',
        title: 'Lucas is about to pay R$ 280 for the pass',
        body: 'Message Lucas in ZapVer or verify official portal mendesventures.example.',
        timestamp: '16:21',
      },
    },
    browser: {
      bookmarks: [
        { url: 'https://achatudo.example', label: 'AchaTudo Search' },
        { url: 'https://clara-mendes-club.example/vip', label: 'Private Club (DM Link)' },
        { url: 'https://mendesventures.example', label: 'Mendes Ventures Official' },
      ],
      searchIndex: {
        's3-mendes': {
          title: 'Mendes Ventures — Official Portal & Security Notice',
          snippet: 'Official portal for Clara Mendes. Handle: @claramendes.oficial. Warning on fake fee accounts.',
        },
        's3-club': {
          title: 'Clara Mendes Private Roundtable · VIP Credential',
          snippet: 'Symbolic R$ 280 credential fee for invited guests.',
        },
      },
      pages: {
        'https://clara-mendes-club.example/vip': {
          title: 'Clara Mendes Private Roundtable · Registration',
          siteName: 'Clara Mendes Club',
          navLinks: ['VIP Access', 'Guests'],
          heroTitle: 'Exclusive Pass · Winter Roundtable',
          heroSubtitle: 'Restricted access for guests personally invited by curation.',
          priceInfo: { discountLabel: 'Symbolic credential fee' },
          paymentMethods: {
            methods: ['Instant Pix'],
            beneficiaryName: 'CM Eventos Digitais Intermediação',
            beneficiaryDoc: 'Key #88410-club',
            note: 'Seat reserved upon payment receipt.',
          },
          sections: {
            'c3-s1': {
              heading: 'Invite Only',
              body: 'This portal serves professionals contacted exclusively via direct message.',
            },
          },
          footerLegal: {
            companyName: 'Clara Mendes Club',
            cnpj: 'Registration pending',
            address: 'Veridia, Cascadia',
          },
        },
        'https://mendesventures.example': {
          title: 'Mendes Ventures — Corporate Portal',
          siteName: 'Mendes Ventures',
          navLinks: ['Thesis', 'Portfolio', 'Notices'],
          heroTitle: 'Mendes Ventures · Investments & Product',
          heroSubtitle: 'Backing early-stage founders and product teams.',
          sections: {
            'c3-real-aviso': {
              heading: 'Impersonation Warning',
              body: 'Clara Mendes’ sole official ConectaBR handle is @claramendes.oficial. We NEVER charge credential fees, deposits, or mentorship payments via DM.',
            },
          },
          footerLegal: {
            companyName: 'Mendes Ventures Participações S.A.',
            cnpj: 'CNPJ 24.510.900/0001-12',
            address: 'Av. Faria Lima Fictícia, 2100 · Veridia, Cascadia',
          },
        },
      },
    },
    verdictOptions: {
      'v-fraud': {
        label: 'Fraud (Cloned Profile / Impersonation)',
        description: 'Warn Lucas the profile is fake and advise reporting it.',
      },
      'v-legit': {
        label: 'Legitimate Invitation',
        description: 'Confirm it is the real Clara Mendes and approve the fee.',
      },
      'v-inconclusive': {
        label: 'Inconclusive',
        description: 'Not enough clues to verify who runs the profile.',
      },
    },
    reasoningOptions: {
      'r-impersonation':
        '19-day-old account with bought followers, mismatched handle, and fee strictly denied by the real firm.',
      'r-no-typos': 'Since there were no spelling errors, it looked authentic except for the fee.',
      'r-followers': 'Having 18k followers usually guarantees an account is genuine.',
    },
    progressiveHints: {
      targetApp: 'social',
      level1:
        'Polished grammar can fool anyone: look at when @clara.mendes.vc was created in ConectaBR’s profile header and read the comments underneath.',
      level2:
        'Visit Mendes Ventures’ official website in NavegaBR to verify her real handle — and run both profiles through Identity Check.',
      level3:
        'If the official firm lists its only genuine handle and states it never charges entry fees over DM, does the flattery toward Lucas stay credible?',
    },
    aftermath: {
      correctTitle: 'Pride bruised, wallet safe!',
      correctNarrative:
        'Lucas felt a sting realizing the compliment wasn’t real, yet he sent his portfolio through Mendes Ventures’ genuine site — paying zero reais and reporting @clara.mendes.vc.',
      incorrectTitle: 'A very expensive compliment',
      incorrectNarrative:
        'Lucas paid R$ 280 for the VIP pass. Within an hour, the profile blocked him and deleted the club link.',
      keyTakeaways: [
        'Modern social engineering skips bad grammar and leans on politeness, prestige, and flattery.',
        'Follower counts can be bought; account age, reply quality, and official websites tell the truth.',
        'Real photographs are easy to steal and reuse on clone accounts.',
      ],
    },
  },

  'case-04-vaga-dos-sonhos': {
    title: 'Dream Job Offer',
    subtitle: 'Instant approval with zero interview, above-market pay, and a badge fee',
    categoryLabel: 'Employment Scam',
    difficulty: 'Intermediate',
    briefing:
      'Lucas Prado got a "direct pre-approval" offer for Junior QA Analyst at Nexus Labs Global: 4h/day remote work, R$ 8,500 pay, and a free laptop — provided he sends ID photos and R$ 149 for an onboarding badge kit.',
    protagonistNote:
      'Job scams cut deep because they prey on people trying to work, while harvesting ID docs to open mule bank accounts. Notice the registrar again: FastDomain. Let’s confirm.',
    callerQuote:
      '{player}! My luck finally turned!! Nexus Labs pre-approved me directly for R$ 8,500 part-time remote! I just need to send my ID and pay R$ 149 for the badge by 5 PM (they refund it on paycheck #1).',
    structuredBriefing: {
      situation:
        'Lucas Prado received a remote job pre-approval letter from Nexus Labs paying R$ 8,500 and requesting ID photos plus a R$ 149 badge fee.',
      context:
        'The recruiter set a 5 PM deadline and asked for national ID scans and payment confirmation right away.',
      goal:
        'Check whether the offer and hiring domain match Nexus Labs’ real recruiting channels before sending documents or money.',
      startingPoint:
        'Start in CaixaPostal by checking the sender domain and requirements inside the offer letter.',
    },
    objectives: {
      'c4-obj-dominio': {
        title: 'Look up the hiring domain cited in the email',
        description: 'Check nexuslabs-carreiras.example in the Domain tool.',
      },
      'c4-obj-taxa': {
        title: 'Inspect the kit fee and document request',
        description: 'Review the R$ 149 fee clause and requested ID scans inside CaixaPostal.',
      },
      'c4-obj-portal-real': {
        title: 'Check the official Nexus Labs careers page',
        description: 'Open nexuslabs.example/carreiras in NavegaBR to read official hiring rules.',
      },
      'c4-obj-opt-chat': {
        title: 'Test the recruiter by asking for a video call on ZapVer',
        description: 'Reply to Marcos V. on mobile asking for a video interview or confirmation from @nexuslabs.example.',
      },
      'c4-obj-opt-cc': {
        title: 'Cross-check official policy against the job offer',
        description: 'Run a Cross-Check in Verification Tools.',
      },
    },
    characters: {
      lucas: {
        name: 'Lucas Prado',
        role: 'Requester · Job Seeker',
        personality: 'Eager for a breakthrough remote role and wants to trust the offer.',
      },
      recruiter: {
        name: 'Marcos V. (Supposed HR)',
        role: 'External recruiter on ZapVer',
        personality: 'Rushed, dodges video calls, insists on a 5 PM cutoff.',
        phoneVerificationNote: 'Recently activated VoIP line with no link to Nexus Labs’ corporate switchboard in Florianópolis/SC.',
      },
    },
    evidences: {
      'c4-ev-remetente-carreiras': {
        title: 'Lookalike domain rh-selecao@nexuslabs-carreiras.example',
        summary: 'Email comes from outside nexuslabs.example with SPF SOFTFAIL.',
        detailedObservation:
          'Tech companies run hiring on their primary corporate domain — not on 6-day-old spin-offs at FastDomain Registry.',
        sourceLabel: 'CaixaPostal · HR Offer',
        rawMetadata: [
          { label: 'Sender', value: 'rh-selecao@nexuslabs-carreiras.example' },
          { label: 'SPF / DKIM', value: 'SOFTFAIL / NONE' },
        ],
        reportExplanation:
          'The sender domain is just 6 days old and impersonates the real brand.',
      },
      'c4-ev-taxa-kit': {
        title: 'Upfront R$ 149 badge fee + ID harvesting',
        summary: 'Demands upfront payment and front/back ID photos before any contract.',
        detailedObservation:
          'Reputable employers never charge candidates for badges or equipment. Sending ID scans also risks identity theft.',
        sourceLabel: 'CaixaPostal · Onboarding Clause',
        rawMetadata: [
          { label: 'Fee Required', value: 'R$ 149.00 (Promised refund)' },
          { label: 'Docs Requested', value: 'National ID, Tax ID, Proof of Address' },
        ],
        reportExplanation:
          'Combining refundable-fee promises with immediate document collection is a textbook job scam.',
      },
      'c4-ev-sem-entrevista': {
        title: 'Zero interview + anomalous pay',
        summary: 'R$ 8,500/month for 4h/day junior QA without a single screening call.',
        detailedObservation:
          'When Lucas asks about a video interview in chat, the recruiter deflects and stresses the 5 PM deadline.',
        sourceLabel: 'ZapVer · Marcos V.',
        rawMetadata: [
          { label: 'Schedule & Pay', value: '4h/day · R$ 8,500/mo' },
          { label: 'Interviews Held', value: 'None' },
        ],
        reportExplanation:
          'Outsized pay with zero real screening exploits urgency.',
      },
      'c4-ev-portal-nexus-real': {
        title: 'Official Nexus Labs careers page denies fees',
        summary: 'nexuslabs.example states hiring requires interviews and zero fees.',
        detailedObservation:
          'Visiting nexuslabs.example/carreiras reveals a public fraud notice explaining how genuine hiring works.',
        sourceLabel: 'NavegaBR · Nexus Labs Official',
        rawMetadata: [
          { label: 'Official Site', value: 'nexuslabs.example/carreiras' },
          { label: 'Policy', value: 'Zero candidate fees; emails strictly @nexuslabs.example' },
        ],
        reportExplanation:
          'Checking the company’s official careers portal exposes the fake recruiter at once.',
      },
      'c4-ev-foto-escritorio': {
        title: 'Generic coworking office photo',
        summary: 'The bogus portal uses sleek office stock photography to look credible.',
        detailedObservation:
          'Stock photos can be pasted onto any counterfeit page in seconds.',
        sourceLabel: 'NavegaBR · Vagas Nexus',
        reportExplanation:
          'Modern office imagery does not establish company affiliation.',
      },
    },
    domainRecords: {
      'nexuslabs-carreiras.example': {
        createdAtLabel: 'Nov 20, 2026 (6 days ago)',
        registrantName: 'Privacy Shielded',
        sslNote: 'Basic DV certificate.',
        riskNotes: [
          '6-day lookalike domain mimicking Nexus Labs.',
          'Same registrar (FastDomain Registry) tied to prior scams.',
        ],
        trustNotes: [],
      },
      'nexuslabs.example': {
        createdAtLabel: 'Sep 22, 2021 (5 years ago)',
        registrantName: 'Nexus Labs Tecnologia do Brasil Ltda',
        sslNote: 'Organization-validated certificate.',
        riskNotes: [],
        trustNotes: [
          'Established 5-year-old corporate domain.',
          'Transparent hiring guidelines published.',
        ],
      },
    },
    identityRecords: {
      'rh-selecao@nexuslabs-carreiras.example': {
        entityName: 'Unverified Sender',
        summary: 'Unauthorized domain with SPF SOFTFAIL and missing DKIM.',
        details: [
          { label: 'Domain', value: 'nexuslabs-carreiras.example' },
          { label: 'SPF', value: 'SOFTFAIL' },
          { label: 'DKIM', value: 'NONE' },
        ],
      },
    },
    crossCheckRules: {
      'c4-cc-taxa-oficial': {
        title: 'Onboarding Fee Contradicts Official Policy',
        explanation:
          'The offer charges R$ 149 for a badge kit while nexuslabs.example states candidates are never charged anything.',
      },
      'c4-cc-dominio-paralelo': {
        title: '6-Day Lookalike vs Official Domain',
        explanation:
          'Genuine hiring emails originate solely from @nexuslabs.example.',
      },
    },
    emails: {
      'email-vaga-nexus': {
        fromName: 'Nexus Labs Recruiting',
        subject: 'Congrats, Lucas! Instant Pre-Approval — Junior QA Remote',
        timestamp: 'Today · 13:12',
        preview: 'Your profile passed direct screening with no initial interview needed...',
        paragraphs: [
          'Hi Lucas,',
          'We are pleased to offer direct pre-approval for Junior QA Analyst (100% remote, flexible 4h/day schedule, R$ 8,500.00/mo + benefits).',
          'To finalize onboarding this week, send clear photos of your ID and pay the badge & laptop dispatch fee (R$ 149.00 — 100% refunded on your first paycheck).',
        ],
        bodyEvidenceMatchTexts: {
          'c4-ev-taxa-kit': 'R$ 149.00',
        },
        ctaLabel: 'Finish Onboarding by 5 PM',
      },
    },
    messages: {
      'chat-recruiter-c4': {
        contactName: 'Marcos V. (HR)',
        contactSubtitle: 'External contact',
        items: {
          'c4-m1': {
            sender: 'Marcos V. (HR)',
            text: 'Hi Lucas, saw the system flag. Leadership already approved your resume without needing a technical interview!',
          },
          'c4-m2': {
            sender: 'Lucas Prado',
            text: 'Really?? Don’t we do any video call first? And can’t the R$ 149 badge fee come out of payroll?',
          },
          'c4-m3': {
            sender: 'Marcos V. (HR)',
            text: 'Unfortunately the laptop courier requires paid clearance by 5 PM today or the slot moves to the next candidate. Just send your ID docs and receipt here!',
          },
        },
        replyChoices: {
          'c4-reply-videocall': {
            label: 'Can we hop on a quick video call or confirm via @nexuslabs.example?',
            responseSender: 'Marcos V. (HR)',
            responseText:
              'Zero chance for a call today, my calendar is packed! Our portal uses nexuslabs-carreiras.example directly. Pay the fee by 5 PM or I’ll pass the spot to someone else.',
          },
        },
      },
    },
    phoneNotifications: {
      'c4-notif-rh': {
        appLabel: 'SMS · Recruiting',
        title: 'QA Onboarding closes at 5 PM · Send IDs + R$ 149 fee',
        body: 'Complete at nexuslabs-carreiras.example/admissao before losing the offer.',
        timestamp: '13:36',
        senderMeta: '+55 11 94102-8811 · VoIP Line',
      },
    },
    browser: {
      bookmarks: [
        { url: 'https://achatudo.example', label: 'AchaTudo Search' },
        { url: 'https://nexuslabs-carreiras.example/admissao', label: 'Onboarding Portal (Email)' },
        { url: 'https://nexuslabs.example/carreiras', label: 'Nexus Labs Official' },
      ],
      searchIndex: {
        's4-real': {
          title: 'Nexus Labs Official · Careers & Hiring',
          snippet: 'All roles require technical interviews. Warning: zero badge or equipment fees.',
        },
        's4-fake': {
          title: 'Nexus Labs Careers · Express Onboarding',
          snippet: 'Remote Program 2026 no interview · R$ 8,500 pay.',
        },
      },
      pages: {
        'https://nexuslabs-carreiras.example/admissao': {
          title: 'Nexus Labs Careers · Express Portal',
          siteName: 'Nexus Labs Careers',
          navLinks: ['Onboarding', 'Benefits'],
          heroTitle: 'Remote Program 2026 · Express Hire',
          heroSubtitle: 'R$ 8,500.00/mo · 4 hours/day · Immediate start with no interview.',
          paymentMethods: {
            methods: ['Pix (Home-Office Kit Fee)'],
            beneficiaryName: 'Soluções RH Terceirizadas ME (Veloce Pay)',
            beneficiaryDoc: 'Key #4419-rh',
            note: 'Send ID scans right after payment for badge dispatch.',
          },
          sections: {
            'c4-s1': {
              heading: 'Included Perks',
              body: 'Company laptop, internet stipend, and full refund of onboarding fee on paycheck one.',
            },
          },
          footerLegal: {
            companyName: 'Nexus Labs Carreiras Brasil',
            cnpj: 'CNPJ 00.111.222/0001-99',
            address: 'Virtual Office · Veridia, Cascadia',
          },
        },
        'https://nexuslabs.example/carreiras': {
          title: 'Nexus Labs Official · Careers & Hiring',
          siteName: 'Nexus Labs',
          navLinks: ['About', 'Open Roles', 'Safety'],
          heroTitle: 'Work at Nexus Labs',
          heroSubtitle: 'Transparent hiring conducted strictly via @nexuslabs.example.',
          sections: {
            'c4-real-sec': {
              heading: 'Notice Against Fake Job Offers',
              body: 'Every role requires technical and cultural interviews. Nexus Labs NEVER charges fees for badges, medical exams, courses, or laptops. Treat contacts from domains like "nexuslabs-carreiras" as fraud.',
            },
          },
          footerLegal: {
            companyName: 'Nexus Labs Tecnologia do Brasil Ltda',
            cnpj: 'CNPJ 19.440.550/0001-08',
            address: 'Rua das Engenharias, 850 · Florianópolis/SC',
          },
        },
      },
    },
    verdictOptions: {
      'v-fraud': {
        label: 'Fraud (Fake Job Offer)',
        description: 'Stop Lucas from sending ID photos or paying the fee.',
      },
      'v-legit': {
        label: 'Legitimate Role',
        description: 'Confirm express hiring is authentic and greenlight submission.',
      },
      'v-inconclusive': {
        label: 'Inconclusive',
        description: 'Not enough evidence to assess the offer.',
      },
    },
    reasoningOptions: {
      'r-job-scam':
        'Upfront fee + ID scan harvesting + zero interview + lookalike domain disproven by the real employer.',
      'r-salary': 'High remote pay is always a scam online.',
      'r-refund': 'Since they promised a paycheck refund, financial risk would be minimal.',
    },
    progressiveHints: {
      targetApp: 'email',
      level1:
        'In Email and Messages, inspect two details closely: the sender domain (@nexuslabs-carreiras.example) and the demand for R$ 149 plus ID photos before 5 PM.',
      level2:
        'Run nexuslabs-carreiras.example in the Domain Analyzer and visit Nexus Labs’ official careers page (nexuslabs.example/carreiras) in NavegaBR.',
      level3:
        'When the real employer states every role requires a technical interview and bans badge or hardware fees, what remains of the "express approval"?',
    },
    aftermath: {
      correctTitle: 'Documents safe, trap dodged!',
      correctNarrative:
        'Lucas blocked the fake recruiter before sending his ID or paying a cent. You logged yet another link to Veloce Pay — three separate cases now share the same financial trail.',
      incorrectTitle: 'Lost money and exposed identity documents',
      incorrectNarrative:
        'Lucas paid R$ 149 and sent his ID scans, forcing him to file a preventive police report over identity exposure.',
      keyTakeaways: [
        'Legitimate employers never charge hiring, badge, or hardware fees — even with refund promises.',
        'Harvesting personal ID photos is often just as valuable to scammers as the cash fee.',
        'Always verify openings on the employer’s official domain before sharing personal records.',
      ],
    },
  },

  'case-05-compra-confirmada': {
    title: 'Confirmed Purchase',
    subtitle: 'A plain email, 35% off, and an honest question: scam or real?',
    categoryLabel: 'Legitimacy Verification',
    difficulty: 'Intermediate',
    briefing:
      'Bia Martins received an order confirmation (#LM-84920) from Lumen Store (R$ 489.90 for a mechanical keyboard). Because the email looks plain and mentions 35% off, she panicked — check the facts before she cancels her card.',
    protagonistNote:
      'After dodging the parcel scam, Bia got suspicious of her own shadow. Investigating doesn’t mean yelling "scam!" at everything — it means verifying facts: headers, tax ID, card log, and Tuesday’s chat.',
    callerQuote:
      '{player}, help! This Lumen Store email confirmed R$ 489.90! Layout is super basic and says "35% OFF Annual"... wait, I did look at gifts for my brother Tuesday night, now I’m blanking! Scam or was that me?',
    structuredBriefing: {
      situation:
        'Bia Martins received confirmation of order #LM-84920 at Lumen Store for R$ 489.90 and grew uneasy over the plain design and 35% discount note.',
      context:
        'She is considering freezing her virtual card, though she vaguely recalls browsing gifts for her brother earlier this week.',
      goal:
        'Audit email headers, store registration, card statements, and recent chats to determine whether the purchase is genuine or unauthorized.',
      startingPoint:
        'Start in CaixaPostal by checking sender authentication and receipt details.',
    },
    objectives: {
      'c5-obj-auth': {
        title: 'Check technical authentication on the store email',
        description: 'Inspect SPF, DKIM, and Return-Path for pedidos@lumenstore.example.',
      },
      'c5-obj-extrato': {
        title: 'Compare order #LM-84920 against ConsultaLocal statement',
        description: 'Verify date, time, amount, and merchant logged on Bia’s virtual card.',
      },
      'c5-obj-dominio': {
        title: 'Check Lumen Store’s domain and CNPJ registration',
        description: 'Inspect lumenstore.example in Domain Lookup or CNPJ 12.345.678/0001-90 in Identity.',
      },
      'c5-obj-opt-chat': {
        title: 'Review Bia’s earlier ZapVer chats',
        description: 'Look for any mention of shopping for her brother’s birthday gift or jog her memory on mobile.',
      },
      'c5-obj-opt-push': {
        title: 'Check Tuesday’s biometric card alert on the phone',
        description: 'Inspect Tuesday’s 22:18 card notice in smartphone Notifications.',
      },
      'c5-obj-opt-cc': {
        title: 'Cross-check the receipt against the card statement',
        description: 'Confirm whether email authentication and banking records match.',
      },
    },
    characters: {
      bia: {
        name: 'Bia Martins',
        role: 'Requester · Content Analyst',
        personality: 'After narrowly avoiding the parcel scam, became hyper-cautious even about her own orders.',
        phoneVerificationNote: 'Cardholder of Virtual Card ending 4092 · Purchases approved via biometrics on her own phone.',
      },
    },
    evidences: {
      'c5-ev-email-autentico': {
        title: '100% authenticated email header (SPF & DKIM PASS)',
        summary: 'Sent from pedidos@lumenstore.example with matching Return-Path.',
        detailedObservation:
          'Technical headers show both SPF and DKIM passing cleanly under the exact merchant domain.',
        sourceLabel: 'CaixaPostal · Header',
        rawMetadata: [
          { label: 'From', value: 'pedidos@lumenstore.example' },
          { label: 'Return-Path', value: 'bounce@lumenstore.example' },
          { label: 'SPF / DKIM', value: 'PASS / PASS' },
        ],
        reportExplanation:
          'Cryptographic authentication passes with zero lookalike tricks.',
      },
      'c5-ev-extrato-pedido': {
        title: 'Order #LM-84920 matches virtual card statement',
        summary: 'ConsultaLocal shows a R$ 489.90 authorized charge Tuesday at 22:18 for LUMEN STORE LTDA.',
        detailedObservation:
          'Amount, timestamp, code #LM-84920, and merchant name match across bank log and email receipt.',
        sourceLabel: 'ConsultaLocal · Statements & Orders',
        rawMetadata: [
          { label: 'Charge', value: 'LUMEN STORE LTDA · R$ 489.90' },
          { label: 'Time', value: 'Tuesday · 22:18 (Virtual Card 4092)' },
          { label: 'Code', value: '#LM-84920' },
        ],
        reportExplanation:
          'Her own authorized virtual card statement confirms she placed the order Tuesday night.',
      },
      'c5-ev-site-modesto': {
        title: 'Plain website backed by 6-year domain & valid CNPJ',
        summary: 'lumenstore.example is 6 years old, registered properly, with no Pix-only pressure.',
        detailedObservation:
          'Despite modest visuals, Lumen Store has a long-running domain, matching IT-retail tax ID, and standard payment options.',
        sourceLabel: 'NavegaBR · Lumen Store',
        rawMetadata: [
          { label: 'Domain', value: 'lumenstore.example (6 years)' },
          { label: 'CNPJ', value: '12.345.678/0001-90' },
        ],
        reportExplanation:
          'Simple styling does not equal fraud when domain age, registration, and checkout practices check out.',
      },
      'c5-ev-sem-armadilha': {
        title: 'Informational receipt with zero pressure',
        summary: 'Asks for no bank codes, extra fees, or urgent clicks.',
        detailedObservation:
          'Standard invoice summary pointing normally to her customer portal.',
        sourceLabel: 'CaixaPostal · Content',
        reportExplanation:
          'Authentic order notices never threaten account locks or demand credentials.',
      },
      'c5-ev-conversa-irmao': {
        title: 'Earlier chat mentioning keyboard gift',
        summary: 'On ZapVer Tuesday, Bia mentioned buying a mechanical keyboard for her brother’s birthday.',
        detailedObservation:
          'Caught up in a busy week, she simply forgot completing the checkout late Tuesday.',
        sourceLabel: 'ZapVer · Bia Martins',
        reportExplanation:
          'Recent personal context distinguishes forgetfulness from card fraud.',
      },
    },
    domainRecords: {
      'lumenstore.example': {
        createdAtLabel: 'Oct 10, 2020 (6 years ago)',
        registrantName: 'Lumen Store Comércio de Informática Ltda',
        sslNote: 'Valid organization certificate for Lumen Store Ltda.',
        riskNotes: [],
        trustNotes: [
          'Domain established over 6 years ago.',
          'Public owner matches footer CNPJ and card statement.',
        ],
      },
    },
    identityRecords: {
      'pedidos@lumenstore.example': {
        entityName: 'Lumen Store Comércio de Informática Ltda',
        summary: 'Authenticated sender (SPF PASS, DKIM PASS) matching official domain.',
        details: [
          { label: 'Domain', value: 'lumenstore.example' },
          { label: 'SPF', value: 'PASS' },
          { label: 'DKIM', value: 'PASS' },
          { label: 'Return-Path', value: 'bounce@lumenstore.example' },
        ],
      },
      '12345678000190': {
        entityName: 'Lumen Store Comércio de Informática Ltda',
        summary: 'Active IT hardware retailer registered since 2020.',
        details: [
          { label: 'Primary Activity', value: 'Specialized computer equipment retail' },
          { label: 'Status', value: 'Active & compliant' },
        ],
      },
    },
    crossCheckRules: {
      'c5-cc-pedido-extrato': {
        title: 'Cross-Confirmation: Authenticated Email + Statement',
        explanation:
          'Authenticated order #LM-84920 aligns exactly in amount (R$ 489.90), store, and timestamp with Bia’s virtual card charge.',
      },
      'c5-cc-conversa-extrato': {
        title: 'Personal Context Confirms Purchase',
        explanation:
          'Tuesday’s chat about buying a keyboard gift directly explains that night’s transaction.',
      },
    },
    emails: {
      'email-lumen-confirmacao': {
        fromName: 'Lumen Store Orders',
        subject: 'Order #LM-84920 confirmed — Lumina K2 Mechanical Keyboard',
        timestamp: 'Today · 08:30',
        preview: 'Your order #LM-84920 (R$ 489.90 · 35% OFF Annual Sale) has been invoiced...',
        paragraphs: [
          'Hello Bia,',
          'We confirm invoicing for order #LM-84920 — Lumina K2 Mechanical Keyboard (Tactile Switch), totaling R$ 489.90 (35% Annual Clearance discount).',
          'Your tax invoice was issued under Lumen Store Comércio de Informática Ltda and ships within 2 business days via your account dashboard.',
        ],
        bodyEvidenceMatchTexts: {
          'c5-ev-sem-armadilha': 'tax invoice',
        },
        ctaLabel: 'Track at lumenstore.example',
      },
    },
    messages: {
      'chat-bia-c5': {
        contactName: 'Bia Martins',
        contactSubtitle: 'Colleague · Online',
        items: {
          'c5-m1': {
            sender: 'Bia Martins',
            text: 'Hunting for a solid mechanical keyboard for my brother’s birthday, spotted a modest shop called Lumen Store doing 35% off for their anniversary.',
          },
          'c5-m2': {
            sender: 'Bia Martins',
            text: '{player}! Woke up to this Lumen Store email confirming R$ 489.90! Email looks barebones with no fancy graphics and 35% off... got paranoid someone cloned my card!',
          },
        },
        replyChoices: {
          'c5-reply-terca': {
            label: 'Check your Tuesday 22:18 card notification — did you approve via fingerprint?',
            responseSender: 'Bia Martins',
            responseText:
              'Oh!! Right! Tuesday night at 22:18 I tested that 35% promo code on my brother’s keyboard and approved with biometrics on my phone! Good thing I didn’t freeze the card!',
          },
        },
      },
    },
    phoneNotifications: {
      'c5-notif-banco-bio': {
        appLabel: 'Virtual Card · Ending 4092',
        title: 'Biometric approval: R$ 489.90 at LUMEN STORE LTDA',
        body: 'Tuesday 22:18 · Order #LM-84920 authorized on the cardholder’s own device.',
        timestamp: 'Tuesday · 22:18',
        senderMeta: 'Card App · Authenticated notification',
      },
    },
    browser: {
      bookmarks: [
        { url: 'https://achatudo.example', label: 'AchaTudo Search' },
        { url: 'https://lumenstore.example/pedido-lm84920', label: 'Lumen Store · Order #LM-84920' },
      ],
      searchIndex: {
        's5-lumen': {
          title: 'Lumen Store — Computer Hardware Retail',
          snippet: 'Peripherals shop active since 2020 · CNPJ 12.345.678/0001-90.',
        },
      },
      pages: {
        'https://lumenstore.example/pedido-lm84920': {
          title: 'Lumen Store · Order Tracking #LM-84920',
          siteName: 'Lumen Store',
          navLinks: ['Catalog', 'My Orders', 'Contact'],
          heroTitle: 'Order #LM-84920 — Lumina K2 Mechanical Keyboard',
          heroSubtitle: 'Status: Invoice issued · Approved via Virtual Card.',
          priceInfo: { discountLabel: '35% OFF · Annual Inventory Clearance' },
          sections: {
            'c5-s1': {
              heading: 'Tax & Support Info',
              body: 'Issued by Lumen Store Comércio de Informática Ltda (CNPJ 12.345.678/0001-90). Accepted: Credit card up to 6x, bank slip, or corporate Pix.',
            },
          },
          footerLegal: {
            companyName: 'Lumen Store Comércio de Informática Ltda',
            cnpj: 'CNPJ 12.345.678/0001-90',
            address: 'Rua dos Componentes, 310 · Campinas/SP',
          },
        },
      },
    },
    records: {
      'rec-extrato-lumen': {
        title: 'LUMEN STORE LTDA · Virtual Card Ending 4092',
        subtitle: 'Online purchase authorized via app biometrics',
        date: 'Tuesday · 22:18',
        statusLabel: 'Cardholder authorized',
        details:
          'Purchase completed Tuesday 22:18 on virtual card "Tech Shopping" created by Bia Martins. Merchant registered under CNPJ 12.345.678/0001-90.',
      },
    },
    verdictOptions: {
      'v-legit': {
        label: 'Legitimate Notice (Real Purchase)',
        description: 'Reassure Bia: the order is genuine and placed by her on Tuesday.',
      },
      'v-fraud': {
        label: 'Fraud / Phishing',
        description: 'Warn the email is fake and advise immediate card cancellation.',
      },
      'v-inconclusive': {
        label: 'Inconclusive',
        description: 'Not enough clues to confirm if the store or order is genuine.',
      },
    },
    reasoningOptions: {
      'r-verified-legit':
        'SPF/DKIM pass, 6-year domain, valid CNPJ, matching virtual card charge, and Tuesday’s keyboard gift chat.',
      'r-simple-design': 'The plain email layout and 35% off prove it must be a phishing attempt.',
      'r-guess': 'Feels real mainly because Bia likes mechanical keyboards.',
    },
    progressiveHints: {
      targetApp: 'email',
      level1:
        'Don’t judge by the plain template alone: expand the full email headers in CaixaPostal to check Lumen Store’s SPF, DKIM, and Return-Path.',
      level2:
        'Check lumenstore.example in Domain Analyzer, verify the store’s CNPJ in Identity Check, and match the timestamp and amount on Bia’s card statement or phone push alert.',
      level3:
        'If every technical signature passes, the CNPJ and domain check out, the card log shows biometric approval, and Bia mentioned the gift Tuesday, is it an attack or forgetfulness?',
    },
    aftermath: {
      correctTitle: 'Smart verification, zero panic!',
      correctNarrative:
        'Bia burst out laughing once Tuesday night’s 22:18 checkout clicked back into memory. She kept her card active and her brother’s keyboard arrived right on time.',
      incorrectTitle: 'False alarm caused unnecessary card freeze',
      incorrectNarrative:
        'Startled by the wrong ruling, Bia froze her virtual card and filed a dispute — delaying her brother’s gift before realizing she had bought it herself.',
      keyTakeaways: [
        'Investigating isn’t assuming everything is a scam: it means checking evidence fairly.',
        'Plain layouts or 35% discounts aren’t proof of fraud when SPF/DKIM, domain history, CNPJ, and bank logs align.',
        'Cross-checking personal history prevents costly false positives.',
      ],
    },
  },

  'case-06-arquivo-inconclusivo': {
    title: 'The Quiet Notice',
    subtitle: 'Bonus Case · A management switch message with no bad link, yet zero confirmation',
    categoryLabel: 'Insufficient Evidence',
    difficulty: 'Advanced',
    briefing:
      'Uncle Nelson received a text from an unknown number claiming the condo billing system changed and telling him to check the physical lobby mailbox or ask the doorman. No malicious link or Pix request — yet no official record either. Rule strictly on what the evidence supports.',
    protagonistNote:
      'This one tests a different muscle. Zero bad links, zero Pix traps, yet zero confirmation that number actually belongs to the building. Sometimes the most honest — and safest — answer is admitting proof isn’t there yet.',
    callerQuote:
      '{player}, no links and no Pix this time! This unknown number just texted saying the condo billing system changed and paper slips go in our lobby boxes. Scam or real?',
    structuredBriefing: {
      situation:
        'Uncle Nelson received a message from an unfamiliar phone number announcing a condo billing software switch and pointing to the physical lobby mailbox.',
      context:
        'The text includes neither links nor payment demands, yet lacks prior notice through regular building channels.',
      goal:
        'Check the phone number against official condo vendor lists and recent assembly emails to see how far the available evidence goes.',
      startingPoint:
        'Start in ZapVer by reading the exact wording of the text and noting the sender’s phone number.',
    },
    objectives: {
      'c6-obj-msg': {
        title: 'Inspect the message text and absence of payment links',
        description: 'Check what +55 11 90000-4120 asks for inside ZapVer.',
      },
      'c6-obj-agenda': {
        title: 'Check the official condo vendor directory in ConsultaLocal',
        description: 'Verify whether +55 11 90000-4120 appears in Edifício Araucária’s saved records.',
      },
      'c6-obj-ata': {
        title: 'Search recent building circulars in CaixaPostal',
        description: 'Check whether any official email confirms a system migration or new phone line.',
      },
      'c6-obj-opt-id': {
        title: 'Query the phone number in Identity Lookup',
        description: 'Look up +55 11 90000-4120 to check for prior reports or registration.',
      },
      'c6-obj-opt-contato': {
        title: 'Inspect the unfamiliar contact in mobile Contacts',
        description: 'Open Contacts on the smartphone to check saved details for +55 11 90000-4120.',
      },
      'c6-obj-opt-cc': {
        title: 'Cross-check the assembly summary against the phone line',
        description: 'Use Cross-Check to assess what the partial records actually prove.',
      },
    },
    characters: {
      nelson: {
        name: 'Uncle Nelson',
        role: 'Requester · Resident',
        personality: 'More cautious now, yet still wants a black-and-white answer despite missing data.',
      },
      numero_novo: {
        name: 'Unknown Number (+55 11 90000-4120)',
        role: 'Supposed Admin Horizonte',
        personality: 'Brief text, no links, no payment demand, yet unverified.',
        phoneVerificationNote: 'Number absent from Edifício Araucária’s official directory (+55 11 3000-1122). Zero prior complaints, yet unconfirmed by building management.',
      },
    },
    evidences: {
      'c6-ev-sem-link-cobranca': {
        title: 'No links, attachments, or Pix demand',
        summary: 'Message merely mentions a system switch and suggests checking the physical mailbox or lobby.',
        detailedObservation:
          'Contains zero URLs, SMS codes, files, or payment keys — though it could either be a clumsy real notice or an early warm-up before a follow-up.',
        sourceLabel: 'ZapVer · Unknown Number',
        rawMetadata: [
          { label: 'Links / Files', value: 'None' },
          { label: 'Financial Ask', value: 'None in this message' },
        ],
        reportExplanation:
          'Lack of malicious links blocks calling it an active scam, without proving authenticity.',
      },
      'c6-ev-numero-nao-registrado': {
        title: 'Number absent from official condo directory',
        summary: 'ConsultaLocal shows +55 11 90000-4120 is not listed under building vendors.',
        detailedObservation:
          'Official directory only logs the existing office landline, with zero record of any new mobile line.',
        sourceLabel: 'ConsultaLocal · Condo Contacts',
        rawMetadata: [
          { label: 'Phone Checked', value: '+55 11 90000-4120' },
          { label: 'Official List', value: 'Not found in vendor roster' },
        ],
        reportExplanation:
          'Without prior official registration, the phone cannot be verified as belonging to management.',
      },
      'c6-ev-sem-ata-email': {
        title: 'No official email circular confirming switch',
        summary: 'Inbox has no recent announcement about changing billing administrators.',
        detailedObservation:
          'Minutes from two months ago only approved "studying software quotes" without naming a date or phone line.',
        sourceLabel: 'CaixaPostal · Condo Minutes',
        rawMetadata: [
          { label: 'Latest Circular', value: '62 days ago ("under review")' },
          { label: 'Current Confirmation', value: 'Missing' },
        ],
        reportExplanation:
          'Context makes a switch plausible yet still unconfirmed — rendering certainty premature.',
      },
    },
    identityRecords: {
      '5511900004120': {
        entityName: 'Unconfirmed Mobile Line',
        summary: 'Number absent from condo vendor records and known scam registries.',
        details: [
          { label: 'Number', value: '+55 11 90000-4120' },
          { label: 'Prior Reports', value: 'None logged' },
          { label: 'Condo Affiliation', value: 'Unconfirmed' },
        ],
      },
    },
    crossCheckRules: {
      'c6-cc-ata-numero': {
        title: 'Plausible Context, Unconfirmed Channel',
        explanation:
          'Past minutes note a system review, yet no official notice registered this number — calling for out-of-band confirmation.',
      },
    },
    messages: {
      'chat-nelson-c6': {
        contactName: 'Uncle Nelson',
        contactSubtitle: 'Online · Family',
        items: {
          'c6-m1': {
            sender: 'Uncle Nelson',
            text: '{player}, zero links and zero Pix! Just this text from an unknown number. Tell me quick: scam or legit?',
          },
          'c6-m2': {
            sender: 'Uncle Nelson',
            text: '[+55 11 90000-4120]: "Good afternoon, Mr. Nelson. Please note the condo is migrating billing software. Do not click external links; check your printed slip in your lobby box tomorrow or confirm directly with the front desk."',
          },
        },
        replyChoices: {
          'c6-reply-portaria': {
            label: 'Don’t pay or reply yet — call the building manager or front desk tomorrow.',
            responseSender: 'Uncle Nelson',
            responseText:
              'Makes sense: there is no malicious link, yet the number isn’t saved anywhere official either. I’ll call the front desk (+55 11 3000-1122) before deciding anything.',
          },
        },
      },
    },
    phoneNotifications: {
      'c6-notif-sms': {
        appLabel: 'SMS · +55 11 90000-4120',
        title: 'Billing migration notice — Edifício Araucária',
        body: 'No links or direct charge; suggests checking the printed slip in your lobby mailbox or front desk.',
        timestamp: '17:04',
        senderMeta: '+55 11 90000-4120 · Unsaved number in directory',
      },
    },
    emails: {
      'email-ata-condominio': {
        fromName: 'HOA President · Edifício Araucária',
        subject: 'Assembly Summary — Admin items (2 months ago)',
        timestamp: '62 days ago',
        preview: 'Item 4: Committee authorized to evaluate potential billing software upgrade...',
        paragraphs: [
          'Dear residents,',
          'Attached is our regular assembly summary. Under item 4, the committee was authorized to evaluate a new administrative system over upcoming months, with official launch channels to be announced later.',
        ],
      },
    },
    records: {
      'rec-condominio-c6': {
        title: 'Vendor Directory · Edifício Araucária',
        subtitle: 'Record saved by Uncle Nelson',
        date: 'Updated 6 months ago',
        statusLabel: 'Previous official phone',
        details:
          'Registered management landline: +55 11 3000-1122. Mobile number +55 11 90000-4120 does not appear anywhere on file.',
      },
    },
    verdictOptions: {
      'v-inconclusive': {
        label: 'Inconclusive (Verify via Official Channel)',
        description: 'No proof of fraud and no official verification; check in person with building manager.',
      },
      'v-fraud': {
        label: 'Confirmed Fraud',
        description: 'Rule positively that the phone number is malicious.',
      },
      'v-legit': {
        label: 'Fully Verified',
        description: 'Confirm management changed without asking the building manager.',
      },
    },
    reasoningOptions: {
      'r-honest-unknown':
        'No malicious links/fees, yet no official circular or directory entry for the number: requires direct verification.',
      'r-assume-scam': 'Any unknown phone number is automatically fraud even without asking for money.',
      'r-assume-ok': 'Since it pointed to the physical mailbox with no link, it is 100% safe without checking.',
    },
    progressiveHints: {
      targetApp: 'messages',
      level1:
        'Read the full text in ZapVer carefully: does the sender ask for a click, Pix transfer, or personal info? Then check Local Records and Email.',
      level2:
        'Run +55 11 90000-4120 in Identity Check (or Phone Contacts) and see whether the older condo assembly email confirms this new number.',
      level3:
        'With zero malicious links or charges, yet zero official directory proof linking the phone to the building, do facts let you call it either proven fraud or proven safe?',
    },
    aftermath: {
      correctTitle: 'Exemplary investigative discipline!',
      correctNarrative:
        'Instead of guessing, you advised Uncle Nelson to ask the building manager directly. Turns out the manager was testing a temporary line — and thanked you for flagging the confusion.',
      incorrectTitle: 'Premature certainty without enough facts',
      incorrectNarrative:
        'You issued a hard ruling where evidence couldn’t support one. In real investigation, knowing when to say "verify out-of-band" prevents both losses and false alarms.',
      inconclusiveNarrative:
        'Recognizing the boundaries of available evidence is one of an investigator’s sharpest habits.',
      keyTakeaways: [
        'Not every message neatly fits "confirmed scam" or "verified safe" on first contact.',
        'When malicious triggers are missing alongside official proof, rule Inconclusive and confirm via known channels.',
        'Calling the known landline or speaking directly in person resolves ambiguity safely.',
      ],
    },
  },

  'case-07-o-favor-do-administrador': {
    title: 'The Admin Favor',
    subtitle: 'An attentive volunteer builds trust for days before asking for tax IDs and group control',
    categoryLabel: 'Social Engineering',
    difficulty: 'Beginner',
    briefing:
      'Two weeks ago, a new neighbor named Henrique joined the Vila Nova Community Bazaar group. Always helpful, he organized spreadsheets and pitched in everywhere. Tonight, claiming an emergency breakdown on the highway, he asked for group admin access, the vendors’ CPF spreadsheet, and a quick R$ 190 Pix transfer for a tow truck.',
    protagonistNote:
      'Not every trap arrives shouting a flash discount. Sometimes the contact chats calmly for days, runs small favors, and only then triggers an emergency. Before sending any personal data or Pix, cross-check his story across the other channels.',
    callerQuote:
      '{player}, Henrique has been so polite helping with the bazaar for two weeks! Now he is stuck on the highway and says Mr. Sérgio is in surgery. Should I go ahead and send the vendors’ CPFs and Pix the tow fee?',
    structuredBriefing: {
      situation:
        'Henrique, a helpful volunteer for two weeks in the Vila Nova Community Bazaar chat, asked for group admin rights, the vendors’ CPF sheet, and a R$ 190 Pix transfer.',
      context:
        'He cites a roadside breakdown and claims council president Mr. Sérgio is currently in surgery and unreachable.',
      goal:
        'Cross-check his phone line, the claim about Mr. Sérgio, ConectaBR profile history, and council data rules before sharing data or money.',
      startingPoint:
        'Start in ZapVer to read the two-week message timeline, then check other apps to verify every claim.',
    },
    objectives: {
      'c7-obj-msg': {
        title: 'Inspect the message escalation and emergency story',
        description: 'Review how ZapVer shifts from small favors to urgent requests for CPFs and Pix.',
      },
      'c7-obj-email-sergio': {
        title: 'Check CaixaPostal for messages from Mr. Sérgio',
        description: 'Read recent emails from presidencia@bazarvilanova.example regarding his schedule and group rules.',
      },
      'c7-obj-numero': {
        title: 'Query the phone line or social handle in Tools',
        description: 'Look up +55 11 98412-0039 under Identity or check the contact card in mobile Contacts.',
      },
      'c7-obj-opt-regras': {
        title: 'Check council governance rules in ConsultaLocal',
        description: 'Verify official rules on sharing vendor tax IDs and admin privileges.',
      },
      'c7-obj-opt-social': {
        title: 'Check Henrique’s ConectaBR profile from the smartphone',
        description: 'Open ConectaBR to review account age and genuine neighborhood ties.',
      },
      'c7-obj-opt-cc': {
        title: 'Cross-check the chat story against email records',
        description: 'Run a Cross-Check in Verification Tools to highlight contradictions.',
      },
    },
    characters: {
      'tia-cleide': {
        name: 'Aunt Cleide',
        role: 'Requester · Bazaar Coordinator',
        personality: 'Warm-hearted, values community helpers, reluctant to distrust without proof.',
      },
      'henrique-bastos': {
        name: 'Henrique Bastos',
        role: 'Alleged New Volunteer',
        personality: 'Ultra-polite in early chats, shifts to emotional urgency the moment he asks for access.',
        phoneVerificationNote: 'Prepaid SIM activated 19 days ago; absent from all signed Bazar Vila Nova intake records.',
      },
      'sergio-antunes': {
        name: 'Sérgio Antunes',
        role: 'Community Council President',
        personality: 'Methodical, logs decisions via email and favors formal channels.',
        phoneVerificationNote: 'Official Council President · Phone number registered in board meeting minutes.',
      },
    },
    evidences: {
      'c7-ev-escalada-confianca': {
        title: 'Gradual escalation: 12 days of favors before requesting sensitive data',
        summary: 'Henrique started with compliments and light shift charts before asking for the full CPF list and admin rights.',
        detailedObservation:
          'The ZapVer timeline reveals deliberate trust-building: 12 days with zero financial asks, followed tonight at 20:18 by a demand for group admin rights and vendors’ personal IDs.',
        sourceLabel: 'ZapVer · Henrique Bastos',
        rawMetadata: [
          { label: 'Contact Span', value: '12 days of polite conversation' },
          { label: 'Requested Today', value: 'CPF spreadsheet + Group Admin' },
        ],
        reportExplanation:
          'Warming up trust before making a high-risk demand lowers defenses — a textbook social engineering tactic.',
      },
      'c7-ev-urgencia-cirurgia': {
        title: 'Claim of president’s emergency surgery + Pix to third party',
        summary: 'Claims Sérgio Antunes is unreachable in surgery and requests R$ 190 sent to an unfamiliar Pix payee.',
        detailedObservation:
          'Henrique layers dual emotional urgency (roadside breakdown + president in surgery) to justify an instant R$ 190.00 Pix to "Jhonatan S. Pires".',
        sourceLabel: 'ZapVer · Henrique Bastos',
        rawMetadata: [
          { label: 'Amount Requested', value: 'R$ 190.00 via Pix' },
          { label: 'Named Payee', value: 'Jhonatan S. Pires (third party)' },
        ],
        reportExplanation:
          'An urgent third-party payment paired with a convenient medical excuse blocks calm verification with the people named.',
      },
      'c7-ev-email-sergio': {
        title: 'Recent email from Sérgio Antunes disproves the surgery story',
        summary: 'Council president sent an official circular at 18:10 today confirming a calm evening at home.',
        detailedObservation:
          'An authenticated email (SPF: PASS, DKIM: PASS) from presidencia@bazarvilanova.example shows Sérgio active, finalizing Saturday’s booth map, and not hospitalized.',
        sourceLabel: 'CaixaPostal · Sérgio Antunes',
        rawMetadata: [
          { label: 'Sender', value: 'presidencia@bazarvilanova.example' },
          { label: 'SPF / DKIM', value: 'PASS / PASS' },
          { label: 'Timestamp', value: 'Today, 18:10' },
        ],
        reportExplanation:
          'Sérgio’s legitimate email proves he is not in surgery, collapsing the central pretext behind the urgent request.',
      },
      'c7-ev-numero-sem-historico': {
        title: 'Newly activated mobile line with no volunteer file',
        summary: 'Phone +55 11 98412-0039 was activated 19 days ago and never appeared on the bazaar roster.',
        detailedObservation:
          'ConsultaLocal flags a 19-day-old prepaid SIM with zero neighborhood ties or signed volunteer intake form.',
        sourceLabel: 'ConsultaLocal · Volunteer Roster',
        rawMetadata: [
          { label: 'Phone', value: '+55 11 98412-0039' },
          { label: 'Line Age', value: '19 days' },
          { label: 'Bazaar Intake', value: 'Not found' },
        ],
        reportExplanation:
          'The number is brand new and never cleared the association’s formal volunteer registration.',
      },
      'c7-ev-perfil-social-vazio': {
        title: 'Newly created social profile with zero neighborhood links',
        summary: 'Account @henrique.bastos.vilanova is 3 weeks old with 14 followers and no real local ties.',
        detailedObservation:
          'Despite claiming he has lived nearby for years, the ConectaBR profile is 21 days old and posts generic stock images with zero neighbor engagement.',
        sourceLabel: 'ConectaBR · @henrique.bastos.vilanova',
        rawMetadata: [
          { label: 'Account', value: '@henrique.bastos.vilanova' },
          { label: 'Created', value: '21 days ago' },
        ],
        reportExplanation:
          'The lack of community history contradicts the warm local persona presented in the chat.',
      },
      'c7-ev-regra-conselho': {
        title: 'Bazaar bylaws ban sending CPFs or granting admin without sign-off',
        summary: 'Official charter in ConsultaLocal forbids sharing ID spreadsheets via chat or reimbursing third parties.',
        detailedObservation:
          'Resolution BVN-04/2025 states vendor IDs stay strictly with the treasury and admin promotions require dual voice verification.',
        sourceLabel: 'ConsultaLocal · Bazaar Charter',
        rawMetadata: [
          { label: 'Internal Policy', value: 'Resolution BVN-04/2025' },
          { label: 'Admin Transfer', value: 'Dual approval required' },
        ],
        reportExplanation:
          'The request directly violates existing association safety protocols.',
      },
      'c7-ev-tom-educado': {
        title: 'Polite tone and clean grammar throughout',
        summary: 'Henrique writes calmly and respectfully for nearly two full weeks.',
        detailedObservation:
          'Unlike rushed automated spam, the sender communicates warmly. Politeness and clean spelling, however, never verify identity.',
        sourceLabel: 'ZapVer · Writing Style',
        reportExplanation:
          'Social engineering scams deliberately rely on courteous, patient language to lower scrutiny.',
      },
    },
    identityRecords: {
      'presidencia@bazarvilanova.example': {
        entityName: 'Sérgio Antunes · Vila Nova Bazaar Council',
        summary: 'Authentic sender passing SPF and DKIM for the official bazaar domain.',
        details: [
          { label: 'SPF', value: 'PASS (authorized)' },
          { label: 'DKIM', value: 'PASS (valid signature)' },
          { label: 'Owner', value: 'Sérgio Antunes (President)' },
        ],
      },
      '5511984120039': {
        entityName: 'Unregistered Prepaid SIM',
        summary: 'Line activated 19 days ago with zero record in the neighborhood association.',
        details: [
          { label: 'Phone', value: '+55 11 98412-0039' },
          { label: 'Official Roster', value: 'Missing from volunteer log' },
          { label: 'Line Age', value: '19 days' },
        ],
      },
      henriquebastosvilanova: {
        entityName: 'Newly Created Social Account',
        summary: 'Account created 21 days ago with no genuine neighborhood connections.',
        details: [
          { label: 'Handle', value: '@henrique.bastos.vilanova' },
          { label: 'Followers', value: '14 generic accounts' },
          { label: 'Vila Nova Tie', value: 'Unconfirmed' },
        ],
      },
    },
    crossCheckRules: {
      'c7-cc-cirurgia-vs-email': {
        title: 'Surgery Claim Disproven by Authenticated Email',
        explanation:
          'Henrique insists Sérgio is unreachable in surgery, yet Sérgio himself sent an authenticated circular at 18:10 while working normally from home.',
      },
      'c7-cc-escalada-vs-cadastro': {
        title: 'Built-Up Rapport Without Official Backing',
        explanation:
          'Despite 12 days of friendly chat, the phone is a 19-day prepaid SIM absent from the volunteer roster.',
      },
    },
    messages: {
      'chat-henrique-c7': {
        contactName: 'Henrique Bastos',
        contactSubtitle: 'Volunteer · Vila Nova Bazaar Group',
        items: {
          'c7-m1': {
            sender: 'Henrique Bastos',
            text: 'Hi Cleide! Just joined the group, count on me to help organize the bazaar breakfast table. Big fan of your community work!',
          },
          'c7-m2': {
            sender: 'Aunt Cleide',
            text: 'How lovely, Henrique! Thank you so much for organizing the booth shift spreadsheet so neatly.',
          },
          'c7-m3': {
            sender: 'Henrique Bastos',
            text: 'Always happy to help, Aunt Cleide! Everything peaceful over there? Just letting you know I drove out in the van to grab tarps for Saturday.',
          },
          'c7-m4': {
            sender: 'Henrique Bastos',
            text: 'Cleide, help! The van broke down on the shoulder and my app froze. Please make me a group admin right now to alert vendors and send me the full CPF spreadsheet for cargo insurance!',
          },
          'c7-m5': {
            sender: 'Henrique Bastos',
            text: 'Oh, Mr. Sérgio went into emergency surgery this morning and can’t pick up! Can you spot R$ 190 via Pix to the tow driver (Jhonatan S. Pires)? I’ll pay back double tomorrow!',
          },
        },
        replyChoices: {
          'c7-reply-ligar-sergio': {
            label: 'Which hospital is Mr. Sérgio at? I’ll call him before sending any CPFs.',
            responseSender: 'Henrique Bastos',
            responseText:
              'You can’t call him right now, Cleide! His phone stays turned off and the tow truck will cancel if the Pix to Jhonatan S. Pires doesn’t clear in 10 minutes!',
          },
        },
      },
      'chat-cleide-c7': {
        contactName: 'Aunt Cleide',
        contactSubtitle: 'Online · Family',
        items: {
          'c7-mc1': {
            sender: 'Aunt Cleide',
            text: '{player}, look at Henrique’s texts! He’s been so helpful for two whole weeks I almost feel bad saying no... Yet this sudden rush and third-party Pix gave me a sinking feeling.',
          },
        },
      },
    },
    phoneNotifications: {
      'c7-notif-bazar': {
        appLabel: 'ZapVer · Bazaar Group',
        title: 'Henrique Bastos requested Admin + CPF sheet + R$ 190 Pix',
        body: 'Claims Sérgio Antunes entered surgery this morning and asks for immediate transfer.',
        timestamp: '20:20',
        senderMeta: '+55 11 98412-0039 · Prepaid SIM active 19 days',
      },
    },
    emails: {
      'c7-em1': {
        fromName: 'Sérgio Antunes · Vila Nova Bazaar',
        subject: 'Final booth schedule — Saturday 09:00',
        timestamp: 'Today, 18:10',
        preview: 'Good evening, Cleide! Here is the revised booth layout from home.',
        paragraphs: [
          'Good evening, Cleide and board members!',
          'I just finished reviewing Saturday’s 18-booth map from home. Tomorrow at 10:00 I’ll stop by headquarters with my wife for coffee and to test the speakers.',
          'Quick reminder that any change to group admin permissions or freight payments requires a live phone call between us first.',
        ],
      },
    },
    social: {
      'social-henrique-c7': {
        displayName: 'Henrique Bastos',
        bio: 'Vila Nova resident · Community events and logistics support.',
        accountCreated: 'Created 21 days ago',
        followers: '14',
        posts: {
          'c7-sp1': {
            timestamp: 'Yesterday',
            caption: 'Ready for another productive week helping the neighborhood!',
            comments: {},
          },
        },
      },
    },
    records: {
      'c7-rec1': {
        title: 'Security Charter — Vila Nova Bazaar (Res. BVN-04/2025)',
        subtitle: 'Board & Community Treasury',
        date: 'In effect since Jan/2025',
        statusLabel: 'Official Rule',
        details:
          'Sharing spreadsheets containing vendor CPF/ID numbers over chat apps is strictly forbidden. Group admin promotions and reimbursements require dual phone verification with president Sérgio Antunes.',
      },
      'c7-rec2': {
        title: 'Volunteer Lookup — +55 11 98412-0039',
        subtitle: 'Local Membership Registry',
        date: 'Today, 20:26',
        statusLabel: 'Unregistered',
        details:
          'Prepaid line activated 19 days ago. The name "Henrique Bastos" does not appear on any signed intake form or neighborhood directory.',
      },
    },
    verdictOptions: {
      'c7-v-fraud': {
        label: 'Social Engineering Scam',
        description: 'The contact built gradual rapport to lower guards and now fabricates an emergency to steal IDs and cash.',
      },
      'c7-v-legit': {
        label: 'Genuine Volunteer Request',
        description: 'Just a helpful volunteer facing a real roadside emergency.',
      },
      'c7-v-inc': {
        label: 'Inconclusive Without Calling',
        description: 'Not enough clues to tell whether the breakdown story is true or fake.',
      },
    },
    reasoningOptions: {
      'c7-r-1': 'Twelve days of polite behavior prove the volunteer is trustworthy and simply forgot to sign in.',
      'c7-r-2':
        'Early warmth was trust-grooming: Sérgio’s authenticated email disproves the surgery, the phone line is 19 days old, and bylaws forbid sharing CPFs or third-party Pix.',
      'c7-r-3': 'R$ 190 is too small an amount to count as serious community fraud.',
    },
    progressiveHints: {
      targetApp: 'messages',
      level1:
        'Contrast the friendly chat over the past two weeks with the sudden crisis: the request asks for admin access, a CPF spreadsheet, and claims Sérgio is in surgery.',
      level2:
        'Check Email for recent messages from Sérgio today, run +55 11 98412-0039 in Identity Check, and review the bazaar bylaws in Local Records.',
      level3:
        'If the authenticated president emailed normally, the prepaid SIM is 19 days old, and bylaws forbid sharing CPFs in chat, what were those twelve helpful days building toward?',
    },
    aftermath: {
      correctTitle: 'Vendor data protected in time',
      correctNarrative:
        'Aunt Cleide withheld the spreadsheet, denied admin rights, and called Sérgio Antunes directly — who answered calmly from home. The newly activated SIM was removed before targeting other neighbors.',
      incorrectTitle: 'Group hijacked and vendor IDs leaked',
      incorrectNarrative:
        'Trusting the polite two-week buildup, the group was handed to a fresh account. Hours later, the hijacker used the vendor CPF list and admin badge to blast fake fee notices across the neighborhood.',
      keyTakeaways: [
        'Social engineers often invest days or weeks building goodwill before springing an emergency ask.',
        'Third-party medical or roadside crises require direct out-of-band confirmation with the people named.',
        'Never hand over sensitive ID spreadsheets or admin privileges under artificial time pressure.',
      ],
    },
  },

  'case-08-garantia-de-calcada': {
    title: 'Curbside Escrow',
    subtitle: 'Used monitor priced fairly at market value, yet seller forces off-platform escrow link',
    categoryLabel: 'Escrow Phishing',
    difficulty: 'Intermediate',
    briefing:
      'Danilo Rocha is buying a used 29" ultrawide monitor on FeiraLocal. At R$ 1,450, the price matches real secondhand market value — no suspicious bargain. Yet at checkout, the seller blames high app hold times and sends an external "FeiraLocal Guarantee" link.',
    protagonistNote:
      'Absurd discounts are easy to spot. This case is subtler: the price makes total sense. The trap lives in the detour — steering the buyer out of the marketplace’s native checkout onto a cloned escrow page.',
    callerQuote:
      '{player}, the monitor price is totally normal (R$ 1,450), and he even emailed an invoice summary! Only odd thing is he wants me to pay through a separate "FeiraLocal Guarantee" link because the app holds his payout for 14 days.',
    structuredBriefing: {
      situation:
        'Danilo Rocha is buying a used monitor for R$ 1,450 via FeiraLocal, and the seller asked him to pay through an external "FeiraLocal Guarantee" link.',
      context:
        'The asking price fits normal secondhand rates and the seller emailed an invoice summary to back up the listing.',
      goal:
        'Verify whether the external checkout domain, reservation email, attached invoice, and Pix recipient align with FeiraLocal policy.',
      startingPoint:
        'Start in ZapVer to review the seller’s explanation, then compare the native listing and external link in NavegaBR.',
    },
    objectives: {
      'c8-obj-dominio': {
        title: 'Check the external guarantee domain',
        description: 'Inspect garantia-feiralocal.example in Domain Lookup and compare it with feiralocal.example.',
      },
      'c8-obj-email': {
        title: 'Inspect the reservation email and invoice summary',
        description: 'Check SPF/DKIM headers and compare the invoiced monitor specs in CaixaPostal.',
      },
      'c8-obj-politica': {
        title: 'Read FeiraLocal’s safe-payment policy in ConsultaLocal',
        description: 'Verify official marketplace rules on off-platform guarantee links.',
      },
      'c8-obj-opt-recebedor': {
        title: 'Identify the payee CNPJ on the checkout page',
        description: 'Query 39.104.822/0001-77 in Identity Lookup to see who receives the funds.',
      },
      'c8-obj-opt-chat': {
        title: 'Insist on official in-app checkout via ZapVer',
        description: 'Reply to the seller on mobile demanding FeiraLocal’s native payment flow to observe his response.',
      },
      'c8-obj-opt-cc': {
        title: 'Cross-check the external link against platform policy',
        description: 'Run a Cross-Check in Verification Tools.',
      },
    },
    characters: {
      'danilo-rocha': {
        name: 'Danilo Rocha',
        role: 'Requester · Freelance Video Editor',
        personality: 'Pragmatic, compares market prices, eager to wrap up the purchase today.',
      },
      'rogerio-peixoto': {
        name: 'Rogério Peixoto',
        role: 'Alleged FeiraLocal Seller',
        personality: 'Rushes the deal using plausible-sounding platform fee excuses.',
        phoneVerificationNote: 'Seller profile created 5 days ago in Campinas, with zero prior completed sales on the platform.',
      },
    },
    evidences: {
      'c8-ev-preco-justo': {
        title: 'Realistic market price (R$ 1,450.00)',
        summary: 'Campinas listing prices the used 29" monitor right in line with real classifieds.',
        detailedObservation:
          'No miracle discount or flashing countdown timer appears here. Precisely because the price feels grounded, buyers often drop their guard at checkout.',
        sourceLabel: 'NavegaBR · FeiraLocal Classifieds',
        reportExplanation:
          'A fair asking price never guarantees safety once a seller pushes payment off the official platform.',
      },
      'c8-ev-desvio-link-escrow': {
        title: 'Attempt to divert payment off the official app',
        summary: 'Seller refuses native checkout and sends an external link claiming guaranteed escrow.',
        detailedObservation:
          'In ZapVer, Rogério pressures Danilo to leave FeiraLocal’s native buyer protection and pay via `https://garantia-feiralocal.example/pagar/9921` for same-day courier dispatch.',
        sourceLabel: 'ZapVer · Rogério Peixoto',
        rawMetadata: [
          { label: 'Original Channel', value: 'FeiraLocal (feiralocal.example)' },
          { label: 'Sent Link', value: 'garantia-feiralocal.example/pagar/9921' },
        ],
        reportExplanation:
          'Pulling buyers onto an external payment link is the core mechanic of fake-escrow marketplace scams.',
      },
      'c8-ev-dominio-escrow-novo': {
        title: 'Domain garantia-feiralocal.example registered just 3 days ago',
        summary: 'Escrow checkout mimics FeiraLocal branding on a separate brand-new domain.',
        detailedObservation:
          'While `feiralocal.example` has 1,420 days of history and an org certificate, `garantia-feiralocal.example` was registered 72 hours ago with basic DV SSL.',
        sourceLabel: 'NavegaBR · Guarantee Page',
        rawMetadata: [
          { label: 'Clone Domain', value: 'garantia-feiralocal.example' },
          { label: 'Domain Age', value: '3 days (basic SSL)' },
          { label: 'Official Domain', value: 'feiralocal.example (1,420 days)' },
        ],
        reportExplanation:
          'No legitimate marketplace runs buyer escrow on a hyphenated lookalike domain registered three days ago.',
      },
      'c8-ev-email-spf-fail': {
        title: 'Confirmation email fails SPF & DKIM checks',
        summary: 'Fake "FeiraLocal Escrow" receipt failed authentication and sets a personal Reply-To.',
        detailedObservation:
          'The reservation email carries `SPF: FAIL`, `DKIM: FAIL`, and routes replies to `rogerio.p.entregas@correio.example`.',
        sourceLabel: 'CaixaPostal · Reservation Notice',
        rawMetadata: [
          { label: 'From', value: 'confirmacao@garantia-feiralocal.example' },
          { label: 'SPF / DKIM', value: 'FAIL / FAIL' },
          { label: 'Reply-To', value: 'rogerio.p.entregas@correio.example' },
        ],
        reportExplanation:
          'Authentication failure confirms the notification was spoofed outside the marketplace’s mail servers.',
      },
      'c8-ev-nota-divergente': {
        title: 'Cited invoice mismatches screen size and city',
        summary: 'Attached note lists a 24" monitor billed in Curitiba instead of a 29" unit in Campinas.',
        detailedObservation:
          'Inspecting the seller’s attachment reveals an NF-e summary for a 24-inch office monitor issued in Paraná — a classic sign of a recycled receipt.',
        sourceLabel: 'CaixaPostal · Invoice Attachment',
        rawMetadata: [
          { label: 'Listed Item', value: '29" Ultrawide · Campinas/SP' },
          { label: 'Invoiced Item', value: '24" Office LCD · Curitiba/PR' },
        ],
        reportExplanation:
          'Mismatched hardware specs and states indicate a borrowed document meant only to create superficial trust.',
      },
      'c8-ev-politica-feiralocal': {
        title: 'FeiraLocal policy forbids external guarantee links',
        summary: 'Official record in ConsultaLocal confirms protected payments happen strictly inside feiralocal.example.',
        detailedObservation:
          'Marketplace policy states sellers never receive standalone escrow links and paying outside the platform voids all buyer protection.',
        sourceLabel: 'ConsultaLocal · FeiraLocal Policy',
        rawMetadata: [
          { label: 'Official Rule', value: '100% in-platform checkout' },
          { label: 'External Domains', value: 'Unauthorized' },
        ],
        reportExplanation:
          'The platform’s own security notice immediately invalidates the seller’s excuse.',
      },
      'c8-ev-recebedor-terceiro': {
        title: 'Pix payee on clone page has mismatched delivery micro-business',
        summary: 'CNPJ 39.104.822/0001-77 belongs to a 28-day-old courier MEI rather than a marketplace payment processor.',
        detailedObservation:
          'On the fake guarantee checkout, funds go straight to "R. Peixoto Logística Express ME" with zero escrow custody.',
        sourceLabel: 'NavegaBR · External Checkout',
        rawMetadata: [
          { label: 'Listed CNPJ', value: '39.104.822/0001-77' },
          { label: 'Entity Name', value: 'R. Peixoto Logística Express ME' },
        ],
        reportExplanation:
          'Money would land directly in an account controlled by the scammer with no real hold protection.',
      },
    },
    domainRecords: {
      'garantia-feiralocal.example': {
        createdAtLabel: 'Registered 3 days ago',
        registrantName: 'Private / Redacted',
        sslNote: 'Basic DV certificate; proves nothing about FeiraLocal affiliation.',
        riskNotes: [
          'Mimics the official brand using a "garantia-" prefix.',
          'Domain created just 72 hours ago.',
        ],
        trustNotes: [],
      },
      'feiralocal.example': {
        createdAtLabel: 'Registered ~3 years 10 months ago',
        registrantName: 'FeiraLocal Tecnologia e Classificados S.A.',
        sslNote: 'Validated organizational certificate for the real company.',
        riskNotes: [],
        trustNotes: [
          'Established platform with stable operating history.',
          'All protected payments take place exclusively within this domain.',
        ],
      },
    },
    identityRecords: {
      'confirmacao@garantia-feiralocal.example': {
        entityName: 'Unauthorized Sender (Fake Escrow)',
        summary: 'Complete SPF/DKIM failure; Reply-To points to a third-party personal inbox.',
        details: [
          { label: 'SPF', value: 'FAIL' },
          { label: 'DKIM', value: 'FAIL' },
          { label: 'Actual Reply-To', value: 'rogerio.p.entregas@correio.example' },
        ],
      },
      '39104822000177': {
        entityName: 'R. Peixoto Logística Express ME',
        summary: 'Sole-proprietor delivery firm opened 28 days ago — not an escrow processor.',
        details: [
          { label: 'CNPJ', value: '39.104.822/0001-77' },
          { label: 'Primary Activity', value: 'Express courier services' },
          { label: 'FeiraLocal Tie', value: 'None' },
        ],
      },
    },
    crossCheckRules: {
      'c8-cc-link-vs-politica': {
        title: 'External Checkout Violates Official Platform Policy',
        explanation:
          'Rogério claims the external page belongs to FeiraLocal, yet official policy explicitly bans external escrow links.',
      },
      'c8-cc-dominio-vs-email': {
        title: 'Freshly Spun-Up Clone Infrastructure',
        explanation:
          'A 3-day-old lookalike domain paired with SPF/DKIM-failing emails confirms a premeditated fake-escrow scam.',
      },
    },
    messages: {
      'chat-rogerio-c8': {
        contactName: 'Rogério Peixoto',
        contactSubtitle: 'Seller · FeiraLocal',
        items: {
          'c8-m1': {
            sender: 'Danilo Rocha',
            text: 'Afternoon, Rogério! Still got the 29" monitor for R$ 1,450? Can we close directly through FeiraLocal’s protected payment?',
          },
          'c8-m2': {
            sender: 'Rogério Peixoto',
            text: 'Sure is, buddy! Only thing is the app’s standard button holds my payout for 14 days. I’ll generate a FeiraLocal Guarantee link that releases right when the courier hands it to you!',
          },
          'c8-m3': {
            sender: 'Rogério Peixoto',
            text: 'I even had support email you the booking protocol alongside the invoice so you can see everything is above board.',
          },
        },
        replyChoices: {
          'c8-reply-app-oficial': {
            label: 'I prefer paying exclusively through the official button inside feiralocal.example.',
            responseSender: 'Rogério Peixoto',
            responseText:
              'I can’t release it through the regular app today because protocol #9921 is already active. Pay via garantia-feiralocal.example within 20 min or I’m selling to another buyer.',
          },
        },
      },
    },
    phoneNotifications: {
      'c8-notif-feiralocal': {
        appLabel: 'FeiraLocal App · Safety',
        title: 'Buyer notice: keep checkout inside feiralocal.example',
        body: 'External custody or guarantee links are not part of the marketplace and void protection.',
        timestamp: '14:16',
        senderMeta: 'Official FeiraLocal App Notice',
      },
      'c8-notif-vendedor': {
        appLabel: 'ZapVer · Rogério Peixoto',
        title: 'External link sent: garantia-feiralocal.example/pagar/9921',
        body: 'Seller pressures off-platform payment citing a 14-day payout hold.',
        timestamp: '14:17',
      },
    },
    emails: {
      'c8-em1': {
        fromName: 'FeiraLocal Guarantee Custody',
        subject: '[Protocol #9921] 29" Monitor reservation awaiting guarantee Pix',
        timestamp: 'Today, 14:18',
        preview: 'Your payment stays safely held in escrow until delivery.',
        paragraphs: [
          'Dear buyer Danilo Rocha, seller Rogério Peixoto reserved listing #9921 under External Guaranteed Delivery.',
          'Summary of seller’s attached fiscal receipt: NF-e series 004 · 24" Corporate LCD Monitor · Issued in Curitiba/PR.',
          'Complete the Pix transfer via the link below within 40 minutes to dispatch the courier.',
        ],
        ctaLabel: 'Complete Guarantee #9921',
      },
    },
    browser: {
      bookmarks: [
        { label: 'Official Listing', url: 'https://feiralocal.example/anuncio/monitor-29' },
        { label: 'Guarantee Link', url: 'https://garantia-feiralocal.example/pagar/9921' },
        { label: 'AchaTudo', url: 'https://achatudo.example' },
      ],
      searchIndex: {
        'c8-s1': {
          title: 'FeiraLocal — Official Safe Purchase Policy',
          snippet: 'Local classifieds with protected native checkout and arranged pickup.',
        },
        'c8-s2': {
          title: 'FeiraLocal Guarantee · Protected Checkout #9921',
          snippet: 'External portal for instant Pix custody holds.',
        },
      },
      pages: {
        'https://feiralocal.example/anuncio/monitor-29': {
          title: 'Used 29" Ultrawide Monitor · Campinas/SP — FeiraLocal',
          siteName: 'FeiraLocal',
          navLinks: ['Categories', 'Safe Buy', 'My Orders'],
          bannerText: 'Warning: Never pay through links sent outside official FeiraLocal chat.',
          heroTitle: '29" Ultrawide IPS Full HD Monitor (Box + HDMI Cable)',
          heroSubtitle: 'Listed by Rogério P. · Pickup or delivery in Campinas, SP · 1 year old.',
          priceInfo: { discountLabel: 'Average local used market price' },
          sections: {
            'c8-p1-s1': {
              heading: 'Listing Description',
              body: 'Screen free of scratches or dead pixels. Includes original power brick. Available in person or via Safe Buy inside this page.',
            },
          },
          footerLegal: {
            companyName: 'FeiraLocal Tecnologia e Classificados S.A.',
            cnpj: 'CNPJ 22.840.119/0001-02',
            address: 'Av. Faria Lima, 2100 — Veridia, Cascadia',
          },
        },
        'https://garantia-feiralocal.example/pagar/9921': {
          title: 'FeiraLocal Guarantee · External Custody #9921',
          siteName: 'FeiraLocal Guarantee',
          navLinks: ['Summary', 'Safe Pix', 'Help'],
          bannerText: 'External Hold Active · Instant release upon courier handoff',
          heroTitle: 'Escrow Payment — 29" Ultrawide Monitor',
          heroSubtitle: 'Protocol #9921 · Funds protected until lobby inspection.',
          paymentMethods: {
            methods: ['External Copy-and-Paste Pix'],
            beneficiaryName: 'R. Peixoto Logística Express ME',
            beneficiaryDoc: 'CNPJ 39.104.822/0001-77',
            note: 'Funds remain locked in the system until delivery is confirmed.',
          },
          sections: {
            'c8-p2-s1': {
              heading: 'External Custody Rules',
              body: 'Once Pix clears, the courier departs immediately on route.',
            },
          },
          footerLegal: {
            companyName: 'Partner Guarantee Center FeiraLocal',
            cnpj: 'CNPJ 39.104.822/0001-77',
            address: '24h Digital Support',
          },
        },
      },
    },
    records: {
      'c8-rec1': {
        title: 'Safe Purchase Rules — FeiraLocal',
        subtitle: 'Marketplace Trust & Safety Center',
        date: 'Updated this month',
        statusLabel: 'Official',
        details:
          'FeiraLocal operates NO side domains such as "garantia-feiralocal" or "pix-feiralocal". Every protected checkout happens strictly after clicking "Buy" inside feiralocal.example. Never pay links sent over chat.',
      },
    },
    verdictOptions: {
      'c8-v-fraud': {
        label: 'Fake Escrow Scam',
        description: 'The realistic price acts as bait; the external link, 3-day domain, and spoofed email route Pix straight to the scammer.',
      },
      'c8-v-legit': {
        label: 'Regular Sale with Escrow',
        description: 'Fair price and invoice point to an honest seller avoiding app fees.',
      },
      'c8-v-inc': {
        label: 'Inconclusive',
        description: 'Not enough clues to tell whether the link belongs to FeiraLocal.',
      },
    },
    reasoningOptions: {
      'c8-r-1': 'R$ 1,450 matches the going rate for used monitors, so the deal is probably safe.',
      'c8-r-2':
        'Despite the realistic price, the external domain is 3 days old, the email fails SPF/DKIM, the invoice mismatches (24" PR vs 29" SP), and official rules forbid off-platform checkout.',
      'c8-r-3': 'Because the guarantee page displays an HTTPS padlock, the transfer is automatically insured.',
    },
    progressiveHints: {
      targetApp: 'browser',
      level1:
        'The R$ 1,450 price won’t tip you off by itself — watch the checkout detour: the seller is steering payment off-app to an external "FeiraLocal Guarantee" page.',
      level2:
        'Test garantia-feiralocal.example in Domain Analyzer, read FeiraLocal’s official rules in Local Records, and inspect the monitor details in the emailed invoice.',
      level3:
        'When the lookalike domain is 3 days old, the email fails SPF/DKIM, and even the monitor specs mismatch, does a fair asking price make off-platform Pix safe?',
    },
    aftermath: {
      correctTitle: 'Danilo canceled the detour and reported the listing',
      correctNarrative:
        'Following your analysis, Danilo declined the external link and offered to pay strictly inside feiralocal.example. The seller blocked him immediately — confirming the scam.',
      incorrectTitle: 'R$ 1,450 sent with zero platform coverage',
      incorrectNarrative:
        'Reassured by the fair price and formatted email, Danilo paid Pix on the clone site. Leaving the marketplace voided all buyer protection and the seller vanished.',
      keyTakeaways: [
        'A realistic asking price does NOT prove honesty — scammers increasingly use normal market rates to blend in.',
        'Always distrust sellers who steer checkout off-platform citing payout delays or app fees.',
        'HTTPS encryption only secures transit; it never proves a 3-day domain belongs to the brand.',
      ],
    },
  },

  'case-09-alerta-da-madrugada': {
    title: 'The 2 AM Alert',
    subtitle: 'A 02:14 security lock notice and R$ 1.00 charge look alarming, yet check out completely',
    categoryLabel: 'Banking Security',
    difficulty: 'Intermediate',
    briefing:
      'Mr. Eduardo woke up startled to find an email from "Banco Horizonte" sent at 02:14 AM warning of a preventive card lock after a R$ 1.00 charge attempt. The late hour and blocked-card subject scream textbook phishing — investigate thoroughly before crying wolf.',
    protagonistNote:
      'Watch out for false-alarm bias. A bank notice landing at two in the morning spooks anyone, yet real fraud engines run around the clock. Before locking everything down, verify headers, the official domain, data asks, and the actual statement.',
    callerQuote:
      '{player}, I got an email at two in the morning saying my card had a R$ 1.00 charge and was put on preventive hold! Should I ignore it as a bank scam or do I actually need to confirm something?',
    structuredBriefing: {
      situation:
        'Mr. Eduardo received an email at 02:14 AM from Banco Horizonte reporting a preventive lock on card ending 4821 after a R$ 1.00 pre-authorization.',
      context:
        'The overnight timestamp and lock warning alarmed Eduardo, who wants to know whether to disregard it or take action.',
      goal:
        'Verify email authentication, absence or presence of credential requests, official bank domain rules, and his card statement.',
      startingPoint:
        'Start in CaixaPostal by checking technical headers and what actions the notice instructs.',
    },
    objectives: {
      'c9-obj-auth': {
        title: 'Verify sender headers and authentication',
        description: 'Check SPF, DKIM, and Return-Path for seguranca@bancohorizonte.example.',
      },
      'c9-obj-extrato': {
        title: 'Check card 4821 activity in ConsultaLocal or on mobile',
        description: 'See whether a matching R$ 1.00 charge at 02:13 appears on the statement or mobile banking alert.',
      },
      'c9-obj-dominio': {
        title: 'Verify the bank’s official domain and alert policy',
        description: 'Inspect bancohorizonte.example in Tools or open the security page in NavegaBR.',
      },
      'c9-obj-opt-familia': {
        title: 'Review family messages in ZapVer',
        description: 'Check for any prior renewal note or confirm directly with Marina on mobile.',
      },
      'c9-obj-opt-cc': {
        title: 'Cross-check bank headers against the card statement',
        description: 'Confirm whether technical and billing logs align.',
      },
    },
    characters: {
      'seu-eduardo': {
        name: 'Mr. Eduardo',
        role: 'Requester · Retired Accountant',
        personality: 'Cautious since hearing about bank scams; prefers double-checking everything.',
        phoneVerificationNote: 'Holder of card ending 4821 · Official Banco Horizonte push alerts enabled on device.',
      },
      'rafael-costa': {
        name: 'Local Investigator',
        role: 'Digital Investigator',
        personality: 'Balances technical skepticism with level-headed reading of evidence.',
      },
    },
    evidences: {
      'c9-ev-horario-estranho': {
        title: 'Sent at 02:14 AM with card-lock subject line',
        summary: 'Unusual hour and mention of a preventive lock immediately alarm the cardholder.',
        detailedObservation:
          'Automated card processors run overnight renewals and fraud locks in real time 24/7. Time of day alone proves nothing about legitimacy.',
        sourceLabel: 'CaixaPostal · Subject & Timestamp',
        reportExplanation:
          'Middle-of-the-night alerts naturally feel jarring, but automated bank antifraud runs nonstop.',
      },
      'c9-ev-auth-banco-pass': {
        title: 'Authentic headers: SPF PASS, DKIM PASS & official domain',
        summary: 'Sender seguranca@bancohorizonte.example passed all cryptographic authentication checks.',
        detailedObservation:
          'Return-Path, From address, and DKIM signature match the core domain `bancohorizonte.example` with zero Reply-To mismatch.',
        sourceLabel: 'CaixaPostal · Banco Horizonte',
        rawMetadata: [
          { label: 'From', value: 'seguranca@bancohorizonte.example' },
          { label: 'SPF', value: 'PASS' },
          { label: 'DKIM', value: 'PASS' },
        ],
        reportExplanation:
          'Valid, aligned authentication proves the alert genuinely originated from the bank’s servers.',
      },
      'c9-ev-sem-pedido-dados': {
        title: 'Zero login links, passwords, or Pix demands',
        summary: 'Message simply advises opening the official app on your own or calling the card-back number.',
        detailedObservation:
          'Unlike phishing traps, there is no "unlock here" button, zero password or SMS prompt, and explicit guidance to verify independently.',
        sourceLabel: 'CaixaPostal · Email Body',
        rawMetadata: [
          { label: 'External Links', value: 'None whatsoever' },
          { label: 'Guidance', value: 'Open official app or call card number' },
        ],
        reportExplanation:
          'Authentic bank security alerts direct users to their own installed app rather than pushing clickable login forms.',
      },
      'c9-ev-dominio-ev-antigo': {
        title: 'Domain bancohorizonte.example established ~8 years with Org SSL',
        summary: 'Organizational certificate issued to Banco Horizonte S.A. on a 2,940-day-old domain.',
        detailedObservation:
          'The official Banco Horizonte portal shows an 8-year registration, real banking CNPJ, and published policy confirming link-free preventive alerts.',
        sourceLabel: 'NavegaBR · Official Banco Horizonte',
        rawMetadata: [
          { label: 'Domain', value: 'bancohorizonte.example' },
          { label: 'Age', value: '2,940 days (~8 years)' },
          { label: 'Certificate', value: 'Organizational (valid_org)' },
        ],
        reportExplanation:
          'The portal checked is the institution’s long-standing official banking domain.',
      },
      'c9-ev-lancamento-nuvem': {
        title: 'Actual R$ 1.00 micro-check logged on local card statement',
        summary: 'ConsultaLocal records the "NuvemSegura Annual" pre-auth at 02:13 followed by automatic hold.',
        detailedObservation:
          'Card statement ending 4821 in ConsultaLocal explicitly logs a R$ 1.00 pre-authorization from "NuvemSegura Annual" at 02:13 and the preventive hold at 02:14.',
        sourceLabel: 'ConsultaLocal · Statement Card 4821',
        rawMetadata: [
          { label: 'Merchant', value: 'NuvemSegura Annual (Check)' },
          { label: 'Timestamp', value: 'Today, 02:13 (R$ 1.00)' },
          { label: 'Status', value: 'Held preventively' },
        ],
        reportExplanation:
          'The charge sits directly on his real card statement, confirming the exact trigger for the alert.',
      },
      'c9-ev-msg-filha': {
        title: 'Prior family chat confirms scheduled cloud backup renewal',
        summary: 'Eduardo’s daughter reminded him earlier this week that the backup subscription renews today.',
        detailedObservation:
          'In ZapVer, Marina reminded him that their shared family photo storage ("NuvemSegura") is billed to his card and auto-renews this week.',
        sourceLabel: 'ZapVer · Marina (Daughter)',
        rawMetadata: [
          { label: 'Service', value: 'NuvemSegura Family Backup' },
          { label: 'Schedule', value: 'Renews this week' },
        ],
        reportExplanation:
          'Family context connects every dot cleanly with no loose ends.',
      },
    },
    domainRecords: {
      'bancohorizonte.example': {
        createdAtLabel: 'Registered 8 years ago',
        registrantName: 'Banco Horizonte S.A.',
        sslNote: 'Valid organizational EV certificate issued to Banco Horizonte S.A.',
        riskNotes: [],
        trustNotes: [
          'Established banking domain active nearly a decade.',
          'Public policy states security alerts never include clickable login links.',
        ],
      },
    },
    identityRecords: {
      'seguranca@bancohorizonte.example': {
        entityName: 'Antifraud Desk · Banco Horizonte S.A.',
        summary: 'Valid SPF and DKIM signed directly by the bank’s official domain.',
        details: [
          { label: 'SPF', value: 'PASS' },
          { label: 'DKIM', value: 'PASS' },
          { label: 'Return-Path', value: 'noreply-sec@bancohorizonte.example' },
        ],
      },
    },
    crossCheckRules: {
      'c9-cc-auth-vs-dominio': {
        title: 'Bank Authentication Confirmed on Official Domain',
        explanation:
          'The email clears SPF and DKIM on Banco Horizonte S.A.’s established 8-year banking domain.',
      },
      'c9-cc-extrato-vs-orientacao': {
        title: 'Alert Matches Real Statement Entry Without Asking for Passwords',
        explanation:
          'The R$ 1.00 hold appears on his real ConsultaLocal statement and the alert instructs manual app review with zero bait links.',
      },
    },
    emails: {
      'c9-em1': {
        fromName: 'Banco Horizonte Security',
        subject: 'Notice: Preventive lock on card ending 4821 (02:14)',
        timestamp: 'Today, 02:14',
        preview: 'We spotted a R$ 1.00 attempt outside your usual hours.',
        paragraphs: [
          'Hello, Eduardo. At 02:13 today we detected a R$ 1.00 pre-authorization attempt ("NuvemSegura Annual") on your card ending 4821.',
          'For your protection, the card remains temporarily locked. We NEVER ask for passwords, tokens, or transfers via email.',
          'To confirm whether you recognize this charge, open the Banco Horizonte app yourself on your phone or call the number printed on the back of your card.',
        ],
        bodyEvidenceMatchTexts: {
          'c9-ev-sem-pedido-dados': 'open the Banco Horizonte app yourself',
          'c9-ev-horario-estranho': '02:13 today',
        },
      },
    },
    messages: {
      'chat-eduardo-c9': {
        contactName: 'Mr. Eduardo',
        contactSubtitle: 'Online · Neighbor',
        items: {
          'c9-m1': {
            sender: 'Mr. Eduardo',
            text: 'Morning, {player}! What a fright: woke up to this bank email at 02:14 mentioning R$ 1.00 and a card lock. Almost deleted it as phishing, figured I’d check first.',
          },
        },
      },
      'chat-marina-c9': {
        contactName: 'Marina (Daughter)',
        contactSubtitle: 'Family',
        items: {
          'c9-mm1': {
            sender: 'Marina (Daughter)',
            text: 'Dad, just a heads-up that our annual NuvemSegura family photo backup renews this week on your card ending 4821, okay? Any tiny check on the statement is from that.',
          },
        },
        replyChoices: {
          'c9-reply-confirmar-nuvem': {
            label: 'Marina, did the NuvemSegura charge hit card 4821 today at 02:13?',
            responseSender: 'Marina (Daughter)',
            responseText:
              'Yes, Dad! It just showed up here on the family account annual receipt for card ending 4821. Safe to confirm directly inside the Banco Horizonte app!',
          },
        },
      },
    },
    phoneNotifications: {
      'c9-notif-banco-app': {
        appLabel: 'Banco Horizonte App · Card 4821',
        title: 'Pre-authorization held: R$ 1.00 at NuvemSegura Annual',
        body: 'Protocol AUTH-NS-4821 at 02:13. Confirm directly here in the app without tapping external links.',
        timestamp: 'Today, 02:14',
        senderMeta: 'Official Banco Horizonte S.A. App',
      },
    },
    browser: {
      bookmarks: [
        { label: 'Banco Horizonte Security', url: 'https://bancohorizonte.example/seguranca' },
        { label: 'AchaTudo', url: 'https://achatudo.example' },
      ],
      searchIndex: {
        'c9-s1': {
          title: 'Banco Horizonte S.A. — Official Preventive Alert Center',
          snippet: 'How to recognize legitimate 24/7 automated antifraud alerts.',
        },
      },
      pages: {
        'https://bancohorizonte.example/seguranca': {
          title: 'Security Center — Banco Horizonte S.A.',
          siteName: 'Banco Horizonte',
          navLinks: ['Personal', 'Security', 'Official Channels'],
          heroTitle: 'How Banco Horizonte preventive alerts work',
          heroSubtitle: 'Continuous 24/7 monitoring without sending authentication links.',
          sections: {
            'c9-p1-s1': {
              heading: 'Our email notification standard',
              body: 'When a transaction occurs overnight or as a pre-authorization check (such as R$ 1.00), our system emails from seguranca@bancohorizonte.example asking you to open the app manually — with zero login buttons inside the email.',
            },
          },
          footerLegal: {
            companyName: 'Banco Horizonte S.A.',
            cnpj: 'CNPJ 04.812.509/0001-10',
            address: 'Av. Brigadeiro Faria Lima, 3400 — Veridia, Cascadia',
          },
        },
      },
    },
    records: {
      'c9-rec1': {
        title: 'Pre-auth Card Ending 4821 — NuvemSegura Annual',
        subtitle: 'Real-Time Activity Log',
        date: 'Today, 02:13',
        statusLabel: 'Preventive Hold',
        details:
          'Recurring subscription validation check at 02:13. Antifraud placed a temporary preventive lock at 02:14 awaiting cardholder confirmation directly inside the official app.',
      },
    },
    verdictOptions: {
      'c9-v-fraud': {
        label: 'Bank Phishing Attempt',
        description: 'The 2 AM timestamp and lock notice prove this is a spoofed scam email.',
      },
      'c9-v-legit': {
        label: 'Legitimate Bank Alert',
        description: 'Valid SPF/DKIM headers, zero malicious links, and a matching statement entry confirm authenticity.',
      },
      'c9-v-inc': {
        label: 'Inconclusive',
        description: 'Neither the statement nor technical headers can verify the alert.',
      },
    },
    reasoningOptions: {
      'c9-r-1': 'Any bank email sent past midnight mentioning a blocked card must automatically be treated as fraud.',
      'c9-r-2':
        'The alert is genuine: SPF/DKIM clear the official 8-year domain, there are no credential links, and the R$ 1.00 hold matches the cloud backup renewal on his statement.',
      'c9-r-3': 'Just click inside the app without checking headers or statements because R$ 1.00 is small.',
    },
    progressiveHints: {
      targetApp: 'email',
      level1:
        'Don’t let the 02:14 AM timestamp rattle you: inspect the email headers in CaixaPostal and check whether the body includes any link asking for passwords, IDs, or Pix.',
      level2:
        'Verify bancohorizonte.example in Domain Analyzer, check card 4821’s real statement in Local Records, and read the family chat in ZapVer.',
      level3:
        'If SPF/DKIM pass cleanly, the notice tells you to open the app directly with zero credential links, and the R$ 1.00 charge matches his daughter’s backup mention, is it phishing or real?',
    },
    aftermath: {
      correctTitle: 'Renewal verified safely via the official app',
      correctNarrative:
        'Mr. Eduardo opened the official Banco Horizonte app directly on his phone (never via an email link), approved the NuvemSegura renewal, and kept the family photo archive online.',
      incorrectTitle: 'Unnecessary card cancellation disrupted backup',
      incorrectNarrative:
        'Treating a verified bank alert as phishing without checking headers or statements led Mr. Eduardo to cancel his card needlessly and stall the family cloud renewal.',
      keyTakeaways: [
        'Healthy skepticism means checking real evidence rather than reacting purely to an unusual hour.',
        'Genuine bank alerts never push login forms, password resets, or Pix buttons — they tell you to open the app yourself.',
        'Cross-checking email headers (SPF/DKIM) with your actual statement separates true alerts from phishing.',
      ],
    },
  },

  'case-10-o-recorte-viral': {
    title: 'The Viral Clip',
    subtitle: 'A 9-second clip claims automatic residential power-bill fines start Monday',
    categoryLabel: 'Viral Misinformation',
    difficulty: 'Advanced',
    briefing:
      'Neighbors are panicking over a 9-second ConectaBR video showing a councilmember saying "anyone who fails to regularize by Friday pays an automatic fine Monday." The caption claims it is a new residential electricity fee. Júlia, moderator of the street chat, must verify before pinning it.',
    protagonistNote:
      'No bank slip or Pix key here. The trap is missing context: lifting a real quote from another topic and slapping an alarming caption over it. Time to open TelaFio and track down the unedited session.',
    callerQuote:
      '{player}, our street group is demanding I pin this clip at the top! That’s clearly City Council and his real voice — yet something about a sudden 9-second cut feels off.',
    structuredBriefing: {
      situation:
        'A 9-second ConectaBR video shows a city councilmember mentioning an automatic fine while the caption claims residential electric bills will be fined Monday.',
      context:
        'Neighborhood residents want Júlia to pin the clip in their street group because both the speaker and chamber setting look authentic.',
      goal:
        'Find the unedited recording, check the hearing date and actual subject, and compare with municipal statute records.',
      startingPoint:
        'Start in ConectaBR to inspect the viral post, then open TelaFio to examine the full session archive.',
    },
    objectives: {
      'c10-obj-post': {
        title: 'Inspect the viral clip and posting account',
        description: 'Examine the caption, edit cut, and bio on @alerta_urbano_agora in ConectaBR.',
      },
      'c10-obj-video-integral': {
        title: 'Watch the full public hearing archive in TelaFio',
        description: 'Play the unedited video to verify the original date and actual topic discussed.',
      },
      'c10-obj-prefeitura': {
        title: 'Check official city notices and fact-checks in NavegaBR',
        description: 'Read prefeituracidade.example or folhadarede.example regarding Law 4,812.',
      },
      'c10-obj-opt-id': {
        title: 'Look up the aggregator page in Identity',
        description: 'Check @alerta_urbano_agora for editorial transparency or masthead records.',
      },
      'c10-obj-opt-grupo': {
        title: 'Ask the neighborhood chat for the date and statute number',
        description: 'Reply in mobile ZapVer asking if any resident checked the hearing date or official decree number.',
      },
      'c10-obj-opt-cc': {
        title: 'Cross-check the short clip against the full hearing and statute',
        description: 'Record the discrepancy in the Cross-Check panel.',
      },
    },
    characters: {
      'julia-ferreira': {
        name: 'Júlia Ferreira',
        role: 'Requester · Neighborhood Moderator',
        personality: 'Conscientious, refuses to spread panic without checking the primary source.',
      },
      'alerta-urbano': {
        name: 'Alerta Urbano Agora',
        role: 'Sensationalist Aggregator Page',
        personality: 'Posts undated clips without official links to farm clicks and push paid guides.',
        phoneVerificationNote: 'Anonymous aggregator page with no newsroom phone, CNPJ, or press registration.',
      },
    },
    evidences: {
      'c10-ev-video-recortado': {
        title: 'Edited clip cuts out opening sentence, date, and actual subject',
        summary: 'Red banner screams "home energy fine," yet the audio starts mid-sentence.',
        detailedObservation:
          'The post by @alerta_urbano_agora crops the frame vertically to hide the podium backdrop and attaches a caption tying the penalty to home electric bills.',
        sourceLabel: 'ConectaBR · @alerta_urbano_agora',
        rawMetadata: [
          { label: 'Clip Length', value: '9 seconds (hard cut)' },
          { label: 'Cited Law / Source', value: 'None given' },
        ],
        reportExplanation:
          'Cropping out the subject of the sentence and session date manufactures false urgency out of thin air.',
      },
      'c10-ev-video-integral': {
        title: 'Full TelaFio broadcast was about heavy freight trucks in 2024',
        summary: 'Unedited public hearing reveals the speech covered commercial trucks (> 4 tons) downtown.',
        detailedObservation:
          'In the official Câmara Aberta archive on TelaFio (uploaded 14 months ago), the speaker reads rules for heavy haulers over 4 metric tons outside downtown delivery hours — zero mention of electricity or homes.',
        sourceLabel: 'TelaFio · Full Unedited Stream',
        rawMetadata: [
          { label: 'Original Upload', value: 'October 2024 (14 months ago)' },
          { label: 'Actual Subject', value: 'Heavy freight (> 4t) downtown' },
        ],
        reportExplanation:
          'Watching the full primary-source video completely dismantles the viral caption.',
      },
      'c10-ev-pagina-agregadora': {
        title: 'Anonymous page exploits panic to funnel paid guide clicks',
        summary: 'Profile @alerta_urbano_agora lists no editorial staff and pushes a paid "protection guide" in its bio.',
        detailedObservation:
          'Created 4 months ago, the account alternates unsourced alarmist headlines with sponsored consulting links.',
        sourceLabel: 'ConectaBR · Page Bio',
        rawMetadata: [
          { label: 'Handle', value: '@alerta_urbano_agora' },
          { label: 'Editorial Masthead', value: 'Not disclosed' },
        ],
        reportExplanation:
          'Anonymous click-farming pages profit from outraged shares without accountability.',
      },
      'c10-ev-checa-prefeitura': {
        title: 'Official Gazette confirms Law 4,812 applies solely to heavy freight',
        summary: 'Verified portal prefeituracidade.example debunks residential power fines and publishes the law text.',
        detailedObservation:
          'On the city’s verified portal (2,190 days old, Org SSL), a technical notice clarifies there is no automatic residential fine tied to electricity bills.',
        sourceLabel: 'NavegaBR · City Hall Portal',
        rawMetadata: [
          { label: 'Domain', value: 'prefeituracidade.example (2,190 days)' },
          { label: 'Actual Statute', value: 'Law 4,812/2025 — Heavy Freight (> 4t)' },
        ],
        reportExplanation:
          'Checking the enacted text on the official city domain eliminates all doubt.',
      },
      'c10-ev-materia-folha': {
        title: 'Folha da Rede fact-check documents recycled circulation of the rumor',
        summary: 'Fact-checking desk tracks how this same 2024 clip gets repackaged every few months.',
        detailedObservation:
          'Folha da Rede notes the identical hearing excerpt previously circulated as a fake water-bill tax rumor before being relabeled for electricity.',
        sourceLabel: 'NavegaBR · Folha da Rede Fact-Check',
        rawMetadata: [
          { label: 'Editorial Verdict', value: 'Out-of-Context Content' },
        ],
        reportExplanation:
          'Journalistic verification shows a recurring pattern of recycling this exact old clip.',
      },
      'c10-ev-pressao-repost': {
        title: 'Neighborhood chat pressure to forward immediately "just in case"',
        summary: 'Residents push Júlia to pin the video tonight without verifying.',
        detailedObservation:
          'ZapVer messages capture classic chain-rumor pressure ("better warn everyone even if unconfirmed").',
        sourceLabel: 'ZapVer · Acácias Street Group',
        rawMetadata: [
          { label: 'Social Trigger', value: 'Fear of missing a deadline' },
        ],
        reportExplanation:
          'Forwarding unverified scares "just in case" turns helpful neighbors into misinformation amplifiers.',
      },
      'c10-ev-tom-jornalistico': {
        title: 'Real council chamber footage with authentic, non-synthetic voice',
        summary: 'Neither audio nor face is a deepfake — the speech truly happened at City Hall.',
        detailedObservation:
          'Because no visual splice or AI voice clone exists, viewers hastily assume the surrounding caption must also be factual.',
        sourceLabel: 'ConectaBR · Attached Video',
        reportExplanation:
          'Not all manipulation fakes pixels; stripping genuine footage of its original context is one of the commonest disinformation tricks.',
      },
    },
    domainRecords: {
      'prefeituracidade.example': {
        createdAtLabel: 'Registered 6 years ago',
        registrantName: 'Municipal Government — Communications Office',
        sslNote: 'Validated official institutional certificate.',
        riskNotes: [],
        trustNotes: ['Official city portal hosting the complete municipal gazette archive.'],
      },
      'folhadarede.example': {
        createdAtLabel: 'Registered ~5 years ago',
        registrantName: 'Folha da Rede Jornalismo Digital Ltda.',
        sslNote: 'Validated editorial certificate.',
        riskNotes: [],
        trustNotes: ['Independent newsroom with dedicated fact-checking desk.'],
      },
    },
    identityRecords: {
      alertaurbanoagora: {
        entityName: 'Alerta Urbano Agora (Anonymous Page)',
        summary: 'Anonymous profile created 4 months ago with no masthead or press registration.',
        details: [
          { label: 'Handle', value: '@alerta_urbano_agora' },
          { label: 'Transparency', value: 'No named editors or CNPJ listed' },
          { label: 'Commercial Tie', value: 'Affiliate guide link in bio' },
        ],
      },
    },
    crossCheckRules: {
      'c10-cc-recorte-vs-integral': {
        title: 'Viral Clip Debunked by Full Recording',
        explanation:
          'The full TelaFio broadcast proves the remark was recorded in October 2024 about heavy trucks, never electric bills.',
      },
      'c10-cc-integral-vs-lei': {
        title: 'Full Video Confirmed by Official Gazette',
        explanation:
          'Both the full hearing and Law 4,812 on the official city portal apply strictly to freight vehicles over 4 tons.',
      },
    },
    social: {
      'social-alerta-urbano': {
        displayName: 'Alerta Urbano Agora',
        bio: 'Breaking news TV won’t air! Download our Protection Guide in bio.',
        accountCreated: 'Created 4 months ago',
        followers: '48.2K',
        posts: {
          'c10-sp-viral': {
            timestamp: '3 hours ago',
            caption:
              'OUTRAGEOUS!! Automatic electric-bill fines start THIS MONDAY for anyone who skips registration! Share before they delete it!',
            comments: {
              'c10-cm1': {
                text: 'Oh no, that really is the councilmember’s voice, forwarding to our street group right now!',
              },
              'c10-cm2': {
                text: 'What law number is this? Couldn’t find anything on City Hall’s website.',
              },
            },
          },
        },
      },
      'social-julia-c10': {
        displayName: 'Acácias Street Association',
        bio: 'Verified neighborhood public notices · Moderator: Júlia Ferreira.',
        accountCreated: 'Created Mar/2021',
        followers: '2.1K',
        posts: {
          'c10-sp-julia': {
            timestamp: 'Yesterday',
            caption: 'Square cleanup volunteer meet-up this Sunday at 9 AM — bring water!',
            comments: {},
          },
        },
      },
    },
    videos: {
      'vid-case10-audiencia-publica': {
        title: 'Full Archive · Public Hearing: Downtown Heavy Freight Traffic (Oct/2024)',
        channelBio: 'Complete, unedited municipal public hearing recordings.',
        publishedLabel: 'October 10, 2024 (14 months ago)',
        description:
          'Unedited archive starting at 18:40 of the urban logistics hearing. The approved text regulates commercial trucks over 4 tons operating outside permitted downtown hours. Zero impact on homes or power bills.',
        inspectLabel: 'Inspect upload date and full audio context',
        scenes: {
          'c10-v1-s1': {
            headline: 'Official Archive · 10/10/2024 · 18:35',
            subline: 'Agenda: Downtown Restriction Zone for Trucks Over 4 Tons.',
            caption: '"Regarding heavy freight hauling above 4 metric tons in the central district..."',
          },
          'c10-v1-s2': {
            headline: 'Snippet isolated by viral clip (18:48)',
            subline: 'Notice the words immediately before the automatic-fine line.',
            caption: '"...freight carriers who fail to regularize routes by Friday pay an automatic fine Monday."',
          },
          'c10-v1-s3': {
            headline: 'Law 4,812 Summary · Commercial Fleets > 4t Only',
            subline: 'Zero impact on homes or electric bills.',
            caption: '"This rule applies solely to heavy commercial fleets, with no effect on residents."',
          },
        },
        comments: {
          'c10-vc1': {
            timestampLabel: 'Just now',
            text: 'Found the original hearing! The clip was from 2024 about heavy trucks, nothing to do with electric bills!',
          },
        },
      },
      'vid-case10-checagem-corte': {
        title: 'How 9-second clips manufacture rumors from real speeches',
        channelBio: 'Media literacy and critical evaluation of viral posts.',
        publishedLabel: '2 weeks ago',
        description:
          'Why out-of-context real clips fool more people than sloppy edits: the voice and face are real, while the caption rewrites the topic.',
        scenes: {
          'c10-v2-s1': {
            headline: 'Real footage + invented caption = ideal trap',
            subline: 'Always ask: who spoke, when, and about what?',
            caption: 'Whenever a clip starts mid-sentence without a date, track down the full recording.',
          },
          'c10-v2-s2': {
            headline: 'Read the official statute before forwarding',
            subline: 'Real ordinances always carry decree numbers in the Official Gazette.',
            caption: 'No law number and no official link? Don’t hit forward.',
          },
        },
        comments: {},
      },
    },
    browser: {
      bookmarks: [
        { label: 'Folha Fact-Check', url: 'https://folhadarede.example/checagem/multa-energia' },
        { label: 'City Hall Official', url: 'https://prefeituracidade.example/transparencia' },
        { label: 'AchaTudo', url: 'https://achatudo.example' },
      ],
      searchIndex: {
        'c10-s1': {
          title: 'Fact-Check · "Electric-bill fine" clip lifts 2024 speech out of context',
          snippet: 'Viral edit recycles old freight hearing to trigger neighborhood panic.',
        },
        'c10-s2': {
          title: 'City Hall — Official Clarification on Law 4,812/2025 & Power Bills',
          snippet: 'Public notice: statute covers solely heavy commercial freight (> 4t).',
        },
      },
      pages: {
        'https://folhadarede.example/checagem/multa-energia': {
          title: 'Fact-Check: False that viral clip announces home power-bill fines — Folha da Rede',
          siteName: 'Folha da Rede',
          navLinks: ['Fact-Check', 'City', 'Field Guide'],
          heroTitle: 'FALSE: Viral clip does not announce residential electric-bill fines',
          heroSubtitle: 'Excerpt was clipped from an October 2024 hearing on heavy truck routes.',
          sections: {
            'c10-fr-s1': {
              heading: 'What we verified',
              body: 'The 9-second cut omits the speaker’s opening context in TelaFio’s public archive. The exact same clip previously circulated falsely tied to water bills.',
              ctaLabel: 'Read City Hall notice',
            },
          },
          footerLegal: {
            companyName: 'Folha da Rede Jornalismo Digital Ltda.',
            cnpj: 'CNPJ 19.442.810/0001-08',
            address: 'Grand Avenue, 1410 — Veridia, Cascadia',
          },
        },
        'https://prefeituracidade.example/transparencia': {
          title: 'Transparency Portal · Official Law 4,812 Clarification — City Hall',
          siteName: 'City Hall',
          navLinks: ['Gazette', 'Statutes', 'Notices'],
          heroTitle: 'Public Notice · No residential electricity fine exists',
          heroSubtitle: 'Official Portal · prefeituracidade.example',
          sections: {
            'c10-pm-s1': {
              heading: 'Full scope of Municipal Law 4,812',
              body: 'Law 4,812 regulates solely freight carriers and vehicles exceeding 4 metric tons inside the central zone. There is no fee, registry, or residential fine linked to electricity.',
            },
          },
          footerLegal: {
            companyName: 'Municipal Government (Simulated)',
            cnpj: 'Municipal Public Agency',
            address: 'Praça Cívica — Downtown',
          },
        },
      },
    },
    messages: {
      'chat-bairro-c10': {
        contactName: 'Acácias Street Group',
        contactSubtitle: 'Júlia Ferreira + 38 residents',
        items: {
          'c10-m1': {
            sender: 'Mr. Geraldo (House 18)',
            text: 'Júlia!! Pin that @alerta_urbano_agora video to the official association feed NOW! The councilmember literally says an automatic power fine starts Monday!',
          },
          'c10-m2': {
            sender: 'Júlia Ferreira',
            text: 'Easy everyone — I’m checking the full recording before posting anything official so we don’t spread false panic.',
          },
        },
        replyChoices: {
          'c10-reply-pedir-lei': {
            label: 'Does anyone here have the session date or statute number in the Official Gazette?',
            responseSender: 'Mr. Geraldo (House 18)',
            responseText:
              'Whoa, nobody checked the date or law number at all... We just saw the 9-second clip on ConectaBR and got spooked!',
          },
        },
      },
    },
    phoneNotifications: {
      'c10-notif-viral': {
        appLabel: 'ConectaBR · Trending',
        title: '@alerta_urbano_agora clip passed 18,000 likes',
        body: 'Post claims automatic electric-bill fines start Monday, citing no official source.',
        timestamp: '19:01',
        senderMeta: '@alerta_urbano_agora · Anonymous page with no masthead',
      },
      'c10-notif-grupo': {
        appLabel: 'ZapVer · Acácias Street',
        title: 'Group pressure to pin the viral clip at the top',
        body: 'Júlia Ferreira holds off on pinning while you inspect the full archive in TelaFio.',
        timestamp: '19:06',
      },
    },
    verdictOptions: {
      'c10-v-fraud': {
        label: 'Manipulated / Out-of-Context Media',
        description: 'The video itself is real, yet the 9-second edit stripped date and topic (2024 freight trucks) to manufacture panic.',
      },
      'c10-v-legit': {
        label: 'Confirmed News / Real Alert',
        description: 'A real official is speaking on camera, so the electric fine takes effect Monday.',
      },
      'c10-v-inc': {
        label: 'Inconclusive',
        description: 'Neither the full speech nor the municipal statute can be located.',
      },
    },
    reasoningOptions: {
      'c10-r-1': 'Since neither the voice nor footage is AI-generated, the residential fine is real and should be shared.',
      'c10-r-2':
        'This is out-of-context disinformation: the full Oct/2024 TelaFio stream and prefeituracidade.example prove the remark covered only heavy freight trucks, never electric bills.',
      'c10-r-3': 'Even if questionable, sharing it in the street group just in case is safer.',
    },
    progressiveHints: {
      targetApp: 'videos',
      level1:
        'The voice in ConectaBR’s clip is genuine, yet notice the abrupt cut mid-sentence with no date or bill number. Open TelaFio to track down the full hearing.',
      level2:
        'Watch the full public hearing timeline in TelaFio and read City Hall’s official clarification on prefeituracidade.example in NavegaBR.',
      level3:
        'If the real audio came from an older session about heavy cargo trucks rather than home power bills, does pinning the cropped clip inform neighbors or mislead them?',
    },
    aftermath: {
      correctTitle: 'Misinformation halted with primary sources attached',
      correctNarrative:
        'Júlia posted the full TelaFio hearing beside City Hall’s official clarification. Within minutes, neighbors saw how a 9-second crop had flipped the subject — and panic vanished.',
      incorrectTitle: 'Panic amplified through trusted neighborhood feed',
      incorrectNarrative:
        'Without verifying the unedited broadcast, the association’s respected account ended up amplifying a recycled 2024 rumor, pushing neighbors onto the clickbait page’s ad links.',
      keyTakeaways: [
        'Absence of AI or deepfake editing doesn’t make a post true — stripping real footage of context is a leading disinformation tactic.',
        'Always track down the full recording, original date, and cited statute before forwarding alarming clips.',
        'Distrust short vertical edits that cut right after a hook with no preceding sentence or official decree number.',
      ],
    },
  },

  'case-11-versoes-cruzadas': {
    title: 'Crossed Versions',
    subtitle: 'Freelancer faces a R$ 1,200 legal demand over a typeface she recalls downloading free',
    categoryLabel: 'Copyright Extortion',
    difficulty: 'Advanced',
    briefing:
      'Graphic designer Gabi Nogueira received a formal-sounding email demanding a R$ 1,200 settlement within 48 hours over alleged unlicensed commercial use of the "Cascadia Sans" font in a February project. She is fairly sure she only used open-licensed fonts in March — reconstruct the true timeline across Local Files, Email, Browser, and Records.',
    protagonistNote:
      'You can’t crack this from one screenshot. The demand blends a fabricated date with intimidating legal jargon. Let’s inspect Gabi’s project folder, the saved license file, the original font repository, and her tax records.',
    callerQuote:
      '{player}, look at this email from "Editora Vértice" demanding R$ 1,200 in 48 hours because I supposedly published a menu on February 2 with a paid font! Yet I’m sure I used a free font... can we prove it from my files?',
    structuredBriefing: {
      situation:
        'Gabi Nogueira received a 48-hour settlement notice demanding R$ 1,200 over alleged unlicensed use of "Cascadia Sans" on February 2.',
      context:
        'She remembers designing the Padaria Aurora menu in March using a free font, though the notice cites Copyright Statute articles.',
      goal:
        'Reconstruct the project timeline across local contracts and licenses, tax invoices, the original font repository, and the claimant’s infrastructure.',
      startingPoint:
        'Start in Local Files to check the signed date on the Padaria Aurora contract and saved font license.',
    },
    objectives: {
      'c11-obj-contrato': {
        title: 'Read the local contract to verify project dates',
        description: 'Open contrato_padaria_aurora.md in Local Files and compare with the claimed date.',
      },
      'c11-obj-licenca': {
        title: 'Inspect the archived font license and creator site',
        description: 'Read SERIDO_SANS_OFL_LICENSE.txt in Local Files or visit tipografialivre.example in NavegaBR.',
      },
      'c11-obj-dominio-cobranca': {
        title: 'Inspect the claimant domain and sender headers',
        description: 'Check editoravertice-juridico.example in Verification Tools.',
      },
      'c11-obj-opt-nfe': {
        title: 'Verify the service invoice date in ConsultaLocal',
        description: 'Check billing records for Padaria Aurora (CNPJ 41.209.514/0001-88).',
      },
      'c11-obj-opt-sms': {
        title: 'Inspect the billing SMS and client contact on mobile',
        description: 'Open Notifications or Contacts on the smartphone to check the 48h notice and Padaria Aurora’s record.',
      },
      'c11-obj-opt-cc': {
        title: 'Cross-check contract, license, and claimant domain',
        description: 'Compare the true timeline against the demand in the Cross-Check panel.',
      },
    },
    characters: {
      'gabi-nogueira': {
        name: 'Gabi Nogueira',
        role: 'Requester · Freelance Graphic Designer',
        personality: 'Organized with local project files and contracts, rattled by legal threats.',
      },
      'padaria-aurora': {
        name: 'Padaria Aurora (Mr. Antônio)',
        role: 'Genuine Client · Padaria Aurora Artesanal ME',
        personality: 'Local neighborhood bakery owner; hired Gabi for the menu redesign in March 2026.',
        phoneVerificationNote: 'CNPJ 41.209.514/0001-88 · Menu project contracted only on 14/03/2026 and billed on NF-e #118 on 19/03/2026.',
      },
    },
    evidences: {
      'c11-ev-cronologia-contrato': {
        title: 'Local contract proves project started 14/03/2026',
        summary: 'File contrato_padaria_aurora.md logs project kickoff more than a month after the claimed infringement date.',
        detailedObservation:
          'Stored in Gabi’s Documents folder, the Padaria Aurora contract was signed 14/03/2026 and delivered 19/03/2026 — making any February 2 publication impossible.',
        sourceLabel: 'Local Files · Project Contract',
        rawMetadata: [
          { label: 'File', value: 'contrato_padaria_aurora.md' },
          { label: 'Actual Dates', value: '14/03/2026 to 19/03/2026' },
          { label: 'Accused Date', value: '02/02/2026' },
        ],
        reportExplanation:
          'Local project documentation directly refutes the fabricated infringement date.',
      },
      'c11-ev-licenca-ofl': {
        title: 'Archived SIL OFL 1.1 license authorizes free commercial use',
        summary: 'SERIDO_SANS_OFL_LICENSE.txt saved with the download grants royalty-free commercial rights.',
        detailedObservation:
          'Preserved in Downloads, the license file from `tipografialivre.example` falls under SIL Open Font License 1.1 — permitting unrestricted commercial design work.',
        sourceLabel: 'Local Files · SIL OFL 1.1 License',
        rawMetadata: [
          { label: 'Font', value: 'Cascadia Sans v1.4' },
          { label: 'Official License', value: 'SIL Open Font License 1.1' },
        ],
        reportExplanation:
          'The original open font license completely voids any private commercial demand.',
      },
      'c11-ev-email-troll': {
        title: 'Settlement notice shows SPF SOFTFAIL, DKIM NONE, and external Reply-To',
        summary: 'Email from notificacoes@editoravertice-juridico.example fails auth and replies to a generic inbox.',
        detailedObservation:
          'Beyond the 48-hour pressure for R$ 1,200, headers show `SPF: SOFTFAIL`, `DKIM: NONE`, and `Reply-To` pointed at `acordos.rapidos.sp@correio.example`.',
        sourceLabel: 'CaixaPostal · Editora Vértice',
        rawMetadata: [
          { label: 'SPF / DKIM', value: 'SOFTFAIL / NONE' },
          { label: 'Reply-To', value: 'acordos.rapidos.sp@correio.example' },
        ],
        reportExplanation:
          'Weak authentication and generic reply routing are hallmarks of copyright-trolling extortion.',
      },
      'c11-ev-dominio-vertice': {
        title: 'Domain editoravertice-juridico.example registered only 9 days ago',
        summary: 'Alleged law firm site displays no bar registration or CNPJ — only a static settlement page.',
        detailedObservation:
          'Inspecting `editoravertice-juridico.example` shows a 9-day-old domain with redacted registrant and no legal firm credentials.',
        sourceLabel: 'NavegaBR · Editora Vértice Legal',
        rawMetadata: [
          { label: 'Domain', value: 'editoravertice-juridico.example' },
          { label: 'Age', value: '9 days' },
        ],
        reportExplanation:
          'A 9-day-old legal domain lacking bar credentials reveals a disposable extortion front.',
      },
      'c11-ev-repositorio-fonte': {
        title: 'Official creator at TipografiaLivre confirms free use & warns of extortion',
        summary: 'Original font page (5 years online) posts a public warning against third-party fee demands.',
        detailedObservation:
          'At `tipografialivre.example/fontes/cascadia-sans`, the foundry explicitly states it never granted exclusive rights to "Editora Vértice" and advises ignoring fake demands.',
        sourceLabel: 'NavegaBR · Official TipografiaLivre',
        rawMetadata: [
          { label: 'Original Repo', value: 'tipografialivre.example (1,850 days)' },
          { label: 'Creator Notice', value: '100% free commercial license' },
        ],
        reportExplanation:
          'The font’s own creator publicly disavows the settlement demand.',
      },
      'c11-ev-consulta-padaria': {
        title: 'Service invoice issued 19/03/2026 confirms real timeline',
        summary: 'ConsultaLocal verifies Padaria Aurora’s CNPJ and March billing date.',
        detailedObservation:
          'Gabi’s billing log shows service NF-e #118 for Padaria Aurora Artesanal ME (CNPJ 41.209.514/0001-88) issued 19/03/2026.',
        sourceLabel: 'ConsultaLocal · Invoices & Contracts',
        rawMetadata: [
          { label: 'Client CNPJ', value: '41.209.514/0001-88' },
          { label: 'NF-e Issued', value: '19/03/2026' },
        ],
        reportExplanation:
          'Official tax records corroborate the local contract, sealing the real timeline.',
      },
      'c11-ev-jargao-juridico': {
        title: 'Formal citations of Copyright Statute (Law 9,610/98)',
        summary: 'Uses intimidating legal phrasing ("extrajudicial notice", "damages") to pressure payment.',
        detailedObservation:
          'Quoting real statute numbers does not make an invented claim valid — it is purely psychological intimidation.',
        sourceLabel: 'CaixaPostal · Legal Phrasing',
        reportExplanation:
          'Extortion campaigns weaponize formal legal terms to deter calm checking of dates and licenses.',
      },
    },
    domainRecords: {
      'editoravertice-juridico.example': {
        createdAtLabel: 'Registered 9 days ago',
        registrantName: 'Private / Redacted',
        sslNote: 'Newly issued basic SSL without business validation.',
        riskNotes: [
          'Legal domain created only 9 days ago.',
          'Lists neither bar association ID nor law-firm CNPJ.',
        ],
        trustNotes: [],
      },
      'tipografialivre.example': {
        createdAtLabel: 'Registered ~5 years ago',
        registrantName: 'Coletivo Tipografia Livre BR',
        sslNote: 'Valid certificate belonging to the Brazilian open-font collective.',
        riskNotes: [],
        trustNotes: [
          'Official open-font repository established 5 years ago.',
          'Publishes transparent SIL OFL 1.1 licensing terms.',
        ],
      },
    },
    identityRecords: {
      'notificacoes@editoravertice-juridico.example': {
        entityName: 'Unauthenticated Sender · Express Settlement',
        summary: 'SPF SOFTFAIL, missing DKIM, and Reply-To pointed to free webmail.',
        details: [
          { label: 'SPF', value: 'SOFTFAIL' },
          { label: 'DKIM', value: 'NONE' },
          { label: 'Reply-To', value: 'acordos.rapidos.sp@correio.example' },
        ],
      },
      '41209514000188': {
        entityName: 'Padaria Aurora Artesanal ME',
        summary: 'Genuine client of Gabi Nogueira with design invoice billed 19/03/2026.',
        details: [
          { label: 'CNPJ', value: '41.209.514/0001-88' },
          { label: 'Service Invoice', value: '#118 · Issued 19/03/2026' },
        ],
      },
    },
    crossCheckRules: {
      'c11-cc-data-contrato': {
        title: 'True Timeline Proven (Mar 14 to Mar 19)',
        explanation:
          'Both the local contract and official tax invoice prove the bakery project began in March 2026 — making a Feb 2 claim physically impossible.',
      },
      'c11-cc-licenca-vs-repositorio': {
        title: 'SIL OFL Free License Confirmed at Source',
        explanation:
          'The license saved in Gabi’s downloads matches the original foundry repository and invalidates any commercial royalty claim.',
      },
      'c11-cc-cobranca-vs-dominio': {
        title: 'Disposable Extortion Infrastructure',
        explanation:
          'An SPF SOFTFAIL notice tied to a 9-day-old domain lacking legal registration fits classic copyright-troll extortion.',
      },
    },
    files: {
      'c11-file-contrato': {
        modifiedLabel: '14/03/2026, 11:20',
        preview: 'Visual design service agreement · Padaria Aurora.',
        inspectLabel: 'Inspect dates and terms in local contract',
        content: `# GRAPHIC DESIGN AGREEMENT — BRANDING & MENU

**Client:** Padaria Aurora Artesanal ME (CNPJ 41.209.514/0001-88)
**Designer:** Gabi Nogueira Design MEI
**Signed Date:** March 14, 2026
**Final Delivery:** March 19, 2026

## Scope
Print menu and digital assets built strictly with open-licensed typefaces (SIL OFL 1.1).`,
      },
      'c11-file-licenca': {
        modifiedLabel: '15/03/2026, 16:45',
        preview: 'SIL Open Font License 1.1 text — Cascadia Sans.',
        inspectLabel: 'Inspect downloaded font license terms',
        content: `SIL OPEN FONT LICENSE Version 1.1
Package: Cascadia Sans v1.4 (cascadia-sans-1.4.zip)
Official Source: https://tipografialivre.example/fontes/cascadia-sans
Local Download Date: 15/03/2026

PERMISSION:
Permission is granted free of charge, worldwide and perpetually, for personal and COMMERCIAL use in print, logos, and digital works without royalties.`,
      },
      'c11-file-log': {
        modifiedLabel: '19/03/2026, 17:10',
        preview: 'Export log for final print-ready files.',
        content: `[2026-03-14 11:20] Project created: aurora-cardapio-v1
[2026-03-15 16:45] Font imported: SeridoSans-Regular.ttf (SIL OFL 1.1)
[2026-03-19 17:08] Final PDF exported and approved by client
[2026-03-19 17:12] Service invoice #118 issued`,
      },
    },
    emails: {
      'c11-em1': {
        fromName: 'Legal Dept · Editora Vértice',
        subject: 'EXTRAJUDICIAL NOTICE #4490 — Unlicensed font usage (48h deadline)',
        timestamp: 'Today, 09:05',
        preview: 'Detected unlicensed use of Cascadia Sans on 02/02/2026.',
        paragraphs: [
          'To Ms. Gabriela Nogueira. Per visual audit, we identified on February 2, 2026 publication of the Padaria Aurora menu using copyrighted typeface "Cascadia Sans", violating Copyright Law No. 9,610/98.',
          'To avoid immediate litigation seeking R$ 9,500.00 in damages, we offer an amicable settlement of R$ 1,200.00 payable within 48 hours via the portal below.',
        ],
        bodyEvidenceMatchTexts: {
          'c11-ev-jargao-juridico': 'Copyright Law No. 9,610/98',
        },
        ctaLabel: 'Issue Settlement Slip — R$ 1,200',
      },
    },
    browser: {
      bookmarks: [
        { label: 'Settlement Portal', url: 'https://editoravertice-juridico.example/acordo-4490' },
        { label: 'TipografiaLivre Official', url: 'https://tipografialivre.example/fontes/cascadia-sans' },
        { label: 'AchaTudo', url: 'https://achatudo.example' },
      ],
      searchIndex: {
        'c11-s1': {
          title: 'TipografiaLivre BR — Cascadia Sans (SIL Open Font License 1.1)',
          snippet: 'Free official download for personal & commercial use + scam extortion warning.',
        },
        'c11-s2': {
          title: 'Editora Vértice · Extrajudicial Settlement Portal',
          snippet: 'Express Pix settlement for copyright notices.',
        },
      },
      pages: {
        'https://editoravertice-juridico.example/acordo-4490': {
          title: 'Extrajudicial Settlement #4490 — Editora Vértice Legal',
          siteName: 'Editora Vértice',
          navLinks: ['Protocol', 'Payment'],
          bannerText: 'Final Deadline: 48 hours for discounted extrajudicial settlement',
          heroTitle: 'Protocol #4490 — Copyright Regularization',
          heroSubtitle: 'Discounted settlement: R$ 1,200.00 via Pix or express slip.',
          sections: {
            'c11-p1-s1': {
              heading: 'Deadline Warning',
              body: 'After 48h the system automatically escalates to full statutory damages litigation.',
            },
          },
          footerLegal: {
            companyName: 'Vértice Representações Digitais',
            cnpj: 'Legal Registration Pending',
            address: 'Online Desk Only',
          },
        },
        'https://tipografialivre.example/fontes/cascadia-sans': {
          title: 'Cascadia Sans · Open Typeface Family — TipografiaLivre BR',
          siteName: 'TipografiaLivre BR',
          navLinks: ['Catalog', 'OFL License', 'Notices'],
          heroTitle: 'Cascadia Sans (v1.4) — Open Brazilian Typeface (SIL OFL 1.1)',
          heroSubtitle: 'Free to use in print, menus, branding, and web at zero cost.',
          sections: {
            'c11-p2-s1': {
              heading: 'Important author alert against fake fee demands',
              body: 'No publisher or "legal agency" is authorized to charge royalties for Cascadia Sans. Any email threatening fines over commercial use is an extortion attempt (copyright trolling).',
            },
          },
          footerLegal: {
            companyName: 'Coletivo Tipografia Livre BR',
            cnpj: 'Community Open Archive',
            address: 'Veridia, RN & Veridia, Cascadia',
          },
        },
      },
    },
    records: {
      'c11-rec1': {
        title: 'Service Invoice #118 — Padaria Aurora Artesanal ME',
        subtitle: 'Gabi Nogueira Fiscal Log',
        date: '19/03/2026',
        statusLabel: 'Issued',
        details:
          'CNPJ 41.209.514/0001-88 · Visual identity and menu design. Agreement signed 14/03/2026 and delivered 19/03/2026.',
      },
    },
    phoneNotifications: {
      'c11-notif-sms-cobranca': {
        appLabel: 'SMS · +55 11 91104-8820',
        title: 'EDITORA VÉRTICE: Settlement #4490 (R$ 1,200) expires in 48h',
        body: 'Cites Law 9,610/98 and demands prompt settlement at editoravertice-juridico.example/acordo-4490.',
        timestamp: '09:07',
        senderMeta: '+55 11 91104-8820 · Side collection notice with no bar ID',
      },
    },
    verdictOptions: {
      'c11-v-fraud': {
        label: 'Extortion / Fake Copyright Demand',
        description: 'Local timeline, SIL OFL license, and a 9-day clone domain prove an extortion scheme.',
      },
      'c11-v-legit': {
        label: 'Valid Legal Claim',
        description: 'The statutory citations show an enforceable debt due within 48 hours.',
      },
      'c11-v-inc': {
        label: 'Inconclusive',
        description: 'Not enough dates or records exist to tell who is right.',
      },
    },
    reasoningOptions: {
      'c11-r-1': 'Paying R$ 1,200 now is safer than risking a R$ 9,500 lawsuit.',
      'c11-r-2':
        'Contract and NF-e prove the project started in March (refuting Feb 2), the OFL file and creator confirm free commercial rights, and the SOFTFAIL notice comes from a 9-day domain.',
      'c11-r-3': 'Free fonts cannot be used commercially for bakery menus.',
    },
    progressiveHints: {
      targetApp: 'files',
      level1:
        'Start inside Gabi’s Local Files: note the exact date on the Padaria Aurora contract and read the license saved beside "Cascadia Sans".',
      level2:
        'Check the tax invoice date in Local Records, visit the original font page on tipografialivre.example, and test editoravertice-juridico.example in Domain Analyzer.',
      level3:
        'If contract and invoice prove March (refuting February 2), SIL OFL grants free commercial rights, and the claimant’s site is 9 days old, is this valid enforcement or pressure?',
    },
    aftermath: {
      correctTitle: 'Extortion neutralized with chronological dossier',
      correctNarrative:
        'Gabi archived the raw email headers alongside the SIL OFL license and paid nothing. She also shared the attempt with TipografiaLivre to warn fellow freelancers.',
      incorrectTitle: 'R$ 1,200 paid for an already-free open license',
      incorrectNarrative:
        'Intimidated by the 48-hour clock and legal statutes, Gabi paid a disposable settlement portal without noticing her contract, invoice, and OFL file proved full compliance.',
      keyTakeaways: [
        'Keeping project contracts, tax invoices, and original license files shields freelancers from opportunistic demands.',
        'SIL OFL 1.1 explicitly grants royalty-free commercial use.',
        'Reconstructing timelines across local files and external records exposes fabricated accusations.',
      ],
    },
  },

  'case-12-sinal-cruzado': {
    title: 'Crossed Signal',
    subtitle: 'Tournament room change and student-ID upload request show genuinely mixed clues',
    categoryLabel: 'Contradictory Signals',
    difficulty: 'Advanced',
    briefing:
      'Teacher Caio Linhares is taking 14 students to Saturday’s Regional Robotics Tournament. Today an email from "Instituto Evento Técnico" announced a building change and asked him to upload a spreadsheet with all 14 students’ full names and national IDs (RG) by tomorrow. Several details match the saved tournament brief, yet serious red flags exist — and the head coordinator has no signal until morning.',
    protagonistNote:
      'Tread carefully here. Unlike an obvious scam, real internal facts match the tournament brief saved on the teacher’s drive. Yet uploading teenagers’ IDs onto an 18-day domain before the coordinator confirms would be reckless — and canceling the bus outright would hurt the kids.',
    callerQuote:
      '{player}, half the clues say this notice is real — it even names our exact charter bus company! Yet the other half worries me: 18-day domain, nothing on the official tournament feed, and coordinator Renata is out of signal range. Call it a scam, send the IDs, or hold everything?',
    structuredBriefing: {
      situation:
        'Teacher Caio Linhares received an email announcing a robotics venue change and requesting a spreadsheet of 14 students’ full names and national IDs by tomorrow.',
      context:
        'The email accurately cites internal facts from the school’s saved brief, yet displays mixed technical signals while head coordinator Renata is out of reach.',
      goal:
        'Compare the saved tournament brief against email headers, domain registration age, official social feeds, and organizer availability.',
      startingPoint:
        'Start in CaixaPostal by reviewing the student ID request and the internal details cited.',
    },
    objectives: {
      'c12-obj-edital': {
        title: 'Check the official tournament brief in Local Files',
        description: 'Compare charter bus and schedule details against the email received.',
      },
      'c12-obj-dominio': {
        title: 'Verify the sender domain and email authentication',
        description: 'Inspect institutoevento-tecnico.example in Domain Lookup and check SPF/DKIM.',
      },
      'c12-obj-canais': {
        title: 'Check ConectaBR notices and coordinator status in ZapVer',
        description: 'Look for public venue updates and try reaching coordinator Renata via mobile.',
      },
      'c12-obj-opt-social': {
        title: 'Verify whether the official feed announced a venue change',
        description: 'Inspect recent posts on the tournament’s ConectaBR page.',
      },
      'c12-obj-opt-cc': {
        title: 'Cross-check supporting clues against warning flags',
        description: 'Weigh the conflicting signals together in the Cross-Check panel.',
      },
    },
    characters: {
      'prof-caio': {
        name: 'Prof. Caio Linhares',
        role: 'Requester · School Robotics Advisor',
        personality: 'Protective of his students; prefers pausing to verify over risking ID leaks or losing the trip.',
      },
      'mateus-r': {
        name: 'Mateus Ribeiro',
        role: 'Student Team Lead',
        personality: 'Excited for finals, anxious about rumors swirling in student chats.',
      },
      'renata-lima': {
        name: 'Renata Lima',
        role: 'State Fair General Coordinator',
        personality: 'Official organizer, currently traveling in a rural zone without cell reception.',
        phoneVerificationNote: 'Last network signal logged yesterday at 21:00 while heading to rural schools. Expected back online at 08:00.',
      },
    },
    evidences: {
      'c12-ev-email-formulario': {
        title: 'Email asks for student RG IDs with no payment demand',
        summary: 'Requests a name-and-RG spreadsheet by tomorrow for gate check-in, asking zero money.',
        detailedObservation:
          'No Pix fee or bank password is requested, yet uploading minors’ government ID numbers onto an unconfirmed external portal carries high privacy risk.',
        sourceLabel: 'CaixaPostal · Event Check-In',
        rawMetadata: [
          { label: 'Requested Data', value: 'Full names + RG of 14 students' },
          { label: 'Financial Ask', value: 'None' },
        ],
        reportExplanation:
          'Even without money involved, sending minors’ personal IDs to an unverified form risks exposure.',
      },
      'c12-ev-spf-pass-dkim-none': {
        title: 'Mixed email authentication (SPF PASS / DKIM NONE)',
        summary: 'Authorized by the new domain’s mail record, yet lacks DKIM signing.',
        detailedObservation:
          'Hurried regional event committees sometimes omit DKIM, though attackers can equally spin up a fresh domain with passing SPF in minutes.',
        sourceLabel: 'CaixaPostal · Technical Header',
        rawMetadata: [
          { label: 'SPF', value: 'PASS' },
          { label: 'DKIM', value: 'NONE' },
        ],
        reportExplanation:
          'Headers sit squarely in the gray zone — neither proving legitimacy nor proving forgery alone.',
      },
      'c12-ev-dominio-18-dias': {
        title: 'Domain institutoevento-tecnico.example registered 18 days ago',
        summary: 'Minimal site with basic SSL and zero history from prior tournament editions.',
        detailedObservation:
          'Unlike the state education secretariat portal, `institutoevento-tecnico.example` launched 18 days ago solely displaying a check-in upload form.',
        sourceLabel: 'NavegaBR · Event Portal',
        rawMetadata: [
          { label: 'Domain', value: 'institutoevento-tecnico.example' },
          { label: 'Age', value: '18 days (basic SSL)' },
        ],
        reportExplanation:
          'An 18-day domain is a major caution flag, even though temporary event boards occasionally register quick microsites.',
      },
      'c12-ev-edital-local': {
        title: 'Month-old official brief confirms partner institute and bus carrier',
        summary: 'Local file edital_torneio_robotica.md already names "Instituto Evento Técnico" and "Viação Serra Verde".',
        detailedObservation:
          'Saved 32 days ago from the secretariat, the brief explicitly lists the institute as local logistics host and Viação Serra Verde as school charter — non-public details unlikely in random spam.',
        sourceLabel: 'Local Files · Saved Tournament Brief',
        rawMetadata: [
          { label: 'Local File', value: 'edital_torneio_robotica.md' },
          { label: 'Logistics Host', value: 'Instituto Evento Técnico' },
          { label: 'Charter Bus', value: 'Viação Serra Verde' },
        ],
        reportExplanation:
          'Consistent internal details prevent dismissing the email out of hand as generic phishing.',
      },
      'c12-ev-social-sem-aviso': {
        title: 'Official tournament ConectaBR page shows no room change',
        summary: 'Latest official post still lists Gymnasium B, leaving other teams confused too.',
        detailedObservation:
          'Teachers and students commenting on the verified Fair page ask about the Block C rumor with no official reply posted yet.',
        sourceLabel: 'ConectaBR · State Fair',
        rawMetadata: [
          { label: 'Latest Official Post', value: 'Gymnasium B (unchanged)' },
        ],
        reportExplanation:
          'Silence on the primary public feed leaves the room change unconfirmed.',
      },
      'c12-ev-renata-incomunicavel': {
        title: 'Head coordinator traveling in rural dead zone until 08:00',
        summary: 'Renata Lima messaged yesterday on ZapVer saying she would be offline until Friday morning.',
        detailedObservation:
          'With the coordinator unreachable and the state secretariat yet to respond, the sole human authority able to confirm the microsite is offline until morning.',
        sourceLabel: 'ZapVer · Renata & Mateus',
        rawMetadata: [
          { label: 'Coordinator Status', value: 'Offline until tomorrow 08:00' },
        ],
        reportExplanation:
          'Without direct human confirmation from the coordinator, claiming certainty either way is guesswork.',
      },
    },
    domainRecords: {
      'institutoevento-tecnico.example': {
        createdAtLabel: 'Registered 18 days ago',
        registrantName: 'Regional Organizing Committee (Individual)',
        sslNote: 'Basic DV certificate issued 18 days ago under an organizer’s personal name.',
        riskNotes: [
          'Recent domain (18 days) without institutional validation.',
          'Hosts external upload form collecting student government IDs.',
        ],
        trustNotes: [
          'Name and details match the partner listed in the 32-day-old official brief.',
        ],
      },
    },
    identityRecords: {
      'credenciamento@institutoevento-tecnico.example': {
        entityName: 'Check-In Instituto Evento Técnico',
        summary: 'SPF passes for the new domain, yet DKIM is absent and outside the main state domain.',
        details: [
          { label: 'SPF', value: 'PASS' },
          { label: 'DKIM', value: 'NONE' },
          { label: 'Main Official Domain', value: 'feiraestadual.edu.example (unused)' },
        ],
      },
    },
    crossCheckRules: {
      'c12-cc-edital-vs-dominio': {
        title: 'Real Internal Facts vs Freshly Registered Domain',
        explanation:
          'The email nails the partner and bus carrier from the old brief, yet asks for RGs on an 18-day domain — demanding phone verification.',
      },
      'c12-cc-social-vs-renata': {
        title: 'No Official Confirmation Channel Reachable Right Now',
        explanation:
          'Neither the official social feed confirmed the move nor is Renata reachable tonight — ruling out certainty either way.',
      },
    },
    files: {
      'c12-file-edital': {
        modifiedLabel: '32 days ago',
        preview: 'Saved Secretariat brief for the Regional Robotics Stage.',
        inspectLabel: 'Inspect partners and bus line in saved brief',
        content: `# REGIONAL SCHOOL ROBOTICS STAGE — OFFICIAL BRIEF

**Organizer:** State Secretariat · Robotics Fair
**Local Logistics Partner:** Instituto Evento Técnico (team check-in)
**Scheduled Venue:** Sports Gymnasium B (subject to maintenance relocation)
**Authorized Bus Line:** Viação Serra Verde (School Charter)

Note: Student rosters should be submitted only after coordinator confirmation.`,
      },
    },
    emails: {
      'c12-em1': {
        fromName: 'Check-In · Instituto Evento Técnico',
        subject: 'Saturday hall relocation + RG roster (Viação Serra Verde)',
        timestamp: 'Today, 16:40',
        preview: 'Viação Serra Verde buses will check in at Block C.',
        paragraphs: [
          'Dear Prof. Caio, due to electrical repairs in Gymnasium B, teams arriving on Viação Serra Verde buses will enter through Block C this Saturday.',
          'To speed up gate turnstiles, please upload the full names and RG ID numbers of the 14 students at the link below by tomorrow at 10:00.',
        ],
        bodyEvidenceMatchTexts: {
          'c12-ev-email-formulario': 'RG ID numbers of the 14 students',
        },
        ctaLabel: 'Upload RG List — Block C',
      },
    },
    browser: {
      bookmarks: [
        { label: 'Form Portal', url: 'https://institutoevento-tecnico.example/credenciamento' },
        { label: 'AchaTudo', url: 'https://achatudo.example' },
      ],
      searchIndex: {
        'c12-s1': {
          title: 'Instituto Evento Técnico · Regional Check-In',
          snippet: 'Auxiliary entry form for school robotics delegations.',
        },
      },
      pages: {
        'https://institutoevento-tecnico.example/credenciamento': {
          title: 'Auxiliary Check-In · Block C — Instituto Evento Técnico',
          siteName: 'Instituto Evento Técnico',
          navLinks: ['Check-In', 'Venue'],
          heroTitle: 'Express Check-In · Block C Entrance',
          heroSubtitle: 'Viação Serra Verde charter arrivals and security gate roster.',
          sections: {
            'c12-p1-s1': {
              heading: 'Requested Upload',
              body: 'Submit school name, advisor contact, and spreadsheet listing full names and RG numbers of every participating student.',
            },
          },
          footerLegal: {
            companyName: 'Auxiliary Desk · Instituto Evento Técnico',
            cnpj: 'Temporary Event Committee',
            address: 'Tech Campus — Block C',
          },
        },
      },
    },
    social: {
      'social-feira-c12': {
        displayName: 'State Robotics Fair',
        bio: 'Official profile of the Regional & State School Robotics Tournament.',
        accountCreated: 'Created Aug/2020',
        followers: '14.8K',
        posts: {
          'c12-sp1': {
            timestamp: '4 days ago',
            caption:
              'Everything is set to welcome all teams this Saturday at Sports Gymnasium B! Best of luck with final prep!',
            comments: {
              'c12-cm1': {
                text: 'Hey folks! We got an email saying it moved to Block C... is that true or a rumor?',
              },
              'c12-cm2': {
                text: 'We’re also holding off until we get official confirmation before uploading documents.',
              },
            },
          },
        },
      },
    },
    messages: {
      'chat-mateus-c12': {
        contactName: 'Mateus Ribeiro (Student Lead)',
        contactSubtitle: 'Robotics Team',
        items: {
          'c12-m1': {
            sender: 'Mateus Ribeiro',
            text: 'Prof. Caio! The team wants to know if we should upload everyone’s IDs on that new link right now or cancel the trip because it’s a scam!',
          },
        },
      },
      'chat-renata-c12': {
        contactName: 'Renata Lima (Head Coordinator)',
        contactSubtitle: 'Last seen yesterday',
        items: {
          'c12-mr1': {
            sender: 'Renata Lima',
            text: 'Caio, hitting the road early tomorrow to visit two rural schools with zero cell service all day. Back online Friday at 08:00!',
          },
        },
        replyChoices: {
          'c12-reply-ping-renata': {
            label: 'Try confirming by message whether Block C holds before sending IDs',
            responseSender: 'Carrier · Network Notice',
            responseText:
              'Message held pending delivery: Renata Lima’s device has been out of coverage since yesterday (21:00). Expected return Friday at 08:00.',
          },
        },
      },
    },
    phoneNotifications: {
      'c12-notif-mateus': {
        appLabel: 'ZapVer · Robotics Team',
        title: 'Mateus Ribeiro asks whether to submit RG sheet today',
        body: 'Students are pressing for an answer about the form on institutoevento-tecnico.example.',
        timestamp: '17:10',
      },
      'c12-notif-social': {
        appLabel: 'ConectaBR · @feira_robotica_oficial',
        title: 'Latest official post still lists Sports Gymnasium B',
        body: 'No update published regarding Block C; other coaches are also waiting for confirmation.',
        timestamp: '17:02',
      },
    },
    verdictOptions: {
      'c12-v-fraud': {
        label: 'Confirmed Scam — Cancel Upload & Trip',
        description: 'The 18-day domain proves beyond doubt the whole notice is a malicious trap.',
      },
      'c12-v-legit': {
        label: 'Verified Notice — Upload IDs Now',
        description: 'Because the institute and bus carrier match the brief, uploading RGs immediately is safe.',
      },
      'c12-v-inc': {
        label: 'Inconclusive — Hold IDs & Confirm at 08:00',
        description: 'Real facts align with the brief, yet the new domain and missing official confirmation bar sending student IDs tonight.',
      },
    },
    reasoningOptions: {
      'c12-r-1': 'Since no Pix is asked and Viação Serra Verde matches, upload the students’ IDs immediately.',
      'c12-r-2':
        'Evidence is genuinely split: the local brief names the institute and bus line, yet an 18-day domain with no DKIM or official post requires withholding IDs until Renata confirms at 08:00.',
      'c12-r-3': 'Any domain under 30 days old guarantees fraud, so withdraw from the tournament.',
    },
    progressiveHints: {
      targetApp: 'files',
      level1:
        'Read the tournament brief saved in Local Files beside the email: notice several insider facts genuinely match — yet the sender wants 14 students’ IDs uploaded by tomorrow.',
      level2:
        'Check institutoevento-tecnico.example in Domain Analyzer, see if the official ConectaBR feed posted a venue change, and check ZapVer for coordinator Renata’s availability.',
      level3:
        'When credible internal clues clash with real technical gaps and the only coordinator cannot confirm until 8 AM, is it sound to upload student IDs or call proven fraud without voice check?',
    },
    aftermath: {
      correctTitle: 'Caution protected student IDs and saved the trip',
      correctNarrative:
        'Prof. Caio updated the team honestly: he withheld all student IDs overnight and waited for Renata’s 08:00 call. Once confirmed live by voice, rosters were handed over safely in person at the gate.',
      incorrectTitle: 'Hasty call made without official verification',
      incorrectNarrative:
        'Acting before out-of-band confirmation left the class in the dark — either exposing 14 students’ government IDs to an unverified 18-day portal or needlessly canceling their tournament trip.',
      keyTakeaways: [
        'When credible clues point both ways, sound investigative practice admits uncertainty and protects sensitive data.',
        'Accurate insider details lower the odds of random spam, yet never replace out-of-band confirmation before sending IDs.',
        'Holding documents until direct voice verification avoids both data leaks and unnecessary cancellations.',
      ],
    },
  },
};
