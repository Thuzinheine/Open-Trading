import React, { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';

interface ColorPalettePopoverProps {
  value: string;
  onChange: (nextColor: string) => void;
  onClose?: () => void;
  align?: 'left' | 'right';
  inline?: boolean;
  hideOpacity?: boolean;
  thickness?: number;
  onChangeThickness?: (w: number) => void;
  extraAction?: {
    label: string;
    onClick: () => void;
  };
}

const CUSTOM_COLORS_KEY = 'tp_custom_colors_v1';

// Row 1: 10 Grayscale steps (White -> Black)
const GRAYSCALE_ROW = [
  '#ffffff',
  '#d1d4dc',
  '#b2b5be',
  '#9598a1',
  '#787b86',
  '#5d606b',
  '#434651',
  '#2a2e39',
  '#131722',
  '#000000',
];

// Row 2: 10 Vivid Primary colors
const PRIMARY_ROW = [
  '#f23645',
  '#ff9800',
  '#ffeb3b',
  '#4caf50',
  '#089981',
  '#00bcd4',
  '#2962ff',
  '#673ab7',
  '#9c27b0',
  '#e91e63',
];

// Rows 3-8: 6 lightness tiers x 10 hues (exact TradingView shade grid)
const SHADE_ROWS: string[][] = [
  ['#fccbcd', '#ffe0b2', '#fff9c4', '#c8e6c9', '#ace5dc', '#b2ebf2', '#bbd9fb', '#d1c4e9', '#e1bee7', '#f8bbd0'],
  ['#faa1a4', '#ffcc80', '#fff59d', '#a5d6a7', '#70ccbd', '#80deea', '#90bff9', '#b39ddb', '#ce93d8', '#f48fb1'],
  ['#f77c80', '#ffb74d', '#fff176', '#81c784', '#42bda8', '#4dd0e1', '#5b9cf6', '#9575cd', '#ba68c8', '#f06292'],
  ['#f7525f', '#ffa726', '#ffee58', '#66bb6a', '#22ab94', '#26c6da', '#3179f5', '#7e57c2', '#ab47bc', '#ec407a'],
  ['#b22833', '#f57c00', '#fbc02d', '#388e3c', '#056656', '#0097a7', '#1848cc', '#512da8', '#7b1fa2', '#c2185b'],
  ['#801922', '#e65100', '#f57f17', '#1b5e20', '#00332a', '#006064', '#0c3299', '#311b92', '#4a148c', '#880e4f'],
];

export function parseColor(input: string, fallbackHex = '#2962ff'): { hex: string; alpha: number } {
  if (!input) return { hex: fallbackHex, alpha: 1 };
  const trimmed = input.trim();
  if (trimmed === 'transparent') return { hex: fallbackHex, alpha: 0 };
  if (trimmed.startsWith('#')) {
    const clean = trimmed.slice(1);
    if (clean.length === 6) return { hex: `#${clean.toLowerCase()}`, alpha: 1 };
    if (clean.length === 8) {
      const hexPart = clean.slice(0, 6).toLowerCase();
      const a = parseInt(clean.slice(6, 8), 16) / 255;
      return { hex: `#${hexPart}`, alpha: Math.max(0, Math.min(1, a)) };
    }
    if (clean.length === 3) {
      const expanded = clean
        .split('')
        .map((c) => c + c)
        .join('');
      return { hex: `#${expanded.toLowerCase()}`, alpha: 1 };
    }
  }
  const rgbaMatch = trimmed.match(
    /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/i
  );
  if (rgbaMatch) {
    const r = Math.max(0, Math.min(255, parseInt(rgbaMatch[1], 10)));
    const g = Math.max(0, Math.min(255, parseInt(rgbaMatch[2], 10)));
    const b = Math.max(0, Math.min(255, parseInt(rgbaMatch[3], 10)));
    const a = rgbaMatch[4] !== undefined ? Math.max(0, Math.min(1, parseFloat(rgbaMatch[4]))) : 1;
    const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
    return { hex, alpha: a };
  }
  return { hex: fallbackHex, alpha: 1 };
}

export function buildColorString(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const a = Math.max(0, Math.min(1, alpha));
  if (a >= 0.995) return `#${clean.toLowerCase()}`;
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(2))})`;
  }
  return hex;
}

function loadCustomColors(): string[] {
  try {
    const raw = localStorage.getItem(CUSTOM_COLORS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 9) : [];
  } catch {
    return [];
  }
}

function saveCustomColors(colors: string[]) {
  try {
    localStorage.setItem(CUSTOM_COLORS_KEY, JSON.stringify(colors.slice(0, 9)));
  } catch {}
}

export const ColorPalettePopover: React.FC<ColorPalettePopoverProps> = ({
  value,
  onChange,
  align = 'left',
  inline = false,
  hideOpacity = false,
  thickness,
  onChangeThickness,
  extraAction,
}) => {
  const lastHexRef = useRef<string>('#2962ff');
  const parsed = parseColor(value, lastHexRef.current);
  lastHexRef.current = parsed.hex;
  const activeHex = parsed.hex;
  const alpha = parsed.alpha;
  const opacityPct = Math.round(alpha * 100);

  const [customColors, setCustomColors] = useState<string[]>(() => loadCustomColors());
  const [inputDraft, setInputDraft] = useState<string>(`${opacityPct}%`);
  const [isInputFocused, setIsInputFocused] = useState(false);

  const colorInputRef = useRef<HTMLInputElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    if (!isInputFocused) {
      setInputDraft(`${opacityPct}%`);
    }
  }, [opacityPct, isInputFocused]);

  const selectHex = (hex: string) => {
    const normalized = hex.toLowerCase();
    lastHexRef.current = normalized;
    // If opacity was 0%, automatically restore 100% when picking a color swatch so it's visible
    const nextAlpha = alpha <= 0.01 ? 1 : alpha;
    onChange(buildColorString(normalized, nextAlpha));
  };

  const handleOpacityChange = (pct: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    onChange(buildColorString(lastHexRef.current, clamped / 100));
  };

  const updateOpacityFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = (clientX - rect.left) / rect.width;
    const pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
    handleOpacityChange(pct);
    if (!isInputFocused) {
      setInputDraft(`${pct}%`);
    }
  };

  const handleAddCustomColor = (hex: string) => {
    const normalized = hex.toLowerCase();
    lastHexRef.current = normalized;
    const next = [normalized, ...customColors.filter((c) => c !== normalized)].slice(0, 9);
    setCustomColors(next);
    saveCustomColors(next);
    onChange(buildColorString(normalized, alpha <= 0.01 ? 1 : alpha));
  };

  const commitDraftValue = (raw: string) => {
    const numeric = parseInt(raw.replace(/[^0-9]/g, ''), 10);
    if (Number.isNaN(numeric)) {
      setInputDraft(`${opacityPct}%`);
      return;
    }
    const clamped = Math.max(0, Math.min(100, numeric));
    handleOpacityChange(clamped);
    setInputDraft(`${clamped}%`);
  };

  const renderSwatch = (hex: string) => {
    const isSelected = activeHex === hex.toLowerCase();
    const isWhite = hex.toLowerCase() === '#ffffff';
    return (
      <button
        key={hex}
        type="button"
        onClick={() => selectHex(hex)}
        title={hex}
        className={`relative w-[19px] h-[19px] rounded-[4px] shrink-0 cursor-pointer transition-transform duration-100 hover:scale-110 flex items-center justify-center ${
          isSelected
            ? 'ring-2 ring-[#131722] dark:ring-white z-10'
            : isWhite
            ? 'border border-[#d1d4dc] dark:border-[#434651]'
            : 'border border-black/10 dark:border-white/10'
        }`}
        style={{ backgroundColor: hex }}
      >
        {isSelected && (
          <span className="pointer-events-none w-[15px] h-[15px] rounded-[2.5px] border-[1.5px] border-white dark:border-[#131722] block" />
        )}
      </button>
    );
  };

  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      className={
        inline
          ? 'w-[235px] select-none'
          : `absolute ${
              align === 'right' ? 'right-0' : 'left-0'
            } top-9 w-[261px] p-[13px] rounded-[10px] bg-[var(--bg-surface)] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.22)] z-50 select-none`
      }
    >
      {/* Row 1: Grayscale */}
      <div className="grid grid-cols-10 gap-[5px] mb-[6px]">
        {GRAYSCALE_ROW.map(renderSwatch)}
      </div>

      {/* Row 2: Vivid Primaries */}
      <div className="grid grid-cols-10 gap-[5px] mb-[10px]">
        {PRIMARY_ROW.map(renderSwatch)}
      </div>

      {/* Rows 3-8: Shade Matrix */}
      <div className="space-y-[5px] mb-3">
        {SHADE_ROWS.map((row, idx) => (
          <div key={idx} className="grid grid-cols-10 gap-[5px]">
            {row.map(renderSwatch)}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-[var(--border)] my-2.5" />

      {/* Custom Colors Row + Plus Button */}
      <div className="flex items-center gap-[5px] flex-wrap">
        <button
          type="button"
          onClick={() => colorInputRef.current?.click()}
          title="Add custom color"
          className="w-[19px] h-[19px] rounded-[4px] border border-transparent hover:border-[var(--border)] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] cursor-pointer shrink-0 transition-colors"
        >
          <Plus className="w-[15px] h-[15px]" strokeWidth={1.7} />
        </button>
        <input
          ref={colorInputRef}
          type="color"
          value={activeHex}
          onChange={(e) => handleAddCustomColor(e.target.value)}
          className="sr-only"
        />
        {customColors.map((hex) => renderSwatch(hex))}
      </div>

      {/* Opacity Slider (TradingView Checkerboard Style with 60fps Pointer Capture + Editable Input) */}
      {!hideOpacity && (
        <div className="mt-2.5">
          <div className="text-[11.5px] text-[var(--text-muted)] font-normal mb-1.5">Opacity</div>
          <div className="flex items-center gap-3">
            <div
              ref={trackRef}
              onPointerDown={(e) => {
                e.stopPropagation();
                e.currentTarget.setPointerCapture(e.pointerId);
                isDraggingRef.current = true;
                updateOpacityFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDraggingRef.current) return;
                updateOpacityFromClientX(e.clientX);
              }}
              onPointerUp={(e) => {
                if (!isDraggingRef.current) return;
                isDraggingRef.current = false;
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
              }}
              onPointerCancel={() => {
                isDraggingRef.current = false;
              }}
              className="relative flex-1 h-[22px] flex items-center cursor-pointer touch-none"
              title={`Opacity ${opacityPct}%`}
            >
              {/* Track Pill (10px tall, exact 5px checkerboard, border layered on top to prevent edge bleed) */}
              <div className="relative w-full h-[10px] rounded-full overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'repeating-conic-gradient(#c8ccd4 0% 25%, #ffffff 0% 50%)',
                    backgroundSize: '10px 10px',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(to right, rgba(0,0,0,0), ${activeHex})`,
                  }}
                />
                <div className="absolute inset-0 rounded-full border border-black/12 dark:border-white/15 pointer-events-none" />
              </div>

              {/* Crisp circular thumb */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[15px] h-[15px] rounded-full bg-white border-[2.5px] border-[#131722] shadow-[0_1px_3px_rgba(0,0,0,0.3)] pointer-events-none"
                style={{
                  left: `calc(7px + (100% - 14px) * ${opacityPct / 100})`,
                }}
              />
            </div>

            {/* Editable Percentage Input Box (unlocked!) */}
            <input
              type="text"
              inputMode="numeric"
              value={inputDraft}
              onFocus={(e) => {
                setIsInputFocused(true);
                setInputDraft(String(opacityPct));
                requestAnimationFrame(() => e.target.select());
              }}
              onChange={(e) => {
                const raw = e.target.value.replace(/[^0-9]/g, '');
                setInputDraft(raw);
                if (raw !== '') {
                  const num = Math.max(0, Math.min(100, parseInt(raw, 10)));
                  handleOpacityChange(num);
                }
              }}
              onBlur={() => {
                setIsInputFocused(false);
                commitDraftValue(inputDraft);
              }}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === 'Enter') {
                  commitDraftValue(inputDraft);
                  (e.target as HTMLInputElement).blur();
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  const next = Math.min(100, opacityPct + 1);
                  handleOpacityChange(next);
                  setInputDraft(String(next));
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  const next = Math.max(0, opacityPct - 1);
                  handleOpacityChange(next);
                  setInputDraft(String(next));
                }
              }}
              className="w-[54px] h-[28px] px-1.5 rounded-[6px] border border-[var(--border-control)] focus:border-[#131722] dark:focus:border-[#d1d4dc] bg-[var(--bg-surface)] text-right font-mono-num text-[12.5px] text-[var(--text-main)] outline-none shrink-0 transition-colors"
            />
          </div>
        </div>
      )}

      {/* Optional Line Thickness Selector (TradingView 1px..4px bar selector) */}
      {onChangeThickness && (
        <div className="mt-3 pt-2.5 border-t border-[var(--border)]">
          <div className="text-[11.5px] text-[var(--text-muted)] font-normal mb-1.5">Thickness</div>
          <div className="grid grid-cols-4 rounded-[6px] border border-[var(--border-control)] overflow-hidden divide-x divide-[var(--border-control)]">
            {[1, 2, 3, 4].map((w) => {
              const active = (thickness ?? 1) === w;
              return (
                <button
                  key={w}
                  type="button"
                  onClick={() => onChangeThickness(w)}
                  className={`h-[30px] flex items-center justify-center cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#131722] dark:bg-[#f2f2f2] text-white dark:text-[#131722]'
                      : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-hover)] text-[var(--text-main)]'
                  }`}
                  title={`${w}px`}
                >
                  <span
                    className="w-[22px] rounded-full bg-current block"
                    style={{ height: `${w}px` }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {extraAction && (
        <div className="mt-3 pt-2.5 border-t border-[var(--border)]">
          <button
            type="button"
            onClick={extraAction.onClick}
            className="w-full py-1.5 px-2.5 rounded-md bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] border border-[var(--border)] text-xs font-semibold text-[var(--text-main)] cursor-pointer"
          >
            {extraAction.label}
          </button>
        </div>
      )}
    </div>
  );
};
