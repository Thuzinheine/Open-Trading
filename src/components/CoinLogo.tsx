import React, { useState, useEffect } from 'react';

interface CoinLogoProps {
  symbol: string;
  color?: string;
  letter?: string;
  size?: number;
  className?: string;
}

export const FLAG_PALETTE = [
  { color: '#f23645', label: 'Red' },
  { color: '#2962ff', label: 'Blue' },
  { color: '#66bb6a', label: 'Green' },
  { color: '#ffb72b', label: 'Orange' },
  { color: '#ab47bc', label: 'Purple' },
  { color: '#00d8f5', label: 'Cyan' },
  { color: '#f48fb1', label: 'Pink' },
] as const;

export const FLAG_COLORS = [
  '#f23645',
  '#2962ff',
  '#66bb6a',
  '#ffb72b',
  '#ab47bc',
  '#00d8f5',
  '#f48fb1',
  '',
] as const;

export function getCoinSector(sym: string): string {
  const base = sym.replace(/USDT$|BUSD$|FDUSD$|USDC$|BTC$/, '');
  if (['BTC', 'ETH', 'BNB', 'SOL', 'XRP', 'SUI', 'ADA', 'LTC', 'INJ', 'AVAX', 'DOT', 'NEAR', 'ATOM', 'APT', 'SEI', 'TON'].includes(base)) {
    return 'Layer 1';
  }
  if (['TAO', 'RENDER', 'FET', 'WLD', 'RNDR', 'ARKM', 'AGIX'].includes(base)) {
    return 'AI & Compute';
  }
  if (['LINK', 'UNI', 'PENDLE', 'ONDO', 'CAKE', 'JUP', 'ENA', 'AAVE', 'MKR', 'LDO', 'CRV', 'SNX'].includes(base)) {
    return 'DeFi';
  }
  if (['DOGE', 'SHIB', 'PEPE', 'WIF', 'FLOKI', 'BONK'].includes(base)) {
    return 'Meme';
  }
  if (['PAXG', 'XAU'].includes(base)) {
    return 'Commodities';
  }
  return 'Crypto';
}

// Cache the first working CDN tier per ticker so re-renders never flicker or re-fetch 404s
const logoTierCache = new Map<string, number>();

const FALLBACK_PALETTE = [
  '#2962ff',
  '#089981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#ef4444',
  '#10b981',
  '#6366f1',
  '#f97316',
];

function getDeterministicColor(ticker: string, preferred?: string): string {
  if (preferred && preferred !== '#2962ff') return preferred;
  let hash = 0;
  for (let i = 0; i < ticker.length; i++) {
    hash = (hash * 31 + ticker.charCodeAt(i)) >>> 0;
  }
  return FALLBACK_PALETTE[hash % FALLBACK_PALETTE.length];
}

function getLogoUrls(baseUpper: string): string[] {
  const cleanUpper = baseUpper.replace(/^1000(?=[A-Z]{2,})/, '');
  const lower = cleanUpper.toLowerCase();
  return [
    `https://bin.bnbstatic.com/static/assets/logos/${cleanUpper}.png`,
    `https://assets.coincap.io/assets/icons/${lower}@2x.png`,
    `https://cdn.jsdelivr.net/gh/spothq/cryptocurrency-icons@master/128/color/${lower}.png`,
  ];
}

export const CoinLogo: React.FC<CoinLogoProps> = ({
  symbol,
  color = '#2962ff',
  letter,
  size = 18,
  className = '',
}) => {
  const base = symbol
    .replace(/USDT$|BUSD$|FDUSD$|USDC$|TUSD$|USD$/, '')
    .toUpperCase();
  const s = size;

  const [tier, setTier] = useState<number>(() => logoTierCache.get(base) ?? 0);

  useEffect(() => {
    setTier(logoTierCache.get(base) ?? 0);
  }, [base]);

  if (base === 'BTC') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#F7931A" />
        <path
          d="M15.9 10.6c.25-1.66-1.02-2.55-2.75-3.15l.56-2.25-1.37-.34-.55 2.19c-.36-.09-.73-.17-1.1-.26l.55-2.2-1.37-.34-.56 2.25c-.3-.07-.59-.14-.87-.21l-1.89-.47-.36 1.46s1.02.23 1 .25c.56.14.66.51.64.8l-.64 2.57c.04.01.09.02.14.05l-.14-.04-.9 3.6c-.07.17-.24.42-.63.33.01.02-1-.25-1-.25l-.68 1.57 1.78.44c.33.08.66.17.98.25l-.57 2.28 1.37.34.56-2.25c.37.1.74.19 1.1.28l-.56 2.24 1.37.34.57-2.27c2.34.44 4.1.26 4.84-1.85.6-1.71-.03-2.69-1.26-3.33.9-.21 1.57-.8 1.75-2.02zm-3.13 4.39c-.42 1.71-3.3.78-4.23.55l.75-3.02c.93.23 3.92.69 3.48 2.47zm.43-4.42c-.39 1.55-2.78.76-3.55.57l.68-2.74c.78.19 3.27.56 2.87 2.17z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (base === 'ETH') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#5468B5" />
        <path d="M12 4.3L7.2 12.2 12 15l4.8-2.8L12 4.3z" fill="#FFFFFF" fillOpacity="0.92" />
        <path d="M12 4.3v10.7l4.8-2.8L12 4.3z" fill="#DCE3FF" />
        <path d="M12 16.1l-4.8-2.8L12 20l4.8-6.7-4.8 2.8z" fill="#FFFFFF" fillOpacity="0.92" />
        <path d="M12 16.1V20l4.8-6.7-4.8 2.8z" fill="#C7D2FE" />
      </svg>
    );
  }

  if (base === 'BNB') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#1E2026" />
        <path
          d="M12 5.4l2.4 2.4-4.2 4.2-2.4-2.4L12 5.4zm4.2 4.2l2.4 2.4-6.6 6.6-6.6-6.6 2.4-2.4 4.2 4.2 4.2-4.2zM12 10.2l1.8 1.8-1.8 1.8-1.8-1.8 1.8-1.8z"
          fill="#F3BA2F"
        />
      </svg>
    );
  }

  if (base === 'SOL') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <defs>
          <linearGradient id="solGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#9945FF" />
            <stop offset="50%" stopColor="#14F195" />
            <stop offset="100%" stopColor="#00C2FF" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="12" fill="#0B0E14" />
        <path d="M7.2 8.2h8.6l1.4-1.6H8.6L7.2 8.2z" fill="url(#solGrad)" />
        <path d="M16.8 12.8H8.2l-1.4-1.6h8.6l1.4 1.6z" fill="url(#solGrad)" />
        <path d="M7.2 17.4h8.6l1.4-1.6H8.6l-1.4 1.6z" fill="url(#solGrad)" />
      </svg>
    );
  }

  if (base === 'SUI') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#EEF6FF" />
        <path
          d="M12 5.2C12 5.2 7.2 10.6 7.2 14a4.8 4.8 0 009.6 0c0-3.4-4.8-8.8-4.8-8.8zm0 11.7a3 3 0 01-3-3c0-1.1.7-2.6 1.7-4.1.6.9 1.6 1.8 2.6 2.5.9.6 1.7 1.1 1.7 1.6a3 3 0 01-3 3z"
          fill="#4DA2FF"
        />
      </svg>
    );
  }

  if (base === 'INJ') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <defs>
          <linearGradient id="injGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B5BFF" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="12" fill="url(#injGrad)" />
        <path
          d="M9.5 7.2c-2.3 1.4-3.1 4.4-1.8 6.8.7 1.3 1.9 2.2 3.3 2.5-.9-1.1-1-2.7-.2-3.9l2-2.9c.7-1 .6-2.3-.2-3.2-1-.2-2.1.1-3.1.7zm5 9.6c2.3-1.4 3.1-4.4 1.8-6.8-.7-1.3-1.9-2.2-3.3-2.5.9 1.1 1 2.7.2 3.9l-2 2.9c-.7 1-.6 2.3.2 3.2 1 .2 2.1-.1 3.1-.7z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (base === 'TAO') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="0.7" />
        <path
          d="M7.5 8.5h9v1.8h-3.6v5.2c0 .9.5 1.3 1.2 1.3h.6v1.6h-1.1c-1.8 0-2.7-1-2.7-2.8v-5.3H7.5V8.5z"
          fill="#0F172A"
        />
      </svg>
    );
  }

  if (base === 'XRP') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#23292F" />
        <path
          d="M7.2 7.2h2l2.8 2.9 2.8-2.9h2l-3.8 3.9a1.4 1.4 0 01-2 0L7.2 7.2zm9.6 9.6h-2L12 13.9l-2.8 2.9h-2l3.8-3.9a1.4 1.4 0 012 0l3.8 3.9z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (base === 'LINK') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#2A5ADA" />
        <path
          d="M12 5.8L6.8 8.8v6.4L12 18.2l5.2-3V8.8L12 5.8zm2.9 8.1L12 15.6l-2.9-1.7v-3.8L12 8.4l2.9 1.7v3.8z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (base === 'DOGE') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#C2A633" />
        <path
          d="M8.5 7h3.8c3 0 5 1.8 5 5s-2 5-5 5H8.5V7zm2.2 2v6h1.5c1.7 0 2.8-1 2.8-3s-1.1-3-2.8-3h-1.5zM7 11.2h6.5v1.6H7v-1.6z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (base === 'ADA') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#0033AD" />
        <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
        <circle cx="12" cy="7.4" r="1.1" fill="#FFFFFF" />
        <circle cx="12" cy="16.6" r="1.1" fill="#FFFFFF" />
        <circle cx="8" cy="9.7" r="1.1" fill="#FFFFFF" />
        <circle cx="16" cy="9.7" r="1.1" fill="#FFFFFF" />
        <circle cx="8" cy="14.3" r="1.1" fill="#FFFFFF" />
        <circle cx="16" cy="14.3" r="1.1" fill="#FFFFFF" />
      </svg>
    );
  }

  if (base === 'LTC') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#345D9D" />
        <path
          d="M11.3 6.5h2.5l-1.4 5.2 1.8-.6-.4 1.6-1.8.6-.7 2.5h5.2l-.5 1.9H8.3l1.3-4.9-1.5.5.4-1.6 1.5-.5 1.3-4.7z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (base === 'XAU') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#D4A017" />
        <path d="M9 10.5l1-2.5h4l1 2.5H9zm-3 5l1-2.5h4l1 2.5H6zm7 0l1-2.5h4l1 2.5h-6z" fill="#FFF7D6" />
      </svg>
    );
  }

  if (base === 'USDX') {
    return (
      <svg width={s} height={s} viewBox="0 0 24 24" className={`shrink-0 ${className}`}>
        <circle cx="12" cy="12" r="12" fill="#089981" />
        <path
          d="M12.7 5.5v1.3c1.6.2 2.7 1 3 2.3l-1.6.5c-.2-.8-.9-1.3-1.9-1.3-1 0-1.7.4-1.7 1.1 0 .7.6 1 2 1.3 2.1.5 3.3 1.2 3.3 2.9 0 1.5-1.1 2.5-3.1 2.8v1.4h-1.4v-1.4c-1.7-.2-2.9-1.1-3.2-2.5l1.6-.5c.2.9 1 1.5 2.2 1.5 1.2 0 1.9-.5 1.9-1.2 0-.8-.6-1.1-2.2-1.5-1.9-.5-3-1.2-3-2.8 0-1.4 1.1-2.4 2.9-2.6V5.5h1.4z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  const urls = getLogoUrls(base);
  if (base && tier < urls.length) {
    return (
      <img
        key={`${base}-${tier}`}
        src={urls[tier]}
        alt={base}
        width={s}
        height={s}
        loading="lazy"
        decoding="async"
        style={{ width: s, height: s }}
        className={`rounded-full object-cover shrink-0 select-none bg-[var(--bg-hover)] ${className}`}
        onLoad={() => {
          logoTierCache.set(base, tier);
        }}
        onError={() => {
          const next = tier + 1;
          logoTierCache.set(base, next);
          setTier(next);
        }}
      />
    );
  }

  const bg = getDeterministicColor(base || symbol, color);
  return (
    <span
      style={{ width: s, height: s, backgroundColor: bg, fontSize: Math.max(8, Math.round(s * 0.48)) }}
      className={`rounded-full text-white font-extrabold inline-flex items-center justify-center shrink-0 select-none ${className}`}
    >
      {letter || base[0] || 'C'}
    </span>
  );
};

interface FlagRibbonProps {
  color?: string;
  size?: number;
  width?: number;
  height?: number;
  className?: string;
}

export const FlagRibbon: React.FC<FlagRibbonProps> = ({
  color = '#f23645',
  size,
  width,
  height,
  className = '',
}) => {
  const w = width ?? size ?? 12;
  const h = height ?? (size ? Math.round(size * (13 / 12)) : 13);

  if (!color) {
    return (
      <svg
        width={w}
        height={h}
        viewBox="0 0 14 12"
        preserveAspectRatio="none"
        className={`shrink-0 opacity-0 group-hover:opacity-45 hover:!opacity-100 transition-opacity ${className}`}
      >
        <path d="M14 12l-4-6 4-6H0v12z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 14 12"
      preserveAspectRatio="none"
      className={`shrink-0 ${className}`}
    >
      <path d="M14 12l-4-6 4-6H0v12z" fill={color} />
    </svg>
  );
};

export function getRollCharWidth(ch: string): string {
  if (ch >= '0' && ch <= '9') return '0.6em';
  if (ch === '.' || ch === ',') return '0.27em';
  if (ch === '+' || ch === '-' || ch === '\u2212') return '0.54em';
  if (ch === '%') return '0.76em';
  if (ch === '(' || ch === ')') return '0.34em';
  if (ch === ' ') return '0.3em';
  return '0.66em';
}

const RollCharSlot: React.FC<{
  ch: string;
  colorClass?: string;
}> = React.memo(({ ch, colorClass = '' }) => {
  const prevRef = React.useRef(ch);
  const outRef = React.useRef<{ ch: string; seq: number }>({ ch: '', seq: 0 });

  if (prevRef.current !== ch) {
    outRef.current = { ch: prevRef.current, seq: outRef.current.seq + 1 };
    prevRef.current = ch;
  }

  const { ch: outCh, seq } = outRef.current;
  const isPunct = ch === '.' || ch === ',' || ch === ' ';

  return (
    <span className={`roll-slot ${colorClass}`} style={{ width: getRollCharWidth(ch) }}>
      {!isPunct && seq > 0 && outCh && (
        <span
          key={`out-${seq}`}
          aria-hidden="true"
          className="roll-char animate-roll-out-down pointer-events-none"
        >
          {outCh}
        </span>
      )}
      <span
        key={`in-${seq}`}
        className={`roll-char ${!isPunct && seq > 0 ? 'animate-roll-in-down' : ''}`}
      >
        {ch}
      </span>
    </span>
  );
});

export interface RollingNumberProps {
  value: string;
  className?: string;
}

export const RollingNumber: React.FC<RollingNumberProps> = React.memo(({ value, className = '' }) => {
  if (!value || value === '-') {
    return <span className={className}>-</span>;
  }

  const dotIdx = value.indexOf('.');
  const anchor = dotIdx !== -1 ? dotIdx : value.length;

  return (
    <span className={`inline-flex items-center whitespace-nowrap ${className}`} aria-label={value}>
      {Array.from(value).map((ch, idx) => (
        <RollCharSlot key={idx - anchor} ch={ch} />
      ))}
    </span>
  );
});

interface SplitPriceProps {
  formatted: string;
  prevFormatted?: string;
  isUp: boolean;
  className?: string;
  highlightTail?: number;
}

export const SplitPrice: React.FC<SplitPriceProps> = React.memo(({
  formatted,
  prevFormatted,
  isUp,
  className = '',
  highlightTail,
}) => {
  if (!formatted || formatted === '-') {
    return <span className={className}>-</span>;
  }

  let splitAt = -1;

  if (prevFormatted && prevFormatted !== formatted && prevFormatted.length === formatted.length) {
    for (let i = 0; i < formatted.length; i++) {
      if (formatted[i] !== prevFormatted[i]) {
        splitAt = i;
        break;
      }
    }
  }

  if (splitAt === -1) {
    const dotIdx = formatted.indexOf('.');
    if (dotIdx === -1) {
      splitAt = formatted.length;
    } else {
      const decimals = formatted.slice(dotIdx + 1);
      const tailLen = highlightTail ?? (decimals.length >= 3 ? 2 : 1);
      splitAt = Math.max(dotIdx + 1, formatted.length - tailLen);
    }
  }

  const dotIdx = formatted.indexOf('.');
  const anchor = dotIdx !== -1 ? dotIdx : formatted.length;
  const tailColor = isUp ? 'text-[#089981]' : 'text-[#f23645]';

  return (
    <span className={`inline-flex items-center whitespace-nowrap ${className}`} aria-label={formatted}>
      {Array.from(formatted).map((ch, idx) => (
        <RollCharSlot
          key={idx - anchor}
          ch={ch}
          colorClass={idx >= splitAt ? tailColor : ''}
        />
      ))}
    </span>
  );
});

/**
 * High-frequency imperative DOM updater for main chart OHLC values.
 * Animates only the changed digit slots top-to-bottom like a digital clock without React re-renders.
 */
export function syncRollingDomText(
  container: HTMLElement | null,
  nextText: string,
  color?: string,
  animate = true
): void {
  if (!container) return;
  if (color) {
    container.style.color = color;
  }
  const prevText = container.getAttribute('data-roll-val') || '';
  if (prevText === nextText) return;
  container.setAttribute('data-roll-val', nextText);

  if (!animate || !prevText || prevText.length !== nextText.length || container.children.length !== nextText.length) {
    container.textContent = '';
    const frag = document.createDocumentFragment();
    for (let i = 0; i < nextText.length; i++) {
      const ch = nextText[i];
      const slot = document.createElement('span');
      slot.className = 'roll-slot';
      slot.style.width = getRollCharWidth(ch);
      slot.setAttribute('data-ch', ch);

      const charEl = document.createElement('span');
      charEl.className = 'roll-char';
      charEl.textContent = ch;
      slot.appendChild(charEl);
      frag.appendChild(slot);
    }
    container.appendChild(frag);
    return;
  }

  for (let i = 0; i < nextText.length; i++) {
    const ch = nextText[i];
    const slot = container.children[i] as HTMLElement | undefined;
    if (!slot) continue;
    const oldCh = slot.getAttribute('data-ch') || '';
    if (oldCh === ch) continue;

    slot.setAttribute('data-ch', ch);
    slot.style.width = getRollCharWidth(ch);

    const isPunct = ch === '.' || ch === ',' || ch === ' ';
    if (isPunct) {
      slot.textContent = '';
      const charEl = document.createElement('span');
      charEl.className = 'roll-char';
      charEl.textContent = ch;
      slot.appendChild(charEl);
      continue;
    }

    slot.textContent = '';
    const outEl = document.createElement('span');
    outEl.className = 'roll-char animate-roll-out-down pointer-events-none';
    outEl.textContent = oldCh;

    const inEl = document.createElement('span');
    inEl.className = 'roll-char animate-roll-in-down';
    inEl.textContent = ch;

    slot.appendChild(outEl);
    slot.appendChild(inEl);
  }
}

