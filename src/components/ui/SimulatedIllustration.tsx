export type SimulatedIllustrationId =
  | 'smartphone_offer'
  | 'office_workspace'
  | 'viral_clip_frame'
  | 'monitor_listing'
  | 'typeface_specimen'
  | 'robotics_flyer'
  | 'delivery_parcel'
  | 'bank_shield'
  | 'service_ticket'
  | 'creator_desk'
  | 'market_craft'
  | 'tech_gadget'
  | 'news_bulletin';

export function resolveIllustrationId(src?: string): SimulatedIllustrationId | null {
  if (!src) return null;
  if (src.startsWith('#illo:')) {
    return src.slice(6) as SimulatedIllustrationId;
  }
  if (src.includes('smartphone_offer')) return 'smartphone_offer';
  if (src.includes('office_workspace')) return 'office_workspace';
  if (src.includes('viral_clip_frame')) return 'viral_clip_frame';
  if (src.includes('monitor_listing')) return 'monitor_listing';
  if (src.includes('typeface_specimen')) return 'typeface_specimen';
  if (src.includes('robotics_flyer')) return 'robotics_flyer';
  if (src.includes('delivery_parcel')) return 'delivery_parcel';
  if (src.includes('bank_shield')) return 'bank_shield';
  if (src.includes('service_ticket')) return 'service_ticket';
  if (src.includes('creator_desk')) return 'creator_desk';
  if (src.includes('market_craft')) return 'market_craft';
  if (src.includes('tech_gadget')) return 'tech_gadget';
  if (src.includes('news_bulletin')) return 'news_bulletin';
  return null;
}

export function fallbackIllustrationForPage(
  kind: string,
  url: string,
  layoutVariant?: string
): SimulatedIllustrationId {
  const low = url.toLowerCase();
  if (low.includes('entrega') || low.includes('correio') || low.includes('envio') || low.includes('track')) {
    return 'delivery_parcel';
  }
  if (low.includes('banco') || low.includes('bank') || low.includes('pix') || low.includes('segur')) {
    return 'bank_shield';
  }
  if (low.includes('suporte') || low.includes('gov') || low.includes('portal') || kind === 'portal') {
    return 'service_ticket';
  }
  if (layoutVariant === 'indie_modest' || low.includes('pedro') || low.includes('atelie')) {
    return 'creator_desk';
  }
  if (kind === 'ecommerce') {
    return 'smartphone_offer';
  }
  return 'office_workspace';
}

interface SimulatedIllustrationProps {
  id: SimulatedIllustrationId;
  alt: string;
  className?: string;
}

export function SimulatedIllustration({ id, alt, className = '' }: SimulatedIllustrationProps) {
  if (id === 'smartphone_offer') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <defs>
          <linearGradient id="sm-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#140D1E" />
            <stop offset="55%" stopColor="#1A152B" />
            <stop offset="100%" stopColor="#0C1420" />
          </linearGradient>
          <radialGradient id="sm-halo" cx="50%" cy="48%" r="42%">
            <stop offset="0%" stopColor="rgba(232,162,59,0.28)" />
            <stop offset="65%" stopColor="rgba(56,189,248,0.08)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#sm-bg)" />
        <rect width="640" height="360" fill="url(#sm-halo)" />

        <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
          <line x1="0" y1="292" x2="640" y2="292" />
          <line x1="120" y1="0" x2="120" y2="360" />
          <line x1="520" y1="0" x2="520" y2="360" />
        </g>
        <ellipse cx="320" cy="306" rx="140" ry="18" fill="rgba(0,0,0,0.55)" />

        <g transform="translate(232, 34)">
          <rect x="6" y="8" width="176" height="278" rx="20" fill="#06080D" />
          <rect width="176" height="278" rx="20" fill="#171E2C" stroke="#475569" strokeWidth="2.5" />
          <rect x="11" y="13" width="154" height="252" rx="13" fill="#0B111C" />
          <rect x="15" y="17" width="146" height="244" rx="10" fill="#0E1726" />
          <path d="M15 160 L82 108 L130 144 L161 118 L161 261 L15 261 Z" fill="#172842" />
          <circle cx="116" cy="72" r="22" fill="#E8A23B" opacity="0.24" />
          <circle cx="116" cy="72" r="10" fill="#F5B954" opacity="0.7" />
          <rect x="64" y="24" width="48" height="7" rx="3.5" fill="#05070B" />
          <rect x="26" y="138" width="124" height="58" rx="6" fill="rgba(15,23,42,0.9)" stroke="rgba(232,162,59,0.45)" strokeWidth="1" />
          <rect x="36" y="150" width="64" height="6" rx="2" fill="#F5B954" />
          <rect x="36" y="164" width="98" height="4" rx="1.5" fill="#CBD5E1" opacity="0.55" />
          <rect x="36" y="175" width="76" height="4" rx="1.5" fill="#94A3B8" opacity="0.4" />
          <polygon points="15,17 66,17 24,261 15,261" fill="#FFFFFF" opacity="0.06" />
        </g>

        <g transform="translate(154, 114) rotate(-6)">
          <rect width="74" height="88" rx="10" fill="#111722" stroke="#334155" strokeWidth="1.5" />
          <circle cx="25" cy="26" r="11" fill="#070A10" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="25" cy="26" r="5" fill="#1E3A5F" />
          <circle cx="25" cy="60" r="11" fill="#070A10" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="25" cy="60" r="5" fill="#1E3A5F" />
          <circle cx="52" cy="43" r="4.5" fill="#FDE68A" opacity="0.85" />
        </g>

        <g transform="translate(428, 72) rotate(5)">
          <rect width="128" height="52" rx="4" fill="#B91C1C" stroke="#FCA5A5" strokeWidth="1.5" />
          <text
            x="64"
            y="24"
            textAnchor="middle"
            fill="#FEF2F2"
            fontFamily="monospace"
            fontSize="11"
            fontWeight="700"
          >
            -65% HOJE
          </text>
          <text
            x="64"
            y="41"
            textAnchor="middle"
            fill="#FDE68A"
            fontFamily="monospace"
            fontSize="14"
            fontWeight="700"
          >
            PIX 256GB
          </text>
        </g>
      </svg>
    );
  }

  if (id === 'office_workspace') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <defs>
          <linearGradient id="ow-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121822" />
            <stop offset="100%" stopColor="#0A0E14" />
          </linearGradient>
        </defs>
        <rect width="640" height="360" fill="url(#ow-wall)" />
        <rect x="420" y="24" width="184" height="196" fill="#0D1624" stroke="#232B3B" strokeWidth="6" />
        <rect x="444" y="96" width="38" height="124" fill="#080D16" />
        <rect x="498" y="64" width="46" height="156" fill="#080D16" />
        <rect x="556" y="114" width="36" height="106" fill="#080D16" />
        <rect x="508" y="88" width="8" height="10" fill="#FDE68A" opacity="0.45" />
        <rect x="524" y="128" width="8" height="10" fill="#E8A23B" opacity="0.35" />
        <line x1="512" y1="24" x2="512" y2="220" stroke="#232B3B" strokeWidth="5" />
        <rect x="0" y="248" width="640" height="112" fill="#171412" />
        <line x1="0" y1="248" x2="640" y2="248" stroke="#4D3D2B" strokeWidth="3" />
        <rect x="136" y="120" width="224" height="132" rx="5" fill="#1D2432" stroke="#3B4559" strokeWidth="2.5" />
        <rect x="148" y="132" width="200" height="108" fill="#0F1725" />
        <rect x="160" y="146" width="84" height="7" rx="1.5" fill="#E8A23B" opacity="0.82" />
        <rect x="160" y="164" width="142" height="4" rx="1.5" fill="#94A3B8" opacity="0.45" />
        <rect x="160" y="176" width="118" height="4" rx="1.5" fill="#94A3B8" opacity="0.32" />
        <rect x="160" y="196" width="166" height="32" rx="3" fill="#162133" stroke="#2A3B56" strokeWidth="1" />
        <polygon points="118,252 378,252 394,274 102,274" fill="#2A3140" />
        <rect x="54" y="206" width="38" height="42" rx="3" fill="#2B3440" />
        <path d="M73 206 Q56 174 44 166 Q68 168 73 196 Q84 166 102 168 Q84 186 73 206 Z" fill="#2F6F55" />
        <rect x="444" y="216" width="32" height="32" rx="4" fill="#EAE3D5" />
        <path d="M476 224 H482 C486 224 486 238 482 238 H476" fill="none" stroke="#EAE3D5" strokeWidth="3" />
      </svg>
    );
  }

  if (id === 'viral_clip_frame') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#10131C" />
        <rect x="28" y="24" width="584" height="312" rx="6" fill="#171E2E" stroke="#334155" strokeWidth="2" />
        <circle cx="140" cy="70" r="68" fill="rgba(244,63,94,0.18)" />
        <circle cx="500" cy="70" r="68" fill="rgba(56,189,248,0.16)" />
        <circle cx="320" cy="146" r="36" fill="#2A3347" stroke="#64748B" strokeWidth="2" />
        <path d="M254 252 C262 204 292 192 320 192 C348 192 378 204 386 252 Z" fill="#252E42" />
        <circle cx="320" cy="176" r="34" fill="rgba(10,13,20,0.84)" stroke="#F43F5E" strokeWidth="2.5" />
        <polygon points="310,160 340,176 310,192" fill="#FFF1F2" />
        <rect x="48" y="268" width="544" height="44" rx="3" fill="#0B0F18" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        <rect x="64" y="280" width="96" height="8" rx="2" fill="#E11D48" />
        <rect x="174" y="280" width="290" height="8" rx="2" fill="#F1ECE1" opacity="0.82" />
        <rect x="64" y="296" width="210" height="5" rx="1.5" fill="#94A3B8" opacity="0.55" />
      </svg>
    );
  }

  if (id === 'monitor_listing') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#0C1119" />
        <radialGradient id="ml-glow" cx="50%" cy="42%" r="42%">
          <stop offset="0%" stopColor="rgba(56,189,248,0.18)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
        <rect width="640" height="360" fill="url(#ml-glow)" />
        <rect x="108" y="290" width="424" height="12" rx="2" fill="#1E2634" />
        <rect x="304" y="238" width="32" height="52" fill="#273142" />
        <rect x="244" y="282" width="152" height="10" rx="2" fill="#334155" />
        <rect x="128" y="54" width="384" height="190" rx="6" fill="#171E2B" stroke="#475569" strokeWidth="2.5" />
        <rect x="140" y="66" width="360" height="166" fill="#0B1322" />
        <rect x="164" y="88" width="44" height="122" fill="#E8A23B" opacity="0.8" />
        <rect x="216" y="88" width="44" height="122" fill="#52B788" opacity="0.8" />
        <rect x="268" y="88" width="44" height="122" fill="#5FA8D3" opacity="0.8" />
        <rect x="330" y="88" width="144" height="18" rx="2" fill="#162133" />
        <rect x="330" y="118" width="120" height="6" rx="1.5" fill="#CBD5E1" opacity="0.55" />
        <rect x="330" y="132" width="96" height="6" rx="1.5" fill="#94A3B8" opacity="0.35" />
        <rect x="330" y="168" width="84" height="28" rx="3" fill="#0EA5E9" opacity="0.35" stroke="#38BDF8" strokeWidth="1" />
      </svg>
    );
  }

  if (id === 'typeface_specimen') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#F4EFE6" />
        <g stroke="rgba(31,27,22,0.08)" strokeWidth="1">
          <line x1="0" y1="88" x2="640" y2="88" />
          <line x1="0" y1="246" x2="640" y2="246" />
          <line x1="52" y1="0" x2="52" y2="360" />
          <line x1="588" y1="0" x2="588" y2="360" />
        </g>
        <text x="52" y="58" fill="#78716C" fontFamily="monospace" fontSize="13" letterSpacing="2">
          ESPÉCIME TIPOGRÁFICO · SERIFADA / GROTESCA · PT-BR
        </text>
        <text x="52" y="218" fill="#1C1917" fontFamily="Georgia, serif" fontSize="138" fontWeight="700">
          Aa Gg
        </text>
        <text x="412" y="190" fill="#B45309" fontFamily="monospace" fontSize="48" fontWeight="700">
          0129
        </text>
        <text x="52" y="302" fill="#44403C" fontFamily="sans-serif" fontSize="22">
          Atenção ao detalhe transforma sinais soltos em prova.
        </text>
      </svg>
    );
  }

  if (id === 'delivery_parcel') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#E8EEF5" />
        <rect x="0" y="254" width="640" height="106" fill="#CBD5E1" />
        <g stroke="#94A3B8" strokeWidth="1.5" opacity="0.45">
          <line x1="40" y1="296" x2="600" y2="296" strokeDasharray="16 10" />
        </g>
        {/* Cardboard Parcel Box */}
        <g transform="translate(205, 76)">
          <rect x="16" y="32" width="208" height="162" rx="4" fill="#C99A6B" stroke="#785330" strokeWidth="2.5" />
          <polygon points="16,32 120,8 224,32 120,56" fill="#DDB284" stroke="#785330" strokeWidth="2" />
          <rect x="104" y="16" width="32" height="178" fill="#B88757" opacity="0.6" />
          {/* Shipping Label */}
          <rect x="34" y="88" width="112" height="66" rx="2" fill="#FAF8F4" stroke="#64748B" strokeWidth="1.2" />
          <rect x="44" y="98" width="54" height="6" fill="#0F172A" />
          <rect x="44" y="110" width="84" height="4" fill="#475569" />
          <rect x="44" y="124" width="68" height="18" fill="#0F172A" opacity="0.85" />
        </g>
        {/* Warning Stamp */}
        <g transform="translate(444, 62) rotate(6)">
          <rect width="128" height="44" rx="3" fill="#FFFFFF" stroke="#B91C1C" strokeWidth="2" />
          <text x="64" y="27" textAnchor="middle" fill="#B91C1C" fontFamily="monospace" fontSize="13" fontWeight="700">
            RASTREIO BR
          </text>
        </g>
      </svg>
    );
  }

  if (id === 'bank_shield') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#0E1726" />
        <g stroke="rgba(148,163,184,0.08)" strokeWidth="1">
          <line x1="0" y1="90" x2="640" y2="90" />
          <line x1="0" y1="180" x2="640" y2="180" />
          <line x1="0" y1="270" x2="640" y2="270" />
          <line x1="160" y1="0" x2="160" y2="360" />
          <line x1="480" y1="0" x2="480" y2="360" />
        </g>
        <path
          d="M320 52 L438 98 V184 C438 250 384 294 320 314 C256 294 202 250 202 184 V98 Z"
          fill="#15233B"
          stroke="#60A5FA"
          strokeWidth="3"
        />
        <path
          d="M320 76 L414 114 V182 C414 234 372 270 320 288 C268 270 226 234 226 182 V114 Z"
          fill="#0F1B30"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <rect x="290" y="160" width="60" height="50" rx="5" fill="#F59E0B" />
        <path d="M302 160 V144 C302 132 338 132 338 144 V160" fill="none" stroke="#FDE68A" strokeWidth="6" />
        <circle cx="320" cy="184" r="6" fill="#0E1726" />
      </svg>
    );
  }

  if (id === 'service_ticket') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#ECEFF4" />
        <rect x="86" y="42" width="468" height="276" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="86" y="42" width="468" height="46" fill="#1E293B" />
        <rect x="114" y="60" width="144" height="10" rx="2" fill="#F8FAFC" />
        <rect x="444" y="58" width="84" height="14" rx="2" fill="#38BDF8" />
        <rect x="114" y="114" width="220" height="10" rx="2" fill="#334155" />
        <rect x="114" y="138" width="380" height="6" rx="2" fill="#94A3B8" />
        <rect x="114" y="154" width="340" height="6" rx="2" fill="#CBD5E1" />
        <rect x="114" y="186" width="412" height="58" rx="3" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        <rect x="132" y="204" width="120" height="7" fill="#0F172A" />
        <rect x="132" y="220" width="240" height="5" fill="#64748B" />
        <rect x="114" y="266" width="112" height="28" rx="3" fill="#0F172A" />
      </svg>
    );
  }

  if (id === 'creator_desk') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#FAF4E8" />
        <rect x="0" y="250" width="640" height="110" fill="#E8DCC6" />
        {/* Sketchpad / Zine page */}
        <g transform="translate(150, 48) rotate(-2)">
          <rect width="230" height="196" rx="3" fill="#FFFDF9" stroke="#A89B84" strokeWidth="2" />
          <line x1="28" y1="42" x2="194" y2="42" stroke="#D6CAB6" strokeWidth="2" />
          <rect x="28" y="62" width="96" height="82" fill="#E8A23B" opacity="0.28" stroke="#B45309" strokeWidth="1.5" />
          <rect x="138" y="68" width="58" height="8" fill="#57534E" />
          <rect x="138" y="88" width="48" height="6" fill="#78716C" />
          <rect x="138" y="102" width="52" height="6" fill="#78716C" />
          <rect x="28" y="160" width="166" height="6" fill="#A8A29E" />
        </g>
        {/* Camera + Ceramic Mug */}
        <rect x="424" y="162" width="108" height="78" rx="6" fill="#292524" />
        <circle cx="478" cy="201" r="24" fill="#1C1917" stroke="#A8A29E" strokeWidth="3" />
        <circle cx="478" cy="201" r="11" fill="#3B82F6" opacity="0.4" />
        <rect x="442" y="148" width="32" height="14" rx="2" fill="#44403C" />
      </svg>
    );
  }

  if (id === 'market_craft') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#F6F1EA" />
        <rect x="0" y="252" width="640" height="108" fill="#E6DAC9" />
        <g transform="translate(178, 56)">
          <rect x="12" y="14" width="166" height="198" rx="6" fill="#C7B299" />
          <rect width="166" height="198" rx="6" fill="#9A5B2F" stroke="#5C3216" strokeWidth="2.5" />
          <line x1="22" y1="0" x2="22" y2="198" stroke="#F6EFE6" strokeWidth="2.5" strokeDasharray="8 6" />
          <rect x="46" y="48" width="96" height="44" rx="3" fill="#FFFDF9" />
          <rect x="58" y="62" width="68" height="6" fill="#44403C" />
          <rect x="58" y="75" width="44" height="4" fill="#A8A29E" />
        </g>
        <g transform="translate(364, 118) rotate(5)">
          <rect width="106" height="132" rx="6" fill="#FAF6F0" stroke="#78716C" strokeWidth="2" />
          <line x1="16" y1="26" x2="88" y2="26" stroke="#D6D3D1" strokeWidth="2" />
          <line x1="16" y1="46" x2="88" y2="46" stroke="#D6D3D1" strokeWidth="2" />
          <line x1="16" y1="66" x2="88" y2="66" stroke="#D6D3D1" strokeWidth="2" />
          <line x1="16" y1="86" x2="66" y2="86" stroke="#D6D3D1" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  if (id === 'tech_gadget') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#14161A" />
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <line x1="0" y1="278" x2="640" y2="278" />
          <line x1="180" y1="0" x2="180" y2="360" />
          <line x1="460" y1="0" x2="460" y2="360" />
        </g>
        <rect x="136" y="92" width="368" height="178" rx="12" fill="#22252A" stroke="#454B54" strokeWidth="2.5" />
        <g transform="translate(160, 116)">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <rect key={c} x={c * 40} y="0" width="32" height="28" rx="4" fill={c === 0 ? '#EA580C' : '#32363E'} />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <rect key={`r2-${c}`} x={c * 40} y="36" width="32" height="28" rx="4" fill="#32363E" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
            <rect key={`r3-${c}`} x={c * 40} y="72" width="32" height="28" rx="4" fill={c === 7 ? '#3B82F6' : '#32363E'} />
          ))}
          <rect x="64" y="108" width="192" height="24" rx="4" fill="#3E434D" />
        </g>
      </svg>
    );
  }

  if (id === 'news_bulletin') {
    return (
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label={alt}
        className={`w-full h-full object-cover ${className}`}
      >
        <rect width="640" height="360" fill="#F4F2ED" />
        <rect x="52" y="34" width="536" height="292" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="2" />
        <rect x="52" y="34" width="536" height="44" fill="#17191C" />
        <rect x="76" y="49" width="160" height="12" fill="#F4F2ED" />
        <rect x="466" y="50" width="96" height="10" fill="#A1A1AA" />
        <rect x="76" y="102" width="310" height="18" fill="#18181B" />
        <rect x="76" y="130" width="260" height="12" fill="#52525B" />
        <rect x="76" y="160" width="290" height="6" fill="#A1A1AA" />
        <rect x="76" y="174" width="275" height="6" fill="#A1A1AA" />
        <rect x="76" y="188" width="286" height="6" fill="#A1A1AA" />
        <rect x="76" y="216" width="290" height="84" fill="#F4F4F5" stroke="#E4E4E7" strokeWidth="1" />
        <rect x="408" y="102" width="154" height="198" fill="#E4E4E7" />
        <circle cx="485" cy="176" r="36" fill="#18181B" opacity="0.16" />
        <rect x="428" y="232" width="114" height="8" fill="#52525B" />
        <rect x="428" y="248" width="84" height="6" fill="#A1A1AA" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-label={alt}
      className={`w-full h-full object-cover ${className}`}
    >
      <rect width="640" height="360" fill="#0F1824" />
      <g stroke="rgba(56,189,248,0.1)" strokeWidth="1">
        <line x1="0" y1="90" x2="640" y2="90" />
        <line x1="0" y1="180" x2="640" y2="180" />
        <line x1="0" y1="270" x2="640" y2="270" />
        <line x1="160" y1="0" x2="160" y2="360" />
        <line x1="320" y1="0" x2="320" y2="360" />
        <line x1="480" y1="0" x2="480" y2="360" />
      </g>
      <rect x="32" y="28" width="576" height="304" rx="4" fill="none" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1.5" />
      <g transform="translate(88, 94)">
        <rect x="34" y="42" width="136" height="86" rx="8" fill="#1A2B40" stroke="#7DD3FC" strokeWidth="2.5" />
        <rect x="64" y="66" width="24" height="24" rx="4" fill="#38BDF8" />
        <rect x="116" y="66" width="24" height="24" rx="4" fill="#38BDF8" />
        <line x1="102" y1="12" x2="102" y2="42" stroke="#94A3B8" strokeWidth="3" />
        <circle cx="102" cy="10" r="7" fill="#F59E0B" />
        <circle cx="56" cy="144" r="18" fill="#0B121D" stroke="#94A3B8" strokeWidth="3" />
        <circle cx="148" cy="144" r="18" fill="#0B121D" stroke="#94A3B8" strokeWidth="3" />
      </g>
      <text x="308" y="138" fill="#F1ECE1" fontFamily="sans-serif" fontSize="28" fontWeight="700">
        OFICINA DE ROBÓTICA
      </text>
      <text x="308" y="172" fill="#7DD3FC" fontFamily="monospace" fontSize="16">
        EDITAL PÚBLICO · INSCRIÇÕES ABERTAS
      </text>
      <rect x="308" y="198" width="254" height="44" rx="4" fill="#0EA5E9" fillOpacity="0.18" stroke="#38BDF8" strokeWidth="1.2" />
      <text x="435" y="226" textAnchor="middle" fill="#E0F2FE" fontFamily="monospace" fontSize="14" fontWeight="700">
        ENTRADA GRATUITA · ZONA NORTE
      </text>
    </svg>
  );
}
