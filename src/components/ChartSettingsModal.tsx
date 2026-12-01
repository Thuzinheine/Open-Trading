import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  CandlestickChart,
  AlignLeft,
  SlidersHorizontal,
  Pencil,
  TrendingUp,
  AlarmClock,
  Calendar,
  ChevronDown,
  Trash2,
  Volume2,
  VolumeX,
  HelpCircle,
} from 'lucide-react';
import {
  ChartSettings,
  ChartSettingsTab,
  ChartSettingsTemplate,
  DrawingLineStyle,
} from '../types/trading';
import { DEFAULT_CHART_SETTINGS } from '../utils/storage';
import { ColorPalettePopover } from './ColorPalettePopover';
import { TvSelect } from './TvSelect';
import { playAlertChime } from '../utils/binance';

interface ChartSettingsModalProps {
  open: boolean;
  initialTab?: ChartSettingsTab;
  settings: ChartSettings;
  isDarkMode: boolean;
  templates: ChartSettingsTemplate[];
  onClose: () => void;
  onLiveChange: (next: ChartSettings) => void;
  onSaveTemplate: (tpl: ChartSettingsTemplate) => void;
  onDeleteTemplate: (id: string) => void;
  onResetChartView?: () => void;
}

const NAV_TABS: { id: ChartSettingsTab; label: string; icon: React.ReactNode }[] = [
  { id: 'symbol', label: 'Symbol', icon: <CandlestickChart className="w-[17px] h-[17px]" strokeWidth={1.6} /> },
  { id: 'status_line', label: 'Status line', icon: <AlignLeft className="w-[17px] h-[17px]" strokeWidth={1.6} /> },
  { id: 'scales', label: 'Scales and lines', icon: <SlidersHorizontal className="w-[17px] h-[17px]" strokeWidth={1.6} /> },
  { id: 'canvas', label: 'Canvas', icon: <Pencil className="w-[17px] h-[17px]" strokeWidth={1.6} /> },
  { id: 'trading', label: 'Trading', icon: <TrendingUp className="w-[17px] h-[17px]" strokeWidth={1.6} /> },
  { id: 'alerts', label: 'Alerts', icon: <AlarmClock className="w-[17px] h-[17px]" strokeWidth={1.6} /> },
  { id: 'events', label: 'Events', icon: <Calendar className="w-[17px] h-[17px]" strokeWidth={1.6} /> },
];

// Exact 4x4 checkerboard inside a 24x24px inner swatch box (12px repeating conic period = 6px squares)
const CHECKERBOARD_24_STYLE: React.CSSProperties = {
  backgroundImage: 'repeating-conic-gradient(#c8ccd4 0% 25%, #ffffff 0% 50%)',
  backgroundSize: '12px 12px',
  backgroundPosition: '0 0',
};

// Exact 4x4 checkerboard inside a 22x22px inner swatch box (11px repeating conic period = 5.5px squares)
const CHECKERBOARD_22_STYLE: React.CSSProperties = {
  backgroundImage: 'repeating-conic-gradient(#c8ccd4 0% 25%, #ffffff 0% 50%)',
  backgroundSize: '11px 11px',
  backgroundPosition: '0 0',
};

// Custom TradingView rounded-square dark-fill checkbox
const TvCheckbox: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: React.ReactNode;
  className?: string;
  indented?: boolean;
}> = ({ checked, onChange, disabled = false, label, className = '', indented = false }) => {
  return (
    <label
      className={`inline-flex items-center gap-2.5 select-none ${
        disabled ? 'opacity-45 cursor-not-allowed' : 'cursor-pointer'
      } ${indented ? 'ml-6' : ''} ${className}`}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        disabled={disabled}
        onClick={(e) => {
          e.preventDefault();
          if (!disabled) onChange(!checked);
        }}
        className={`w-[16px] h-[16px] rounded-[4px] shrink-0 inline-flex items-center justify-center transition-colors duration-100 outline-none ${
          checked
            ? 'bg-[#131722] dark:bg-[#f2f2f2] border border-[#131722] dark:border-[#f2f2f2] text-white dark:text-[#131722]'
            : 'bg-transparent border border-[#b2b5be] dark:border-[#5d606b] hover:border-[#787b86]'
        }`}
      >
        {checked && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path
              d="M1.2 4.1L3.7 6.6L8.8 1.4"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
      {label !== undefined && <span className="text-[13px] leading-[18px]">{label}</span>}
    </label>
  );
};

// Smooth 60fps pointer-captured checkerboard-to-color slider (Status line -> Background)
const TvCheckerboardSlider: React.FC<{
  value: number;
  disabled?: boolean;
  color?: string;
  onChange: (pct: number) => void;
}> = ({ value, disabled = false, color = '#2962ff', onChange }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const pct = Math.max(0, Math.min(100, Math.round(value)));

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = Math.max(0, Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100)));
    onChange(next);
  };

  return (
    <div
      ref={trackRef}
      onPointerDown={(e) => {
        if (disabled) return;
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current || disabled) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        if (!draggingRef.current) return;
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
      className={`relative w-[118px] h-[22px] flex items-center touch-none ${
        disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
      }`}
      title={`${pct}%`}
    >
      <div className="relative w-full h-[10px] rounded-full overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'repeating-conic-gradient(#c8ccd4 0% 25%, #ffffff 0% 50%)',
            backgroundSize: '10px 10px',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right, rgba(41,98,255,0.12), ${color})`,
          }}
        />
        <div className="absolute inset-0 rounded-full border border-black/10 dark:border-white/15 pointer-events-none" />
      </div>
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[15px] h-[15px] rounded-full bg-white border-[2.5px] border-[#131722] shadow-[0_1px_3px_rgba(0,0,0,0.3)] pointer-events-none"
        style={{ left: `calc(7px + (100% - 14px) * ${pct / 100})` }}
      />
    </div>
  );
};

// Smooth 60fps pointer-captured dark-track slider (Trading -> Execution sound, Alerts -> Alert volume)
const TvSolidSlider: React.FC<{
  value: number;
  disabled?: boolean;
  onChange: (pct: number) => void;
}> = ({ value, disabled = false, onChange }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const pct = Math.max(0, Math.min(100, Math.round(value)));

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = Math.max(0, Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100)));
    onChange(next);
  };

  return (
    <div
      ref={trackRef}
      onPointerDown={(e) => {
        if (disabled) return;
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        draggingRef.current = true;
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current || disabled) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={(e) => {
        if (!draggingRef.current) return;
        draggingRef.current = false;
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      }}
      onPointerCancel={() => {
        draggingRef.current = false;
      }}
      className={`relative w-[112px] h-[22px] flex items-center touch-none ${
        disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
      }`}
      title={`${pct}%`}
    >
      <div className="relative w-full h-[4px] rounded-full bg-[#e0e3eb] dark:bg-[#363a45] overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-[#131722] dark:bg-[#f2f2f2] rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[14px] h-[14px] rounded-full bg-white border-[2px] border-[#131722] shadow-[0_1px_2px_rgba(0,0,0,0.25)] pointer-events-none"
        style={{ left: `calc(6px + (100% - 12px) * ${pct / 100})` }}
      />
    </div>
  );
};

// Unlocked numeric input that allows clearing and typing freely without snapping to 0 mid-keystroke
const TvNumberInput: React.FC<{
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  className?: string;
}> = ({ value, min, max, onChange, className = '' }) => {
  const [draft, setDraft] = useState<string>(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) {
      setDraft(String(value));
    }
  }, [value, focused]);

  const commit = (raw: string) => {
    const parsed = parseInt(raw.replace(/[^0-9-]/g, ''), 10);
    if (Number.isNaN(parsed)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.max(min, Math.min(max, parsed));
    onChange(clamped);
    setDraft(String(clamped));
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      value={draft}
      onFocus={(e) => {
        setFocused(true);
        requestAnimationFrame(() => e.target.select());
      }}
      onChange={(e) => {
        const cleaned = e.target.value.replace(/[^0-9]/g, '');
        setDraft(cleaned);
        if (cleaned !== '') {
          const num = parseInt(cleaned, 10);
          if (!Number.isNaN(num)) {
            onChange(Math.max(min, Math.min(max, num)));
          }
        }
      }}
      onBlur={() => {
        setFocused(false);
        commit(draft);
      }}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'Enter') {
          commit(draft);
          (e.target as HTMLInputElement).blur();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const next = Math.min(max, value + 1);
          onChange(next);
          setDraft(String(next));
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          const next = Math.max(min, value - 1);
          onChange(next);
          setDraft(String(next));
        }
      }}
      className={className}
    />
  );
};

interface SwatchPickerProps {
  id: string;
  color: string;
  fallbackColor?: string;
  splitColorB?: string;
  hideOpacity?: boolean;
  disabled?: boolean;
  openPickerId: string | null;
  setOpenPickerId: (id: string | null) => void;
  onChange: (c: string) => void;
  title?: string;
}

const SwatchPicker: React.FC<SwatchPickerProps> = ({
  id,
  color,
  fallbackColor = '#2962ff',
  splitColorB,
  hideOpacity = false,
  disabled = false,
  openPickerId,
  setOpenPickerId,
  onChange,
  title,
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 100, left: 100 });
  const isOpen = openPickerId === id;
  const displayColor = color || fallbackColor;

  const computePos = useCallback(() => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const popW = 261;
    const popH = hideOpacity ? 276 : 336;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    const top =
      rect.bottom + popH + 12 > window.innerHeight
        ? Math.max(12, rect.top - popH - 6)
        : rect.bottom + 6;
    setPos({ top, left });
  }, [hideOpacity]);

  useLayoutEffect(() => {
    if (isOpen) computePos();
  }, [isOpen, computePos]);

  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (btnRef.current?.contains(target)) return;
      if (popRef.current?.contains(target)) return;
      setOpenPickerId(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPickerId(null);
    };
    window.addEventListener('mousedown', onOutside, true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', computePos);
    window.addEventListener('scroll', computePos, true);
    return () => {
      window.removeEventListener('mousedown', onOutside, true);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', computePos);
      window.removeEventListener('scroll', computePos, true);
    };
  }, [isOpen, setOpenPickerId, computePos]);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    if (isOpen) {
      setOpenPickerId(null);
      return;
    }
    computePos();
    setOpenPickerId(id);
  };

  const isTranslucent =
    !splitColorB &&
    (displayColor === 'transparent' ||
      /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*(0(\.\d+)?|1\.0*)\s*\)$/i.test(displayColor.trim()) &&
        !/,\s*1(?:\.0+)?\s*\)$/.test(displayColor.trim()));

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        disabled={disabled}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={toggle}
        title={title || displayColor}
        className={`w-[34px] h-[34px] rounded-[6px] border bg-[var(--bg-surface)] p-[4px] flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0 transition-colors ${
          isOpen
            ? 'border-[#2962ff] ring-1 ring-[#2962ff]'
            : 'border-[var(--border)] hover:border-[var(--text-muted)]'
        }`}
      >
        {isTranslucent ? (
          <span className="w-full h-full rounded-[4px] relative overflow-hidden block">
            <span className="absolute inset-0" style={CHECKERBOARD_24_STYLE} />
            <span className="absolute inset-0" style={{ backgroundColor: displayColor }} />
            <span className="absolute inset-0 rounded-[4px] border border-black/10 dark:border-white/10 pointer-events-none" />
          </span>
        ) : (
          <span
            className="w-full h-full rounded-[4px] border border-black/10 dark:border-white/10 block"
            style={
              splitColorB
                ? { background: `linear-gradient(135deg, ${displayColor} 50%, ${splitColorB} 50%)` }
                : { backgroundColor: displayColor }
            }
          />
        )}
      </button>
      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popRef}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="tv-animate-menu fixed z-[9999] w-[261px] p-[13px] rounded-[10px] bg-[var(--bg-surface)] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.22)] select-none"
            style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
          >
            <ColorPalettePopover
              inline
              hideOpacity={hideOpacity}
              value={displayColor}
              onChange={onChange}
              onClose={() => setOpenPickerId(null)}
            />
          </div>,
          document.body
        )}
    </>
  );
};

// Unified TradingView [color square | line style preview] control
const LineStyleSwatchPicker: React.FC<{
  id: string;
  color: string;
  fallbackColor?: string;
  lineStyle: DrawingLineStyle;
  disabled?: boolean;
  openPickerId: string | null;
  setOpenPickerId: (id: string | null) => void;
  onChangeColor: (c: string) => void;
  onChangeLineStyle: (s: DrawingLineStyle) => void;
  title?: string;
}> = ({
  id,
  color,
  fallbackColor = '#9598a1',
  lineStyle,
  disabled = false,
  openPickerId,
  setOpenPickerId,
  onChangeColor,
  onChangeLineStyle,
  title,
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 100, left: 100 });
  const isOpen = openPickerId === id;
  const displayColor = color || fallbackColor;

  const computePos = useCallback(() => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const popW = 261;
    const popH = 382;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    const top =
      rect.bottom + popH + 12 > window.innerHeight
        ? Math.max(12, rect.top - popH - 6)
        : rect.bottom + 6;
    setPos({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (isOpen) computePos();
  }, [isOpen, computePos]);

  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (btnRef.current?.contains(target)) return;
      if (popRef.current?.contains(target)) return;
      setOpenPickerId(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPickerId(null);
    };
    window.addEventListener('mousedown', onOutside, true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', computePos);
    window.addEventListener('scroll', computePos, true);
    return () => {
      window.removeEventListener('mousedown', onOutside, true);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', computePos);
      window.removeEventListener('scroll', computePos, true);
    };
  }, [isOpen, setOpenPickerId, computePos]);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled) return;
    if (isOpen) {
      setOpenPickerId(null);
      return;
    }
    computePos();
    setOpenPickerId(id);
  };

  const dashArray = lineStyle === 'dashed' ? '4 2.5' : lineStyle === 'dotted' ? '1.5 2' : undefined;
  const isTranslucent =
    displayColor === 'transparent' ||
    (/^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*(0(\.\d+)?|1\.0*)\s*\)$/i.test(displayColor.trim()) &&
      !/,\s*1(?:\.0+)?\s*\)$/.test(displayColor.trim()));

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        disabled={disabled}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={toggle}
        title={title}
        className={`h-[34px] px-[5px] rounded-[6px] border bg-[var(--bg-surface)] inline-flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0 transition-colors ${
          isOpen
            ? 'border-[#2962ff] ring-1 ring-[#2962ff]'
            : 'border-[var(--border)] hover:border-[var(--text-muted)]'
        }`}
      >
        {isTranslucent ? (
          <span className="w-[22px] h-[22px] rounded-[4px] relative overflow-hidden shrink-0 block">
            <span className="absolute inset-0" style={CHECKERBOARD_22_STYLE} />
            <span className="absolute inset-0" style={{ backgroundColor: displayColor }} />
            <span className="absolute inset-0 rounded-[4px] border border-black/10 dark:border-white/10 pointer-events-none" />
          </span>
        ) : (
          <span
            className="w-[22px] h-[22px] rounded-[4px] border border-black/10 dark:border-white/10 shrink-0 block"
            style={{ backgroundColor: displayColor }}
          />
        )}
        <svg width="24" height="10" viewBox="0 0 24 10" className="text-[var(--text-main)] shrink-0">
          <line
            x1="1"
            y1="5"
            x2="23"
            y2="5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray={dashArray}
            strokeLinecap="round"
          />
        </svg>
      </button>
      {isOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popRef}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="tv-animate-menu fixed z-[9999] w-[261px] p-[13px] rounded-[10px] bg-[var(--bg-surface)] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.22)] select-none space-y-2.5"
            style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
          >
            <div className="grid grid-cols-3 gap-1.5">
              {(['solid', 'dashed', 'dotted'] as DrawingLineStyle[]).map((st) => {
                const active = lineStyle === st;
                const d = st === 'dashed' ? '4 2.5' : st === 'dotted' ? '1.5 2' : undefined;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => onChangeLineStyle(st)}
                    className={`h-[28px] rounded-[6px] border flex items-center justify-center cursor-pointer transition-colors ${
                      active
                        ? 'border-[#131722] dark:border-[var(--accent)] bg-[#f0f3fa] dark:bg-[var(--bg-active)] text-[var(--text-main)]'
                        : 'border-[var(--border)] hover:bg-[var(--bg-hover)] text-[var(--text-muted)]'
                    }`}
                    title={st}
                  >
                    <svg width="28" height="10" viewBox="0 0 28 10">
                      <line
                        x1="2"
                        y1="5"
                        x2="26"
                        y2="5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeDasharray={d}
                      />
                    </svg>
                  </button>
                );
              })}
            </div>
            <ColorPalettePopover
              inline
              value={displayColor}
              onChange={onChangeColor}
              onClose={() => setOpenPickerId(null)}
            />
          </div>,
          document.body
        )}
    </>
  );
};

// Diagonal dual-color + line preview pill (used for Symbol and High & Low in Scales and lines, with Thickness selector matching 73fabb4a.png)
const SplitLineSwatch: React.FC<{
  id: string;
  colorA: string;
  colorB: string;
  disabled?: boolean;
  openPickerId: string | null;
  setOpenPickerId: (id: string | null) => void;
  onChangeColor?: (c: string) => void;
  title?: string;
}> = ({
  id,
  colorA,
  colorB,
  disabled = false,
  openPickerId,
  setOpenPickerId,
  onChangeColor,
  title,
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 100, left: 100 });
  const [thickness, setThickness] = useState<number>(1);
  const isOpen = openPickerId === id;

  const computePos = useCallback(() => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const popW = 261;
    const popH = 342;
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    const top =
      rect.bottom + popH + 12 > window.innerHeight
        ? Math.max(12, rect.top - popH - 6)
        : rect.bottom + 6;
    setPos({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (isOpen) computePos();
  }, [isOpen, computePos]);

  useEffect(() => {
    if (!isOpen) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (btnRef.current?.contains(target) || popRef.current?.contains(target)) return;
      setOpenPickerId(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPickerId(null);
    };
    window.addEventListener('mousedown', onOutside, true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', computePos);
    window.addEventListener('scroll', computePos, true);
    return () => {
      window.removeEventListener('mousedown', onOutside, true);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', computePos);
      window.removeEventListener('scroll', computePos, true);
    };
  }, [isOpen, setOpenPickerId, computePos]);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (disabled || !onChangeColor) return;
    if (isOpen) {
      setOpenPickerId(null);
      return;
    }
    computePos();
    setOpenPickerId(id);
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        disabled={disabled}
        onClick={toggle}
        title={title}
        className={`h-[34px] px-[5px] rounded-[6px] border bg-[var(--bg-surface)] inline-flex items-center gap-2 shrink-0 transition-colors ${
          isOpen
            ? 'border-[#2962ff] ring-1 ring-[#2962ff]'
            : 'border-[var(--border)] hover:border-[#9598a1] dark:hover:border-[#787b86]'
        } ${onChangeColor && !disabled ? 'cursor-pointer' : 'cursor-default'} ${
          disabled ? 'opacity-45' : ''
        }`}
      >
        <span
          className="w-[22px] h-[22px] rounded-[4px] border border-black/10 dark:border-white/10 shrink-0 block"
          style={{
            background: `linear-gradient(135deg, ${colorA} 50%, ${colorB} 50%)`,
          }}
        />
        <svg width="24" height="10" viewBox="0 0 24 10" className="text-[var(--text-main)] shrink-0">
          <line x1="1" y1="5" x2="23" y2="5" stroke="currentColor" strokeWidth={thickness} />
        </svg>
      </button>
      {isOpen &&
        onChangeColor &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popRef}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            className="tv-animate-menu fixed z-[9999] w-[261px] p-[13px] rounded-[10px] bg-[var(--bg-surface)] border border-black/[0.08] dark:border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.22)] select-none"
            style={{ top: `${pos.top}px`, left: `${pos.left}px` }}
          >
            <ColorPalettePopover
              inline
              hideOpacity
              thickness={thickness}
              onChangeThickness={setThickness}
              value={colorA}
              onChange={onChangeColor}
              onClose={() => setOpenPickerId(null)}
            />
          </div>,
          document.body
        )}
    </>
  );
};

// Multi-checkbox dropdown matching TradingView's Symbol / Watermark / High & Low selectors
interface MultiCheckOption {
  key: string;
  label: string;
  checked: boolean;
  onToggle: (next: boolean) => void;
}

const TvMultiCheckSelect: React.FC<{
  summary: string;
  items: MultiCheckOption[];
  className?: string;
}> = ({ summary, items, className = '' }) => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ top: number; left: number; minWidth: number } | null>(null);

  const updatePos = () => {
    const btn = triggerRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const estH = items.length * 34 + 12;
    const spaceBelow = window.innerHeight - rect.bottom - 10;
    const openUp = spaceBelow < estH && rect.top > estH;
    setCoords({
      top: openUp ? Math.max(8, rect.top - estH - 4) : rect.bottom + 4,
      left: Math.max(8, Math.min(window.innerWidth - Math.max(rect.width, 160) - 8, rect.left)),
      minWidth: rect.width,
    });
  };

  useLayoutEffect(() => {
    if (open) updatePos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('mousedown', onDown, true);
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('mousedown', onDown, true);
      window.removeEventListener('keydown', onKey, true);
    };
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`h-[34px] px-2.5 rounded-[7px] border bg-[var(--bg-surface)] text-[13px] text-[var(--text-main)] inline-flex items-center justify-between gap-2 transition-colors outline-none select-none cursor-pointer ${
          open
            ? 'border-[#131722] dark:border-[#d1d4dc]'
            : 'border-[var(--border)] hover:border-[#9598a1] dark:hover:border-[#787b86]'
        } ${className}`}
      >
        <span className="truncate">{summary}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
            open ? 'rotate-180 text-[var(--text-main)]' : ''
          }`}
          strokeWidth={1.7}
        />
      </button>

      {open &&
        coords &&
        createPortal(
          <div
            ref={menuRef}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              minWidth: coords.minWidth,
              zIndex: 9999,
            }}
            className="tv-animate-menu bg-[var(--bg-surface)] border border-black/[0.08] dark:border-white/[0.12] rounded-[8px] shadow-[0_6px_24px_rgba(0,0,0,0.14)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] p-1.5 space-y-0.5 select-none"
          >
            {items.map((it) => (
              <div
                key={it.key}
                onClick={() => it.onToggle(!it.checked)}
                className="px-2 py-1.5 rounded-[5px] hover:bg-[var(--bg-hover)] flex items-center gap-2.5 cursor-pointer"
              >
                <TvCheckbox checked={it.checked} onChange={it.onToggle} />
                <span className="text-[13px] text-[var(--text-main)] whitespace-nowrap">{it.label}</span>
              </div>
            ))}
          </div>,
          document.body
        )}
    </>
  );
};

export const ChartSettingsModal: React.FC<ChartSettingsModalProps> = ({
  open,
  initialTab = 'symbol',
  settings,
  isDarkMode,
  templates,
  onClose,
  onLiveChange,
  onSaveTemplate,
  onDeleteTemplate,
  onResetChartView,
}) => {
  const [activeTab, setActiveTab] = useState<ChartSettingsTab>(initialTab);
  const [snapshot, setSnapshot] = useState<ChartSettings | null>(null);
  const [openPickerId, setOpenPickerId] = useState<string | null>(null);
  const [templateMenuOpen, setTemplateMenuOpen] = useState(false);
  const [showSaveTpl, setShowSaveTpl] = useState(false);
  const [tplName, setTplName] = useState('');
  const [resetViewChecked, setResetViewChecked] = useState(false);
  const [modalOffset, setModalOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  useEffect(() => {
    if (open) {
      setActiveTab(initialTab);
      setSnapshot(JSON.parse(JSON.stringify(settings)));
      setOpenPickerId(null);
      setTemplateMenuOpen(false);
      setShowSaveTpl(false);
      setTplName('');
      setResetViewChecked(false);
      setModalOffset({ x: 0, y: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialTab]);

  if (!open) return null;

  const updateSection = <K extends keyof ChartSettings>(
    section: K,
    patch: Partial<ChartSettings[K]>
  ) => {
    onLiveChange({
      ...settings,
      [section]: {
        ...settings[section],
        ...patch,
      },
    });
  };

  const handleCancel = () => {
    if (snapshot) onLiveChange(snapshot);
    onClose();
  };

  const handleSaveTemplateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = tplName.trim();
    if (!clean) return;
    onSaveTemplate({
      id: `ctpl-${Date.now()}`,
      name: clean,
      settings: JSON.parse(JSON.stringify(settings)),
    });
    setTplName('');
    setShowSaveTpl(false);
    setTemplateMenuOpen(false);
  };

  const themeBgDefault = isDarkMode ? '#131722' : '#ffffff';
  const themeGridDefault = isDarkMode ? '#1e222d' : '#f0f3fa';
  const themeTextDefault = isDarkMode ? '#d1d4dc' : '#131722';
  const themeLineDefault = isDarkMode ? '#2a2e39' : '#e0e3eb';

  const numClass =
    'h-[34px] w-[104px] px-2.5 rounded-[7px] border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-main)] font-mono-num text-[13px] outline-none focus:border-[#131722] dark:focus:border-[#d1d4dc] transition-colors';

  const sectionHeading =
    'text-[11px] font-semibold tracking-[0.04em] text-[var(--text-muted)] uppercase pt-1';

  // Summary labels for multi-check dropdowns in Scales and lines
  const symbolLabelSummary = (() => {
    const parts: string[] = [];
    if (settings.scales.symbolShowName) parts.push('Name');
    if (settings.scales.symbolLabel !== 'hidden') parts.push('Value');
    if (settings.scales.symbolLabel === 'value_line') parts.push('line');
    if (parts.length === 0) return 'Hidden';
    if (parts.length === 2 && parts[0] === 'Value' && parts[1] === 'line') return 'Value, line';
    return parts.join(', ');
  })();

  const highLowSummary =
    settings.scales.highLowLines === 'value_line'
      ? 'Value, line'
      : settings.scales.highLowLines === 'value'
      ? 'Value'
      : 'Hidden';

  const watermarkSummary =
    settings.canvas.watermarkMode === 'symbol'
      ? 'Ticker, Interval'
      : settings.canvas.watermarkMode === 'replay'
      ? 'Replay mode'
      : 'None';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 select-none pointer-events-none">
      {/* Outer Drag-Positioning Wrapper (separated from tv-animate-modal so dragging is never locked by CSS animation) */}
      <div
        style={{ transform: `translate3d(${modalOffset.x}px, ${modalOffset.y}px, 0)` }}
        className="pointer-events-auto w-full max-w-[680px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tv-animate-modal w-full h-auto max-h-[min(684px,90vh)] bg-[var(--bg-surface)] border border-black/[0.08] dark:border-white/[0.12] rounded-[12px] shadow-[0_12px_40px_rgba(0,0,0,0.22)] flex flex-col overflow-hidden transition-[height] duration-150">
          {/* Freely Draggable Header with Pointer Capture */}
          <div
            onPointerDown={(e) => {
              if ((e.target as HTMLElement).closest('button, input')) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = {
                startX: e.clientX,
                startY: e.clientY,
                origX: modalOffset.x,
                origY: modalOffset.y,
              };
            }}
            onPointerMove={(e) => {
              if (!dragRef.current) return;
              setModalOffset({
                x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
                y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
              });
            }}
            onPointerUp={(e) => {
              if (!dragRef.current) return;
              dragRef.current = null;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
            onPointerCancel={() => {
              dragRef.current = null;
            }}
            title="Drag to move anywhere on chart"
            className="px-6 py-3.5 border-b border-[var(--border)]/70 flex items-center justify-between shrink-0 cursor-grab active:cursor-grabbing touch-none"
          >
            <h2 className="text-[18px] font-bold tracking-[-0.01em] text-[var(--text-main)]">Settings</h2>
            <button
              type="button"
              onClick={handleCancel}
              className="w-8 h-8 rounded-[6px] inline-flex items-center justify-center hover:bg-[var(--bg-hover)] text-[var(--text-main)]/80 hover:text-[var(--text-main)] transition-colors cursor-pointer"
            >
              <X className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>
          </div>

          {/* Body: Left Category Nav + Right Panel */}
          <div className="flex-1 flex min-h-0">
            {/* Left Navigation */}
            <nav className="w-[180px] py-3 px-2.5 space-y-0.5 shrink-0 bg-[var(--bg-surface)]">
              {NAV_TABS.map((t) => {
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(t.id);
                      setOpenPickerId(null);
                    }}
                    className={`w-full h-[36px] px-3 rounded-[6px] text-[13.5px] flex items-center gap-2.5 transition-colors cursor-pointer text-left ${
                      active
                        ? 'bg-[#f0f3fa] dark:bg-[#2a2e39] text-[var(--text-main)] font-medium'
                        : 'text-[var(--text-main)]/80 hover:bg-[var(--bg-hover)] hover:text-[var(--text-main)] font-normal'
                    }`}
                  >
                    <span className="shrink-0 text-[var(--text-main)]/85">{t.icon}</span>
                    <span className="truncate">{t.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Scrollable Settings Content */}
            <div className="flex-1 overflow-y-auto pl-6 pr-8 py-4 text-[13px] text-[var(--text-main)]">
              <div key={activeTab} className="tv-animate-tab space-y-3.5">
                {/* ==================== 1. SYMBOL ==================== */}
                {activeTab === 'symbol' && (
                  <>
                    <div className={sectionHeading}>Candles</div>

                    <div>
                      <TvCheckbox
                        checked={settings.symbol.colorBasedOnPrevClose}
                        onChange={(v) => updateSection('symbol', { colorBasedOnPrevClose: v })}
                        label="Color bars based on previous close"
                      />
                    </div>

                    <div className="grid grid-cols-[118px_auto] items-center gap-3">
                      <TvCheckbox
                        checked={settings.symbol.bodyEnabled}
                        onChange={(v) => updateSection('symbol', { bodyEnabled: v })}
                        label="Body"
                      />
                      <div className="flex items-center gap-2">
                        <SwatchPicker
                          id="sym-up"
                          color={settings.symbol.upColor}
                          disabled={!settings.symbol.bodyEnabled}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('symbol', { upColor: c })}
                          title="Bullish Body Color"
                        />
                        <SwatchPicker
                          id="sym-down"
                          color={settings.symbol.downColor}
                          disabled={!settings.symbol.bodyEnabled}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('symbol', { downColor: c })}
                          title="Bearish Body Color"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-[118px_auto] items-center gap-3">
                      <TvCheckbox
                        checked={settings.symbol.bordersEnabled}
                        onChange={(v) => updateSection('symbol', { bordersEnabled: v })}
                        label="Borders"
                      />
                      <div className="flex items-center gap-2">
                        <SwatchPicker
                          id="sym-bup"
                          color={settings.symbol.borderUpColor}
                          disabled={!settings.symbol.bordersEnabled}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('symbol', { borderUpColor: c })}
                          title="Bullish Border Color"
                        />
                        <SwatchPicker
                          id="sym-bdown"
                          color={settings.symbol.borderDownColor}
                          disabled={!settings.symbol.bordersEnabled}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('symbol', { borderDownColor: c })}
                          title="Bearish Border Color"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-[118px_auto] items-center gap-3">
                      <TvCheckbox
                        checked={settings.symbol.wickEnabled}
                        onChange={(v) => updateSection('symbol', { wickEnabled: v })}
                        label="Wick"
                      />
                      <div className="flex items-center gap-2">
                        <SwatchPicker
                          id="sym-wup"
                          color={settings.symbol.wickUpColor}
                          disabled={!settings.symbol.wickEnabled}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('symbol', { wickUpColor: c })}
                          title="Bullish Wick Color"
                        />
                        <SwatchPicker
                          id="sym-wdown"
                          color={settings.symbol.wickDownColor}
                          disabled={!settings.symbol.wickEnabled}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('symbol', { wickDownColor: c })}
                          title="Bearish Wick Color"
                        />
                      </div>
                    </div>

                    <div className="pt-3.5 pb-1 space-y-3">
                      <div className={sectionHeading}>Data Modification</div>

                      <div className="grid grid-cols-[118px_124px] items-center gap-3">
                        <span>Precision</span>
                        <TvSelect
                          value={settings.symbol.precision}
                          onChange={(val) =>
                            updateSection('symbol', {
                              precision: val as ChartSettings['symbol']['precision'],
                            })
                          }
                          options={[
                            { value: 'default', label: 'Default' },
                            { value: '0', label: 'Integer' },
                            { value: '1', label: '1/10' },
                            { value: '2', label: '1/100' },
                            { value: '3', label: '1/1000' },
                            { value: '4', label: '1/10000' },
                            { value: '5', label: '1/100000' },
                            { value: '6', label: '1/1000000' },
                            { value: '7', label: '1/10000000' },
                            { value: '8', label: '1/100000000' },
                          ]}
                          className="w-full"
                        />
                      </div>

                      <div className="grid grid-cols-[118px_124px] items-center gap-3">
                        <span>Timezone</span>
                        <TvSelect
                          value={settings.symbol.timezone}
                          onChange={(val) => updateSection('symbol', { timezone: String(val) })}
                          options={[
                            { value: 'UTC', label: 'UTC' },
                            { value: 'local', label: 'Exchange' },
                            { value: 'Pacific/Honolulu', label: '(UTC-10) Honolulu' },
                            { value: 'America/Anchorage', label: '(UTC-9) Anchorage' },
                            { value: 'America/Los_Angeles', label: '(UTC-8) Los Angeles' },
                            { value: 'America/Denver', label: '(UTC-7) Denver' },
                            { value: 'America/Chicago', label: '(UTC-6) Chicago' },
                            { value: 'America/New_York', label: '(UTC-5) New York' },
                            { value: 'Europe/London', label: '(UTC+0) London' },
                            { value: 'Europe/Berlin', label: '(UTC+1) Berlin' },
                            { value: 'Asia/Dubai', label: '(UTC+4) Dubai' },
                            { value: 'Asia/Yangon', label: '(UTC+6:30) Yangon' },
                            { value: 'Asia/Bangkok', label: '(UTC+7) Bangkok' },
                            { value: 'Asia/Singapore', label: '(UTC+8) Singapore' },
                            { value: 'Asia/Tokyo', label: '(UTC+9) Tokyo' },
                            { value: 'Australia/Sydney', label: '(UTC+10) Sydney' },
                          ]}
                          className="w-full"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* ==================== 2. STATUS LINE ==================== */}
                {activeTab === 'status_line' && (
                  <>
                    <div className={sectionHeading}>Instrument</div>

                    <div>
                      <TvCheckbox
                        checked={settings.statusLine.logo}
                        onChange={(v) => updateSection('statusLine', { logo: v })}
                        label="Logo"
                      />
                    </div>

                    <div className="grid grid-cols-[118px_138px] items-center gap-3">
                      <TvCheckbox
                        checked={settings.statusLine.title}
                        onChange={(v) => updateSection('statusLine', { title: v })}
                        label="Title"
                      />
                      <TvSelect
                        disabled={!settings.statusLine.title}
                        value={settings.statusLine.titleMode}
                        onChange={(val) =>
                          updateSection('statusLine', {
                            titleMode: val as ChartSettings['statusLine']['titleMode'],
                          })
                        }
                        options={[
                          { value: 'name', label: 'Name' },
                          { value: 'ticker', label: 'Symbol' },
                          { value: 'description', label: 'Symbol and name' },
                        ]}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.statusLine.openMarketStatus}
                        onChange={(v) => updateSection('statusLine', { openMarketStatus: v })}
                        label="Open market status"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.statusLine.ohlcValues}
                        onChange={(v) => updateSection('statusLine', { ohlcValues: v })}
                        label="Chart values"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.statusLine.barChangeValues}
                        onChange={(v) => updateSection('statusLine', { barChangeValues: v })}
                        label="Bar change values"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.statusLine.volume}
                        onChange={(v) => updateSection('statusLine', { volume: v })}
                        label="Volume"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.statusLine.lastDayChangeValues}
                        onChange={(v) => updateSection('statusLine', { lastDayChangeValues: v })}
                        label="Last day change values"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.statusLine.buySellButtons}
                        onChange={(v) =>
                          onLiveChange({
                            ...settings,
                            statusLine: { ...settings.statusLine, buySellButtons: v },
                            trading: { ...settings.trading, buySellButtons: v },
                          })
                        }
                        label="Buy/sell buttons"
                      />
                      <p className="text-[11.5px] text-[var(--text-muted)] ml-[26px] mt-1 leading-snug">
                        Displays buy and sell buttons directly on the chart
                      </p>
                    </div>

                    <div className="pt-3.5 pb-1 space-y-3">
                      <div className={sectionHeading}>Indicators</div>

                      <div>
                        <TvCheckbox
                          checked={settings.statusLine.indTitles}
                          onChange={(v) => updateSection('statusLine', { indTitles: v })}
                          label="Titles"
                        />
                      </div>

                      <div>
                        <TvCheckbox
                          indented
                          disabled={!settings.statusLine.indTitles}
                          checked={settings.statusLine.indInputs}
                          onChange={(v) => updateSection('statusLine', { indInputs: v })}
                          label="Inputs"
                        />
                      </div>

                      <div>
                        <TvCheckbox
                          checked={settings.statusLine.indValues}
                          onChange={(v) => updateSection('statusLine', { indValues: v })}
                          label="Values"
                        />
                      </div>

                      <div className="grid grid-cols-[118px_auto] items-center gap-3">
                        <TvCheckbox
                          checked={settings.statusLine.indBackground}
                          onChange={(v) => updateSection('statusLine', { indBackground: v })}
                          label="Background"
                        />
                        <TvCheckerboardSlider
                          disabled={!settings.statusLine.indBackground}
                          value={settings.statusLine.indBackgroundOpacity}
                          onChange={(pct) =>
                            updateSection('statusLine', { indBackgroundOpacity: pct })
                          }
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* ==================== 3. SCALES AND LINES ==================== */}
                {activeTab === 'scales' && (
                  <>
                    <div className={sectionHeading}>Price Scale</div>

                    <div>
                      <TvCheckbox
                        checked={settings.scales.autoScale}
                        onChange={(v) => updateSection('scales', { autoScale: v })}
                        label="Auto (fits data to screen)"
                      />
                    </div>

                    {onResetChartView && (
                      <div>
                        <TvCheckbox
                          checked={resetViewChecked}
                          onChange={(next) => {
                            setResetViewChecked(next);
                            onResetChartView();
                          }}
                          label="Reset chart view (Alt + R)"
                        />
                      </div>
                    )}

                    <div>
                      <TvCheckbox
                        checked={settings.scales.invertScale}
                        onChange={(v) => updateSection('scales', { invertScale: v })}
                        label="Invert scale (Alt + I)"
                      />
                    </div>

                    <div className="grid grid-cols-[164px_156px] items-center gap-3">
                      <span>Currency and Unit</span>
                      <TvSelect
                        value={settings.scales.currencyAndUnitVisibility ?? 'hover'}
                        onChange={(val) =>
                          updateSection('scales', {
                            currencyAndUnitVisibility: val as 'hover' | 'always' | 'never',
                          })
                        }
                        options={[
                          { value: 'hover', label: 'Visible on mouse over' },
                          { value: 'always', label: 'Always visible' },
                          { value: 'never', label: 'Always invisible' },
                        ]}
                        className="w-full"
                      />
                    </div>

                    <div className="grid grid-cols-[164px_156px] items-center gap-3">
                      <span>Scale modes (A and L)</span>
                      <TvSelect
                        value={settings.scales.scaleModesVisibility ?? 'hover'}
                        onChange={(val) =>
                          updateSection('scales', {
                            scaleModesVisibility: val as 'hover' | 'always' | 'never',
                          })
                        }
                        options={[
                          { value: 'hover', label: 'Visible on mouse over' },
                          { value: 'always', label: 'Always visible' },
                          { value: 'never', label: 'Always invisible' },
                        ]}
                        className="w-full"
                      />
                    </div>

                    <div className="grid grid-cols-[164px_124px] items-center gap-3">
                      <TvCheckbox
                        checked={settings.scales.lockPriceToBarRatio}
                        onChange={(v) =>
                          updateSection('scales', {
                            lockPriceToBarRatio: v,
                            lockPriceToBarRatioValue:
                              v && !settings.scales.lockPriceToBarRatioValue
                                ? '0.0003382'
                                : settings.scales.lockPriceToBarRatioValue,
                          })
                        }
                        label="Lock price to bar ratio"
                      />
                      <input
                        type="text"
                        inputMode="decimal"
                        value={
                          settings.scales.lockPriceToBarRatio
                            ? settings.scales.lockPriceToBarRatioValue || '0.0003382'
                            : settings.scales.lockPriceToBarRatioValue || ''
                        }
                        onFocus={() => {
                          if (!settings.scales.lockPriceToBarRatio) {
                            updateSection('scales', {
                              lockPriceToBarRatio: true,
                              lockPriceToBarRatioValue:
                                settings.scales.lockPriceToBarRatioValue || '0.0003382',
                            });
                          }
                        }}
                        onChange={(e) => {
                          const cleaned = e.target.value.replace(/[^0-9.]/g, '');
                          updateSection('scales', {
                            lockPriceToBarRatio: true,
                            lockPriceToBarRatioValue: cleaned,
                          });
                        }}
                        onKeyDown={(e) => e.stopPropagation()}
                        className={`h-[34px] w-full px-2.5 rounded-[7px] border font-mono-num text-[13px] outline-none transition-colors ${
                          settings.scales.lockPriceToBarRatio
                            ? 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-main)] focus:border-[#131722] dark:focus:border-[#d1d4dc]'
                            : 'border-transparent bg-[#f0f3fa] dark:bg-[#2a2e39]/60 text-[var(--text-muted)] cursor-text'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-[164px_124px] items-center gap-3">
                      <span>Scales placement</span>
                      <TvSelect
                        value={settings.scales.scalesPlacement}
                        onChange={(val) =>
                          updateSection('scales', {
                            scalesPlacement: val as 'right' | 'left',
                          })
                        }
                        options={[
                          { value: 'left', label: 'Stack on the left' },
                          { value: 'right', label: 'Auto' },
                        ]}
                        className="w-full"
                      />
                    </div>

                    <div className="pt-3.5 space-y-3">
                      <div className={sectionHeading}>Price Labels &amp; Lines</div>

                      <div>
                        <TvCheckbox
                          checked={settings.scales.noOverlappingLabels}
                          onChange={(v) => updateSection('scales', { noOverlappingLabels: v })}
                          label="No overlapping labels"
                        />
                      </div>

                      <div className="flex items-center gap-1.5">
                        <TvCheckbox
                          checked={settings.scales.plusButton}
                          onChange={(v) => updateSection('scales', { plusButton: v })}
                          label="Plus button"
                        />
                        <span title="Quick-add alert or horizontal line from crosshair">
                          <HelpCircle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        </span>
                      </div>

                      <div>
                        <TvCheckbox
                          checked={settings.scales.countdownToBarClose}
                          onChange={(v) => updateSection('scales', { countdownToBarClose: v })}
                          label="Countdown to bar close"
                        />
                      </div>

                      <div className="grid grid-cols-[164px_156px_auto] items-start gap-2.5">
                        <span className="pt-2">Symbol</span>
                        <div className="space-y-2">
                          <TvMultiCheckSelect
                            summary={symbolLabelSummary}
                            items={[
                              {
                                key: 'name',
                                label: 'Name',
                                checked: Boolean(settings.scales.symbolShowName),
                                onToggle: (v) => updateSection('scales', { symbolShowName: v }),
                              },
                              {
                                key: 'value',
                                label: 'Value',
                                checked: settings.scales.symbolLabel !== 'hidden',
                                onToggle: (v) =>
                                  updateSection('scales', {
                                    symbolLabel: v ? 'value' : 'hidden',
                                  }),
                              },
                              {
                                key: 'line',
                                label: 'Line',
                                checked: settings.scales.symbolLabel === 'value_line',
                                onToggle: (v) =>
                                  updateSection('scales', {
                                    symbolLabel: v ? 'value_line' : 'value',
                                  }),
                              },
                            ]}
                            className="w-full"
                          />
                          <TvSelect
                            value={settings.scales.symbolValueMode ?? 'scale'}
                            onChange={(val) =>
                              updateSection('scales', {
                                symbolValueMode: val as 'scale' | 'price_pct',
                              })
                            }
                            options={[
                              { value: 'price_pct', label: 'Price and percentage value' },
                              { value: 'scale', label: 'Value according to scale' },
                            ]}
                            className="w-full"
                          />
                        </div>
                        <SplitLineSwatch
                          id="sc-sym-split"
                          colorA={settings.symbol.upColor}
                          colorB={settings.symbol.downColor}
                          disabled={settings.scales.symbolLabel === 'hidden'}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChangeColor={(c) => updateSection('symbol', { upColor: c })}
                          title="Symbol Price Line"
                        />
                      </div>

                      <div className="grid grid-cols-[164px_156px] items-center gap-2.5">
                        <span>Indicators and financials</span>
                        <TvMultiCheckSelect
                          summary={
                            settings.scales.indicatorsLabel === 'value'
                              ? settings.scales.indicatorsShowName
                                ? 'Name, Value'
                                : 'Value'
                              : 'Hidden'
                          }
                          items={[
                            {
                              key: 'ind-name',
                              label: 'Name',
                              checked: Boolean(settings.scales.indicatorsShowName),
                              onToggle: (v) => updateSection('scales', { indicatorsShowName: v }),
                            },
                            {
                              key: 'ind-val',
                              label: 'Value',
                              checked: settings.scales.indicatorsLabel === 'value',
                              onToggle: (v) =>
                                updateSection('scales', {
                                  indicatorsLabel: v ? 'value' : 'hidden',
                                }),
                            },
                          ]}
                          className="w-full"
                        />
                      </div>

                      <div className="grid grid-cols-[164px_156px_auto] items-center gap-2.5">
                        <span>High and low</span>
                        <TvMultiCheckSelect
                          summary={highLowSummary}
                          items={[
                            {
                              key: 'hl-val',
                              label: 'Value',
                              checked: settings.scales.highLowLines !== 'hidden',
                              onToggle: (v) =>
                                updateSection('scales', {
                                  highLowLines: v ? 'value' : 'hidden',
                                }),
                            },
                            {
                              key: 'hl-line',
                              label: 'Line',
                              checked: settings.scales.highLowLines === 'value_line',
                              onToggle: (v) =>
                                updateSection('scales', {
                                  highLowLines: v ? 'value_line' : 'value',
                                }),
                            },
                          ]}
                          className="w-full"
                        />
                        <SplitLineSwatch
                          id="sc-hl"
                          colorA={settings.scales.highLowColor}
                          colorB="#f23645"
                          disabled={settings.scales.highLowLines === 'hidden'}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChangeColor={(c) => updateSection('scales', { highLowColor: c })}
                          title="High/Low Line Color"
                        />
                      </div>

                      <div className="grid grid-cols-[164px_156px_auto] items-center gap-2.5">
                        <span>Bid and ask</span>
                        <TvMultiCheckSelect
                          summary={
                            settings.scales.bidAskLines === 'value_line' ? 'Value, line' : 'Hidden'
                          }
                          items={[
                            {
                              key: 'ba-val',
                              label: 'Value',
                              checked: settings.scales.bidAskLines === 'value_line',
                              onToggle: (v) =>
                                updateSection('scales', {
                                  bidAskLines: v ? 'value_line' : 'hidden',
                                }),
                            },
                            {
                              key: 'ba-line',
                              label: 'Line',
                              checked: settings.scales.bidAskLines === 'value_line',
                              onToggle: (v) =>
                                updateSection('scales', {
                                  bidAskLines: v ? 'value_line' : 'hidden',
                                }),
                            },
                          ]}
                          className="w-full"
                        />
                        <div className="flex items-center gap-1.5">
                          <SwatchPicker
                            id="sc-bid"
                            color={settings.scales.bidColor}
                            disabled={settings.scales.bidAskLines === 'hidden'}
                            openPickerId={openPickerId}
                            setOpenPickerId={setOpenPickerId}
                            onChange={(c) => updateSection('scales', { bidColor: c })}
                            title="Bid Color"
                          />
                          <SwatchPicker
                            id="sc-ask"
                            color={settings.scales.askColor}
                            disabled={settings.scales.bidAskLines === 'hidden'}
                            openPickerId={openPickerId}
                            setOpenPickerId={setOpenPickerId}
                            onChange={(c) => updateSection('scales', { askColor: c })}
                            title="Ask Color"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="pt-3.5 pb-1 space-y-3">
                      <div className={sectionHeading}>Time Scale</div>

                      <div>
                        <TvCheckbox
                          checked={settings.scales.dayOfWeekOnLabels}
                          onChange={(v) => updateSection('scales', { dayOfWeekOnLabels: v })}
                          label="Day of week on labels"
                        />
                      </div>

                      <div className="grid grid-cols-[164px_156px] items-center gap-3">
                        <span>Date format</span>
                        <TvSelect
                          value={settings.scales.dateFormat}
                          onChange={(val) =>
                            updateSection('scales', {
                              dateFormat: val as ChartSettings['scales']['dateFormat'],
                            })
                          }
                          options={[
                            { value: 'short', label: "Mon 29 Sep '97" },
                            { value: 'iso', label: 'YYYY-MM-DD' },
                            { value: 'dmy', label: 'DD/MM/YYYY' },
                            { value: 'mdy', label: 'MM/DD/YYYY' },
                          ]}
                          className="w-full"
                        />
                      </div>

                      <div className="grid grid-cols-[164px_156px] items-center gap-3">
                        <span>Time hours format</span>
                        <TvSelect
                          value={settings.scales.timeHoursFormat}
                          onChange={(val) =>
                            updateSection('scales', {
                              timeHoursFormat: val as '24' | '12',
                            })
                          }
                          options={[
                            { value: '24', label: '24-hours' },
                            { value: '12', label: '12-hours' },
                          ]}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <TvCheckbox
                          checked={Boolean(settings.scales.saveLeftEdgeOnIntervalChange)}
                          onChange={(v) =>
                            updateSection('scales', { saveLeftEdgeOnIntervalChange: v })
                          }
                          label="Save chart left edge position when changing interval"
                        />
                      </div>

                      <div className="flex items-center gap-1.5">
                        <TvCheckbox
                          checked={Boolean(settings.scales.allowExtendedZoomOut)}
                          onChange={(v) => updateSection('scales', { allowExtendedZoomOut: v })}
                          label="Allow extended zoom out"
                        />
                        <span title="Allows zooming out further to fit more historical bars">
                          <HelpCircle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {/* ==================== 4. CANVAS ==================== */}
                {activeTab === 'canvas' && (
                  <>
                    <div className={sectionHeading}>Chart Basic Styles</div>

                    <div className="grid grid-cols-[164px_142px_auto] items-center gap-2.5">
                      <span>Background</span>
                      <TvSelect
                        value={settings.canvas.backgroundType}
                        onChange={(val) =>
                          updateSection('canvas', {
                            backgroundType: val as 'solid' | 'gradient',
                          })
                        }
                        options={[
                          { value: 'solid', label: 'Solid' },
                          { value: 'gradient', label: 'Gradient' },
                        ]}
                        className="w-full"
                      />
                      <div className="flex items-center gap-1.5">
                        <SwatchPicker
                          id="cv-bg1"
                          color={settings.canvas.backgroundColor}
                          fallbackColor={themeBgDefault}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('canvas', { backgroundColor: c })}
                          title="Background Color"
                        />
                        {settings.canvas.backgroundType === 'gradient' && (
                          <SwatchPicker
                            id="cv-bg2"
                            color={settings.canvas.backgroundColor2}
                            fallbackColor={themeGridDefault}
                            openPickerId={openPickerId}
                            setOpenPickerId={setOpenPickerId}
                            onChange={(c) => updateSection('canvas', { backgroundColor2: c })}
                            title="Gradient Bottom Color"
                          />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-[164px_auto] items-center gap-2.5">
                      <TvCheckbox
                        checked={settings.canvas.vertGridEnabled}
                        onChange={(v) => updateSection('canvas', { vertGridEnabled: v })}
                        label="Vertical grid lines"
                      />
                      <LineStyleSwatchPicker
                        id="cv-vgrid"
                        color={settings.canvas.vertGridColor}
                        fallbackColor={themeGridDefault}
                        lineStyle={settings.canvas.vertGridStyle ?? 'solid'}
                        disabled={!settings.canvas.vertGridEnabled}
                        openPickerId={openPickerId}
                        setOpenPickerId={setOpenPickerId}
                        onChangeColor={(c) => updateSection('canvas', { vertGridColor: c })}
                        onChangeLineStyle={(s) => updateSection('canvas', { vertGridStyle: s })}
                        title="Vertical Grid Lines"
                      />
                    </div>

                    <div className="grid grid-cols-[164px_auto] items-center gap-2.5">
                      <TvCheckbox
                        checked={settings.canvas.horzGridEnabled}
                        onChange={(v) => updateSection('canvas', { horzGridEnabled: v })}
                        label="Horizontal grid lines"
                      />
                      <LineStyleSwatchPicker
                        id="cv-hgrid"
                        color={settings.canvas.horzGridColor}
                        fallbackColor={themeGridDefault}
                        lineStyle={settings.canvas.horzGridStyle ?? 'solid'}
                        disabled={!settings.canvas.horzGridEnabled}
                        openPickerId={openPickerId}
                        setOpenPickerId={setOpenPickerId}
                        onChangeColor={(c) => updateSection('canvas', { horzGridColor: c })}
                        onChangeLineStyle={(s) => updateSection('canvas', { horzGridStyle: s })}
                        title="Horizontal Grid Lines"
                      />
                    </div>

                    <div className="grid grid-cols-[164px_auto] items-center gap-2.5">
                      <span>Crosshair</span>
                      <LineStyleSwatchPicker
                        id="cv-crosshair"
                        color={settings.canvas.crosshairColor}
                        fallbackColor="#9598a1"
                        lineStyle={settings.canvas.crosshairStyle}
                        openPickerId={openPickerId}
                        setOpenPickerId={setOpenPickerId}
                        onChangeColor={(c) => updateSection('canvas', { crosshairColor: c })}
                        onChangeLineStyle={(s) => updateSection('canvas', { crosshairStyle: s })}
                        title="Crosshair Line"
                      />
                    </div>

                    <div className="grid grid-cols-[164px_142px_auto] items-center gap-2.5">
                      <span>Watermark</span>
                      <TvMultiCheckSelect
                        summary={watermarkSummary}
                        items={[
                          {
                            key: 'wm-sym',
                            label: 'Ticker & Interval',
                            checked: settings.canvas.watermarkMode === 'symbol',
                            onToggle: (v) =>
                              updateSection('canvas', { watermarkMode: v ? 'symbol' : 'off' }),
                          },
                          {
                            key: 'wm-rep',
                            label: 'Replay mode',
                            checked: settings.canvas.watermarkMode === 'replay',
                            onToggle: (v) =>
                              updateSection('canvas', { watermarkMode: v ? 'replay' : 'off' }),
                          },
                        ]}
                        className="w-full"
                      />
                      <SwatchPicker
                        id="cv-wm"
                        color={settings.canvas.watermarkColor}
                        disabled={settings.canvas.watermarkMode === 'off'}
                        openPickerId={openPickerId}
                        setOpenPickerId={setOpenPickerId}
                        onChange={(c) => updateSection('canvas', { watermarkColor: c })}
                        title="Watermark Color"
                      />
                    </div>

                    <div className="pt-3.5 space-y-3">
                      <div className={sectionHeading}>Scales</div>

                      <div className="grid grid-cols-[164px_auto_96px] items-center gap-2.5">
                        <span>Text</span>
                        <SwatchPicker
                          id="cv-stext"
                          color={settings.canvas.scaleTextColor}
                          fallbackColor={themeTextDefault}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('canvas', { scaleTextColor: c })}
                          title="Scale Text Color"
                        />
                        <TvSelect
                          mono
                          value={settings.canvas.scaleFontSize}
                          onChange={(val) =>
                            updateSection('canvas', { scaleFontSize: Number(val) })
                          }
                          options={[
                            { value: 10, label: '10' },
                            { value: 11, label: '11' },
                            { value: 12, label: '12' },
                            { value: 14, label: '14' },
                            { value: 16, label: '16' },
                          ]}
                          className="w-full"
                        />
                      </div>

                      <div className="grid grid-cols-[164px_auto] items-center gap-2.5">
                        <span>Lines</span>
                        <SwatchPicker
                          id="cv-sline"
                          color={settings.canvas.scaleLineColor}
                          fallbackColor={themeLineDefault}
                          openPickerId={openPickerId}
                          setOpenPickerId={setOpenPickerId}
                          onChange={(c) => updateSection('canvas', { scaleLineColor: c })}
                          title="Scale Divider Color"
                        />
                      </div>
                    </div>

                    <div className="pt-3.5 space-y-3">
                      <div className={sectionHeading}>Buttons</div>

                      <div className="grid grid-cols-[164px_156px] items-center gap-2.5">
                        <span>Navigation</span>
                        <TvSelect
                          value={settings.canvas.navigationButtons ?? 'hover'}
                          onChange={(val) =>
                            updateSection('canvas', {
                              navigationButtons: val as 'hover' | 'always' | 'never',
                            })
                          }
                          options={[
                            { value: 'hover', label: 'Visible on mouse over' },
                            { value: 'always', label: 'Always visible' },
                            { value: 'never', label: 'Always invisible' },
                          ]}
                          className="w-full"
                        />
                      </div>

                      <div className="grid grid-cols-[164px_156px] items-center gap-2.5">
                        <span>Pane</span>
                        <TvSelect
                          value={settings.canvas.paneButtons ?? 'hover'}
                          onChange={(val) =>
                            updateSection('canvas', {
                              paneButtons: val as 'hover' | 'always' | 'never',
                            })
                          }
                          options={[
                            { value: 'hover', label: 'Visible on mouse over' },
                            { value: 'always', label: 'Always visible' },
                            { value: 'never', label: 'Always invisible' },
                          ]}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div className="pt-3.5 pb-1 space-y-3">
                      <div className={sectionHeading}>Margins</div>

                      <div className="grid grid-cols-[164px_auto] items-center gap-2.5">
                        <span>Top</span>
                        <div className="flex items-center gap-2">
                          <TvNumberInput
                            min={0}
                            max={40}
                            value={settings.canvas.marginTop}
                            onChange={(v) => updateSection('canvas', { marginTop: v })}
                            className={numClass}
                          />
                          <span className="text-[var(--text-muted)]">%</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-[164px_auto] items-center gap-2.5">
                        <span>Bottom</span>
                        <div className="flex items-center gap-2">
                          <TvNumberInput
                            min={0}
                            max={45}
                            value={settings.canvas.marginBottom}
                            onChange={(v) => updateSection('canvas', { marginBottom: v })}
                            className={numClass}
                          />
                          <span className="text-[var(--text-muted)]">%</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-[164px_auto] items-center gap-2.5">
                        <span>Right</span>
                        <div className="flex items-center gap-2">
                          <TvNumberInput
                            min={0}
                            max={80}
                            value={settings.canvas.marginRightBars}
                            onChange={(v) => updateSection('canvas', { marginRightBars: v })}
                            className={numClass}
                          />
                          <span className="text-[var(--text-muted)]">bars</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* ==================== 5. TRADING ==================== */}
                {activeTab === 'trading' && (
                  <>
                    <div className={sectionHeading}>General</div>

                    <div>
                      <TvCheckbox
                        checked={settings.trading.buySellButtons}
                        onChange={(v) =>
                          onLiveChange({
                            ...settings,
                            trading: { ...settings.trading, buySellButtons: v },
                            statusLine: { ...settings.statusLine, buySellButtons: v },
                          })
                        }
                        label="Buy/sell buttons"
                      />
                      <p className="text-[11.5px] text-[var(--text-muted)] ml-[26px] mt-1 leading-snug">
                        Displays buy and sell buttons directly on the chart
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <TvCheckbox
                          checked={settings.trading.oneClickTrading}
                          onChange={(v) => updateSection('trading', { oneClickTrading: v })}
                          label="One-click trading"
                        />
                        <HelpCircle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      </div>
                      <p className="text-[11.5px] text-[var(--text-muted)] ml-[26px] mt-1 leading-snug">
                        Instantly place, edit, cancel orders, or close positions without confirmation
                      </p>
                    </div>

                    <div className="grid grid-cols-[155px_1fr] items-start gap-3">
                      <div className="pt-0.5">
                        <TvCheckbox
                          checked={settings.trading.executionSound}
                          onChange={(v) => updateSection('trading', { executionSound: v })}
                          label="Execution sound"
                        />
                      </div>
                      <div className="space-y-2.5 max-w-[160px]">
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => playAlertChime(settings.trading.executionSoundVolume / 100)}
                            className="p-1 rounded hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
                            title="Preview execution sound"
                          >
                            {settings.trading.executionSound && settings.trading.executionSoundVolume > 0 ? (
                              <Volume2 className="w-4 h-4" />
                            ) : (
                              <VolumeX className="w-4 h-4" />
                            )}
                          </button>
                          <TvSolidSlider
                            disabled={!settings.trading.executionSound}
                            value={settings.trading.executionSoundVolume}
                            onChange={(pct) =>
                              updateSection('trading', { executionSoundVolume: pct })
                            }
                          />
                        </div>
                        <TvSelect
                          disabled={!settings.trading.executionSound}
                          value={settings.trading.executionSoundName ?? 'alarm'}
                          onChange={(val) => {
                            updateSection('trading', {
                              executionSoundName: val as 'alarm' | 'chime' | 'ping',
                            });
                            if (settings.trading.executionSound) {
                              playAlertChime(settings.trading.executionSoundVolume / 100);
                            }
                          }}
                          options={[
                            { value: 'alarm', label: 'Alarm Clock' },
                            { value: 'chime', label: 'Soft Chime' },
                            { value: 'ping', label: 'Order Ping' },
                          ]}
                          className="w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.trading.onlyRejectionNotifications}
                        onChange={(v) => updateSection('trading', { onlyRejectionNotifications: v })}
                        label="Show only rejection notifications"
                      />
                    </div>

                    <div className="pt-3.5 pb-1 space-y-3">
                      <div className={sectionHeading}>Appearance</div>

                      <div className="flex items-center gap-1.5">
                        <TvCheckbox
                          checked={settings.trading.positionsAndOrders}
                          onChange={(v) => updateSection('trading', { positionsAndOrders: v })}
                          label="Positions and orders"
                        />
                        <HelpCircle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      </div>

                      <div className="ml-6 space-y-3">
                        <div>
                          <TvCheckbox
                            disabled={!settings.trading.positionsAndOrders}
                            checked={settings.trading.reversePositionButton}
                            onChange={(v) => updateSection('trading', { reversePositionButton: v })}
                            label="Reverse position button"
                          />
                          <p className="text-[11.5px] text-[var(--text-muted)] ml-[26px] mt-1 leading-snug">
                            Adds the reverse button next to the open position on the chart
                          </p>
                        </div>

                        <div>
                          <div className="grid grid-cols-[148px_156px] items-center gap-2.5">
                            <span>Trading controls</span>
                            <TvSelect
                              disabled={!settings.trading.positionsAndOrders}
                              value={settings.trading.tradingControlsVisibility ?? 'hover'}
                              onChange={(val) =>
                                updateSection('trading', {
                                  tradingControlsVisibility: val as 'hover' | 'always',
                                })
                              }
                              options={[
                                { value: 'hover', label: 'Visible on mouse over' },
                                { value: 'always', label: 'Always visible' },
                              ]}
                              className="w-full"
                            />
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] mt-1 leading-snug">
                            Sets visibility of elements for trade actions
                          </p>
                        </div>
                      </div>

                      <div>
                        <TvCheckbox
                          checked={settings.trading.projectOrderForMarketOrders ?? true}
                          onChange={(v) => updateSection('trading', { projectOrderForMarketOrders: v })}
                          label="Project order for market orders"
                        />
                        <p className="text-[11.5px] text-[var(--text-muted)] ml-[26px] mt-1 leading-snug">
                          Shows a project order on the chart before sending a market order
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex items-center gap-1.5">
                          <TvCheckbox
                            checked={settings.trading.pnlValueEnabled}
                            onChange={(v) => updateSection('trading', { pnlValueEnabled: v })}
                            label="Profit and loss value"
                          />
                          <HelpCircle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                        </div>

                        <div className="ml-6 space-y-2">
                          <div className="grid grid-cols-[148px_118px] items-center gap-2.5">
                            <TvCheckbox
                              disabled={!settings.trading.pnlValueEnabled}
                              checked={settings.trading.pnlValueEnabled}
                              onChange={(v) => updateSection('trading', { pnlValueEnabled: v })}
                              label="Positions"
                            />
                            <TvSelect
                              disabled={!settings.trading.pnlValueEnabled}
                              value={settings.trading.pnlPositionMode}
                              onChange={(val) =>
                                updateSection('trading', {
                                  pnlPositionMode: val as 'money' | 'ticks' | 'percent',
                                })
                              }
                              options={[
                                { value: 'money', label: 'Money' },
                                { value: 'ticks', label: 'Ticks' },
                                { value: 'percent', label: '%' },
                              ]}
                              className="w-full"
                            />
                          </div>

                          <div className="grid grid-cols-[148px_118px] items-center gap-2.5">
                            <TvCheckbox
                              disabled={!settings.trading.pnlValueEnabled}
                              checked={settings.trading.pnlValueEnabled}
                              onChange={(v) => updateSection('trading', { pnlValueEnabled: v })}
                              label="Brackets"
                            />
                            <TvSelect
                              disabled={!settings.trading.pnlValueEnabled}
                              value={settings.trading.pnlBracketMode}
                              onChange={(val) =>
                                updateSection('trading', {
                                  pnlBracketMode: val as 'money' | 'ticks' | 'percent',
                                })
                              }
                              options={[
                                { value: 'money', label: 'Money' },
                                { value: 'ticks', label: 'Ticks' },
                                { value: 'percent', label: '%' },
                              ]}
                              className="w-full"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <TvCheckbox
                          checked={settings.trading.executionMarks}
                          onChange={(v) => updateSection('trading', { executionMarks: v })}
                          label="Execution marks"
                        />
                        <HelpCircle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      </div>

                      <div>
                        <TvCheckbox
                          indented
                          disabled={!settings.trading.executionMarks}
                          checked={settings.trading.executionLabels}
                          onChange={(v) => updateSection('trading', { executionLabels: v })}
                          label="Execution labels"
                        />
                      </div>

                      <div>
                        <TvCheckbox
                          checked={settings.trading.extendedPriceLines}
                          onChange={(v) => updateSection('trading', { extendedPriceLines: v })}
                          label="Extended price lines across the entire chart width"
                        />
                      </div>

                      <div className="grid grid-cols-[175px_118px] items-center gap-2.5">
                        <span>Order and position alignment</span>
                        <TvSelect
                          value={settings.trading.orderAndPositionAlignment ?? 'right'}
                          onChange={(val) =>
                            updateSection('trading', {
                              orderAndPositionAlignment: val as 'right' | 'left',
                            })
                          }
                          options={[
                            { value: 'right', label: 'Right' },
                            { value: 'left', label: 'Left' },
                          ]}
                          className="w-full"
                        />
                      </div>

                      <div>
                        <TvCheckbox
                          checked={Boolean(settings.trading.showOrdersInSnapshots)}
                          onChange={(v) => updateSection('trading', { showOrdersInSnapshots: v })}
                          label="Orders, executions, and positions in chart snapshots"
                        />
                        <p className="text-[11.5px] text-[var(--text-muted)] ml-[26px] mt-1 leading-snug">
                          Shows your trades on the chart in snapshots
                        </p>
                      </div>
                    </div>
                  </>
                )}

                {/* ==================== 6. ALERTS ==================== */}
                {activeTab === 'alerts' && (
                  <>
                    <div className={sectionHeading}>Chart Line Visibility</div>

                    <div className="grid grid-cols-[112px_auto] items-center gap-3">
                      <TvCheckbox
                        checked={settings.alerts.alertLines}
                        onChange={(v) => updateSection('alerts', { alertLines: v })}
                        label="Alert lines"
                      />
                      <SwatchPicker
                        id="al-color"
                        color={settings.alerts.alertLineColor || '#22ab94'}
                        splitColorB="#f7525f"
                        hideOpacity
                        disabled={!settings.alerts.alertLines}
                        openPickerId={openPickerId}
                        setOpenPickerId={setOpenPickerId}
                        onChange={(c) => updateSection('alerts', { alertLineColor: c })}
                        title="Alert Line Color"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        disabled={!settings.alerts.alertLines}
                        checked={settings.alerts.onlyActiveAlerts}
                        onChange={(v) => updateSection('alerts', { onlyActiveAlerts: v })}
                        label="Only active alerts"
                      />
                    </div>

                    <div className="pt-3.5 pb-1 space-y-3">
                      <div className={sectionHeading}>Notifications</div>

                      <div className="grid grid-cols-[112px_1fr] items-center gap-3">
                        <TvCheckbox
                          checked={settings.alerts.alertVolumeEnabled}
                          onChange={(v) => updateSection('alerts', { alertVolumeEnabled: v })}
                          label="Alert volume"
                        />
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => playAlertChime(settings.alerts.alertVolume / 100)}
                            className="p-1 rounded hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
                            title="Test Alert Sound"
                          >
                            {settings.alerts.alertVolumeEnabled && settings.alerts.alertVolume > 0 ? (
                              <Volume2 className="w-4 h-4" />
                            ) : (
                              <VolumeX className="w-4 h-4" />
                            )}
                          </button>
                          <TvSolidSlider
                            disabled={!settings.alerts.alertVolumeEnabled}
                            value={settings.alerts.alertVolume}
                            onChange={(pct) => updateSection('alerts', { alertVolume: pct })}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <TvCheckbox
                          checked={settings.alerts.autoHideToasts}
                          onChange={(v) => updateSection('alerts', { autoHideToasts: v })}
                          label="Automatically hide toasts"
                        />
                        <HelpCircle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      </div>
                    </div>
                  </>
                )}

                {/* ==================== 7. EVENTS ==================== */}
                {activeTab === 'events' && (
                  <>
                    <div className={sectionHeading}>Events</div>

                    <div className="grid grid-cols-[148px_172px_auto] items-center gap-2.5">
                      <TvCheckbox
                        checked={settings.events.ideas}
                        onChange={(v) => updateSection('events', { ideas: v })}
                        label="Ideas"
                      />
                      <TvSelect
                        disabled={!settings.events.ideas}
                        value={settings.events.ideasFilter}
                        onChange={(val) =>
                          updateSection('events', {
                            ideasFilter: val as 'all' | 'followed' | 'mine',
                          })
                        }
                        options={[
                          { value: 'all', label: 'All ideas' },
                          { value: 'followed', label: 'Ideas of followed users' },
                          { value: 'mine', label: 'My ideas only' },
                        ]}
                        className="w-full"
                      />
                      <span title="Show published trading ideas on chart timeline">
                        <HelpCircle className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      </span>
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.events.economicEvents}
                        onChange={(v) => updateSection('events', { economicEvents: v })}
                        label="Economic events"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        indented
                        disabled={!settings.events.economicEvents}
                        checked={settings.events.onlyFutureEvents}
                        onChange={(v) => updateSection('events', { onlyFutureEvents: v })}
                        label="Only future events"
                      />
                    </div>

                    <div className="grid grid-cols-[148px_auto] items-center gap-2.5 ml-6">
                      <TvCheckbox
                        checked={settings.events.sessionBreaks}
                        onChange={(v) => updateSection('events', { sessionBreaks: v })}
                        label="Events breaks"
                      />
                      <LineStyleSwatchPicker
                        id="ev-breaks"
                        color={settings.events.sessionBreaksColor}
                        fallbackColor="#787b86"
                        lineStyle={settings.events.sessionBreaksStyle ?? 'dashed'}
                        disabled={!settings.events.sessionBreaks}
                        openPickerId={openPickerId}
                        setOpenPickerId={setOpenPickerId}
                        onChangeColor={(c) => updateSection('events', { sessionBreaksColor: c })}
                        onChangeLineStyle={(s) => updateSection('events', { sessionBreaksStyle: s })}
                        title="Events Breaks Line"
                      />
                    </div>

                    <div>
                      <TvCheckbox
                        checked={settings.events.latestNews}
                        onChange={(v) => updateSection('events', { latestNews: v })}
                        label="Latest news"
                      />
                    </div>

                    <div className="pb-1">
                      <TvCheckbox
                        checked={settings.events.newsNotification}
                        onChange={(v) => updateSection('events', { newsNotification: v })}
                        label="News notification"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Footer: Template ⌄ | Cancel | Ok */}
          <div className="px-6 py-3.5 border-t border-[var(--border)]/70 flex items-center justify-between bg-[var(--bg-surface)] shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setTemplateMenuOpen((v) => !v)}
                className="h-[34px] px-3 rounded-[7px] border border-[var(--border-control)] bg-[var(--bg-surface)] text-[13px] font-medium text-[var(--text-main)] hover:bg-[var(--bg-hover)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>Template</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[var(--text-muted)] transition-transform duration-150 ${
                    templateMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {templateMenuOpen && (
                <div className="tv-animate-menu absolute left-0 bottom-10 w-56 bg-[var(--bg-surface)] border border-black/[0.08] dark:border-white/[0.12] rounded-[8px] shadow-[0_8px_28px_rgba(0,0,0,0.18)] py-1.5 z-50 text-xs">
                  {showSaveTpl ? (
                    <form onSubmit={handleSaveTemplateSubmit} className="px-2 py-1 flex items-center gap-1">
                      <input
                        autoFocus
                        type="text"
                        value={tplName}
                        onChange={(e) => setTplName(e.target.value)}
                        placeholder="Template name..."
                        className="flex-1 h-7 px-2 rounded border border-[#2962ff] bg-[var(--bg-app)] text-[var(--text-main)] outline-none"
                      />
                      <button
                        type="submit"
                        className="h-7 px-2 rounded bg-[#2962ff] text-white font-semibold cursor-pointer"
                      >
                        Save
                      </button>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowSaveTpl(true)}
                      className="w-full px-3 py-1.5 text-left hover:bg-[var(--bg-hover)] text-[var(--text-main)] font-medium cursor-pointer"
                    >
                      Save As...
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onLiveChange(JSON.parse(JSON.stringify(DEFAULT_CHART_SETTINGS)));
                      setTemplateMenuOpen(false);
                    }}
                    className="w-full px-3 py-1.5 text-left hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                  >
                    Apply Defaults
                  </button>

                  {templates.length > 0 && (
                    <div className="border-t border-[var(--border)] mt-1 pt-1 max-h-40 overflow-y-auto">
                      {templates.map((tpl) => (
                        <div
                          key={tpl.id}
                          className="px-3 py-1.5 flex items-center justify-between hover:bg-[var(--bg-hover)]"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              onLiveChange(JSON.parse(JSON.stringify(tpl.settings)));
                              setTemplateMenuOpen(false);
                            }}
                            className="flex-1 text-left text-[var(--text-main)] truncate cursor-pointer"
                          >
                            {tpl.name}
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteTemplate(tpl.id)}
                            className="p-0.5 text-[var(--text-muted)] hover:text-[var(--down)] cursor-pointer"
                            title="Delete template"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCancel}
                className="h-[34px] px-4 rounded-[7px] border border-[#131722] dark:border-[var(--border-control)] bg-[var(--bg-surface)] text-[13px] font-medium text-[var(--text-main)] hover:bg-[var(--bg-hover)] cursor-pointer transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-[34px] px-4 rounded-[7px] bg-[#131722] dark:bg-[var(--accent)] text-white text-[13px] font-semibold hover:opacity-90 cursor-pointer transition-opacity"
              >
                Ok
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
