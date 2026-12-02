import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import {
  LineChart,
  AreaChart,
  Moon,
  Sun,
  BarChart2,
  Check,
  Download,
  Copy,
  Link2,
  ExternalLink,
} from 'lucide-react';
import { ChartType, RightPanelTab, Timeframe, WatchlistItem } from '../types/trading';
import { fmtPrice } from '../utils/binance';
import { useTicker } from '../utils/tickerStore';
import { RollingNumber } from './CoinLogo';
import {
  AlertClockSparkleIcon,
  CameraTvIcon,
  CompareCirclePlusIcon,
  CornerFullscreenIcon,
  HexSettingsIcon,
  HollowCandlesIcon,
  IndicatorsChartIcon,
  PublishIdeaIcon,
  QuickSearchBoltIcon,
  RailAlertsIcon,
  RailObjectTreeIcon,
  RedoTvIcon,
  ReplayChevronsIcon,
  TvChevronDownIcon,
  UndoTvIcon,
  WatchlistBookmarkIcon,
} from './TradingViewIcons';

export type SnapshotAction = 'download' | 'copy' | 'copy_link' | 'open_tab' | 'post_x';

interface TopBarProps {
  currentSymbol: string;
  symbolMeta: WatchlistItem;
  interval: Timeframe;
  onIntervalChange: (tf: Timeframe) => void;
  onPrefetchInterval?: (tf: Timeframe) => void;
  chartType: ChartType;
  onChartTypeChange: (ct: ChartType) => void;
  activeIndicatorCount: number;
  onOpenIndicators: () => void;
  onOpenSearch: () => void;
  onOpenAlertModal: () => void;
  isReplayMode: boolean;
  onToggleReplay: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  barCount: number;
  onSnapshot: (action: SnapshotAction) => void;
  onOpenSettings: () => void;
  onToggleRightPanel?: () => void;
  rightVisible?: boolean;
  rightTab?: RightPanelTab;
  activeAlertsCount?: number;
  onToggleRightTab?: (tab: RightPanelTab) => void;
  onSaveWorkspace?: () => void;
  isTradeOpen: boolean;
  openPositionsCount: number;
  onToggleTrade: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const QUICK_TFS: { value: Timeframe; label: string }[] = [
  { value: '15m', label: '15m' },
  { value: '1h', label: '1h' },
  { value: '4h', label: '4h' },
  { value: '1d', label: 'D' },
  { value: '1w', label: 'W' },
];

const ALL_TFS: { value: Timeframe; label: string; desc: string }[] = [
  { value: '1m', label: '1m', desc: '1 Minute' },
  { value: '5m', label: '5m', desc: '5 Minutes' },
  { value: '15m', label: '15m', desc: '15 Minutes' },
  { value: '30m', label: '30m', desc: '30 Minutes' },
  { value: '1h', label: '1h', desc: '1 Hour' },
  { value: '4h', label: '4h', desc: '4 Hours' },
  { value: '1d', label: '1D', desc: '1 Day' },
  { value: '1w', label: '1W', desc: '1 Week' },
];

const CHART_TYPES: { value: ChartType; label: string; icon: React.ReactNode }[] = [
  { value: 'candles', label: 'Candles', icon: <HollowCandlesIcon className="w-[22px] h-[22px]" /> },
  { value: 'hollow', label: 'Hollow Candles', icon: <BarChart2 className="w-[17px] h-[17px]" strokeWidth={1.5} /> },
  { value: 'heikin', label: 'Heikin Ashi', icon: <HollowCandlesIcon className="w-[22px] h-[22px]" /> },
  { value: 'area', label: 'Area', icon: <AreaChart className="w-[17px] h-[17px]" strokeWidth={1.5} /> },
  { value: 'line', label: 'Line', icon: <LineChart className="w-[17px] h-[17px]" strokeWidth={1.5} /> },
];

export const TopBar: React.FC<TopBarProps> = React.memo(({
  currentSymbol,
  symbolMeta,
  interval,
  onIntervalChange,
  onPrefetchInterval,
  chartType,
  onChartTypeChange,
  activeIndicatorCount,
  onOpenIndicators,
  onOpenSearch,
  onOpenAlertModal,
  isReplayMode,
  onToggleReplay,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onSnapshot,
  onOpenSettings,
  rightVisible = true,
  rightTab = 'watchlist',
  activeAlertsCount = 0,
  onToggleRightTab,
  onSaveWorkspace,
  isTradeOpen,
  openPositionsCount,
  onToggleTrade,
  isDarkMode,
  onToggleTheme,
}) => {
  const [tfMenuOpen, setTfMenuOpen] = useState(false);
  const [ctMenuOpen, setCtMenuOpen] = useState(false);
  const [saveMenuOpen, setSaveMenuOpen] = useState(false);
  const [snapMenuOpen, setSnapMenuOpen] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const liveTicker = useTicker(currentSymbol);
  const isTickerUp = (liveTicker?.chg ?? 0) >= 0;

  const tfRef = useRef<HTMLDivElement>(null);
  const ctRef = useRef<HTMLDivElement>(null);
  const saveRef = useRef<HTMLDivElement>(null);
  const snapRef = useRef<HTMLDivElement>(null);
  const tfStripRef = useRef<HTMLDivElement>(null);
  const tfBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const [tfIndicator, setTfIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  useLayoutEffect(() => {
    const strip = tfStripRef.current;
    const activeEl = tfBtnRefs.current[interval];
    if (strip && activeEl) {
      setTfIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        ready: true,
      });
    } else {
      setTfIndicator((prev) => ({ ...prev, ready: false }));
    }
  }, [interval]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (tfRef.current && !tfRef.current.contains(e.target as Node)) setTfMenuOpen(false);
      if (ctRef.current && !ctRef.current.contains(e.target as Node)) setCtMenuOpen(false);
      if (saveRef.current && !saveRef.current.contains(e.target as Node)) setSaveMenuOpen(false);
      if (snapRef.current && !snapRef.current.contains(e.target as Node)) setSnapMenuOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setTfMenuOpen(false);
        setCtMenuOpen(false);
        setSaveMenuOpen(false);
        setSnapMenuOpen(false);
      }
    };
    const handleFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFs);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFs);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const triggerSave = () => {
    onSaveWorkspace?.();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  const currentCt = CHART_TYPES.find((c) => c.value === chartType) || CHART_TYPES[0];
  const isCustomQuickTf = !QUICK_TFS.some((q) => q.value === interval);

  return (
    <header className="h-[46px] bg-[var(--bg-surface)] border-b border-[var(--border)] flex items-center pr-2.5 gap-0.5 shrink-0 select-none z-30 text-[13px]">
      {/* Exact 52px Top-Left Brand Cell aligned directly above the 52px LeftToolbar */}
      <div className="w-[52px] h-full flex items-center justify-center shrink-0">
        <button
          type="button"
          onClick={onOpenSettings}
          title="Trade Plus Workspace & Chart Settings"
          className="tv-press relative w-[32px] h-[32px] rounded-[8px] bg-[#131722] dark:bg-[var(--bg-elevated)] border border-transparent dark:border-white/[0.1] hover:bg-[var(--accent)] dark:hover:border-[var(--accent)]/60 text-white text-[11px] font-bold tracking-tight inline-flex items-center justify-center cursor-pointer shadow-xs"
        >
          <span>TP</span>
          {openPositionsCount > 0 && (
            <span className="absolute -top-1 -right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[var(--down)] border-2 border-[var(--bg-surface)] text-white text-[9.5px] font-mono-num font-bold inline-flex items-center justify-center leading-none">
              {openPositionsCount}
            </span>
          )}
        </button>
      </div>

      {/* Rounded Pill Symbol Search Trigger (Bold BTCUSDT without logo) */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="tv-press h-[32px] px-3.5 rounded-full bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] border border-[var(--border)] dark:border-white/[0.08] inline-flex items-center justify-center font-bold text-[13.5px] text-[var(--text-main)] whitespace-nowrap shrink-0 cursor-pointer ml-0.5 mr-1.5"
        title="Symbol Search (Ctrl+K)"
      >
        <span className="font-mono-num font-bold tracking-[0.01em] truncate">{currentSymbol}</span>
      </button>

      {/* Top Bar Live Market Summary Strip (Bold price + change pill with digital clock roll) */}
      {liveTicker && (
        <div
          onClick={onOpenSearch}
          title={`${currentSymbol} Live Price & 24h Change`}
          className="inline-flex items-center gap-2 h-[34px] px-2 mr-0.5 rounded-[7px] hover:bg-[var(--bg-hover)]/70 cursor-pointer font-mono-num shrink-0 transition-colors"
        >
          <span className="text-[16.5px] font-bold leading-none tracking-[-0.01em] text-[var(--text-main)] tabular-nums inline-flex items-center">
            <RollingNumber value={fmtPrice(liveTicker.last)} />
          </span>
          <span
            className={`hidden sm:inline-flex items-center px-[8px] py-[3px] rounded-[6px] text-[11.5px] font-semibold leading-[1.15] tabular-nums ${
              isTickerUp
                ? 'bg-[#089981]/12 text-[#089981]'
                : 'bg-[#f23645]/12 text-[#f23645]'
            }`}
          >
            <RollingNumber
              value={`${isTickerUp ? '+' : '\u2212'}${Math.abs(liveTicker.pct).toFixed(2)}%`}
            />
          </span>
        </div>
      )}

      {/* Compare / Add Symbol (+) */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="tv-press h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] shrink-0 cursor-pointer"
        title="Compare or Add Symbol"
      >
        <CompareCirclePlusIcon className="w-[23px] h-[23px]" />
      </button>

      <div className="w-px h-[22px] bg-[var(--border)] mx-1 shrink-0" />

      {/* Timeframes (15m 1h 4h D W) with Smooth Sliding Active Pill Indicator */}
      <div ref={tfStripRef} className="relative hidden md:flex items-center gap-0.5 shrink-0">
        {tfIndicator.ready && (
          <div
            aria-hidden="true"
            style={{
              width: `${tfIndicator.width}px`,
              transform: `translate3d(${tfIndicator.left}px, 0, 0)`,
              transition:
                'transform 180ms cubic-bezier(0.22, 1, 0.36, 1), width 180ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="pointer-events-none absolute top-0 left-0 h-[32px] rounded-[7px] bg-[var(--bg-active-blue)] border border-[var(--accent)]/20"
          />
        )}
        {QUICK_TFS.map((tf) => {
          const active = interval === tf.value;
          return (
            <button
              key={tf.value}
              ref={(el) => {
                tfBtnRefs.current[tf.value] = el;
              }}
              type="button"
              onMouseEnter={() => onPrefetchInterval?.(tf.value)}
              onClick={() => onIntervalChange(tf.value)}
              className={`relative z-[1] h-[32px] px-[9px] rounded-[7px] text-[13px] font-mono-num transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'text-[var(--accent)] font-semibold'
                  : 'text-[var(--text-main)]/90 font-medium hover:text-[var(--text-main)] hover:bg-[var(--bg-hover)]/60'
              }`}
            >
              {tf.label}
            </button>
          );
        })}
        {isCustomQuickTf && (
          <span
            ref={(el) => {
              tfBtnRefs.current[interval] = el;
            }}
            className="relative z-[1] h-[32px] px-[9px] rounded-[7px] text-[13px] font-mono-num text-[var(--accent)] font-semibold inline-flex items-center"
          >
            {interval}
          </span>
        )}
      </div>

      {/* All Timeframes Dropdown Arrow */}
      <div className="relative shrink-0" ref={tfRef}>
        <button
          type="button"
          onClick={() => setTfMenuOpen((v) => !v)}
          className="tv-press h-[32px] px-2 rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-main)] cursor-pointer"
          title="Chart interval"
        >
          <span className="md:hidden font-mono-num font-semibold">{interval.toUpperCase()}</span>
          <TvChevronDownIcon className="w-[9px] h-[5px] text-[var(--text-muted)]" />
        </button>
        {tfMenuOpen && (
          <div className="tv-animate-menu absolute left-0 top-[38px] w-44 bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[9px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] py-1 z-50">
            {ALL_TFS.map((tf) => (
              <button
                key={tf.value}
                type="button"
                onMouseEnter={() => onPrefetchInterval?.(tf.value)}
                onClick={() => {
                  onIntervalChange(tf.value);
                  setTfMenuOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-left text-[12.5px] flex items-center justify-between hover:bg-[var(--bg-hover)] cursor-pointer transition-colors ${
                  interval === tf.value
                    ? 'text-[var(--accent)] font-semibold bg-[var(--bg-active-blue)]'
                    : 'text-[var(--text-main)]'
                }`}
              >
                <span>{tf.desc}</span>
                <span className="font-mono-num text-[11.5px] text-[var(--text-muted)]">{tf.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="w-px h-[22px] bg-[var(--border)] mx-1 shrink-0" />

      {/* Chart Type Dropdown */}
      <div className="relative shrink-0" ref={ctRef}>
        <button
          type="button"
          onClick={() => setCtMenuOpen((v) => !v)}
          className="tv-press h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] whitespace-nowrap cursor-pointer"
          title={`Chart Style: ${currentCt.label}`}
        >
          {currentCt.icon}
        </button>
        {ctMenuOpen && (
          <div className="tv-animate-menu absolute left-0 top-[38px] w-44 bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[9px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] py-1 z-50">
            {CHART_TYPES.map((ct) => (
              <button
                key={ct.value}
                type="button"
                onClick={() => {
                  onChartTypeChange(ct.value);
                  setCtMenuOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-left text-[12.5px] flex items-center gap-2 hover:bg-[var(--bg-hover)] cursor-pointer ${
                  chartType === ct.value
                    ? 'text-[var(--accent)] font-semibold bg-[var(--bg-active)]'
                    : 'text-[var(--text-main)]'
                }`}
              >
                <span className="w-5 flex items-center justify-center shrink-0">{ct.icon}</span>
                <span>{ct.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="w-px h-[22px] bg-[var(--border)] mx-1 shrink-0" />

      {/* Split Indicators Button */}
      <div className="inline-flex items-center shrink-0">
        <button
          type="button"
          onClick={onOpenIndicators}
          className="tv-press h-[34px] px-2 rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-main)] whitespace-nowrap shrink-0 cursor-pointer"
          title={`Indicators, metrics, and strategies (${activeIndicatorCount} active)`}
        >
          <IndicatorsChartIcon className="w-[23px] h-[23px] shrink-0" />
          <span className="hidden sm:inline">Indicators</span>
        </button>
        <button
          type="button"
          onClick={onOpenIndicators}
          className="tv-press h-[34px] px-1.5 rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] shrink-0 cursor-pointer"
          title="Favorite indicators and indicator templates"
          aria-label="Favorite indicators and indicator templates"
        >
          <TvChevronDownIcon className="w-[9px] h-[5px]" />
        </button>
      </div>

      <div className="w-px h-[22px] bg-[var(--border)] mx-1 shrink-0" />

      {/* Alert & Replay */}
      <button
        type="button"
        onClick={onOpenAlertModal}
        className="tv-press h-[34px] px-2 rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-main)] whitespace-nowrap shrink-0 cursor-pointer"
        title="Create alert (Alt+A)"
      >
        <AlertClockSparkleIcon className="w-[23px] h-[23px] shrink-0" />
        <span className="hidden lg:inline">Alert</span>
      </button>

      <button
        type="button"
        onClick={onToggleReplay}
        className={`tv-press h-[34px] px-2 rounded-[7px] inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer ${
          isReplayMode
            ? 'bg-[var(--accent)] text-white'
            : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
        }`}
        title="Bar replay"
      >
        <ReplayChevronsIcon className="w-[23px] h-[23px] shrink-0" />
        <span className="hidden lg:inline">{isReplayMode ? 'Exit Replay' : 'Replay'}</span>
      </button>

      <div className="hidden sm:block w-px h-[22px] bg-[var(--border)] mx-1 shrink-0" />

      {/* Undo / Redo */}
      <div className="hidden sm:flex items-center gap-0.5 shrink-0">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          className="tv-press h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          title="Undo (Ctrl+Z)"
        >
          <UndoTvIcon className="w-[23px] h-[23px]" />
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          className="tv-press h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
          title="Redo (Ctrl+Y)"
        >
          <RedoTvIcon className="w-[23px] h-[23px]" />
        </button>
      </div>

      {/* Right Action Cluster */}
      <div className="ml-auto flex items-center gap-0.5 shrink-0">
        {/* Watchlist, Details & News / Alerts / Object Tree Panel Toggles */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => onToggleRightTab?.('watchlist')}
            className={`tv-press relative h-[34px] w-[34px] rounded-[7px] inline-flex items-center justify-center cursor-pointer transition-colors ${
              rightVisible && rightTab === 'watchlist'
                ? 'bg-[var(--bg-active-blue)] text-[var(--accent)]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
            title="Watchlist, details, and news"
          >
            <WatchlistBookmarkIcon className="w-[36px] h-[36px] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onToggleRightTab?.('alerts')}
            className={`tv-press relative h-[34px] w-[34px] rounded-[7px] inline-flex items-center justify-center cursor-pointer transition-colors ${
              rightVisible && rightTab === 'alerts'
                ? 'bg-[var(--bg-active-blue)] text-[var(--accent)]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
            title="Alerts"
          >
            <RailAlertsIcon className="w-[36px] h-[36px] shrink-0" />
            {activeAlertsCount > 0 && (
              <span className="absolute top-[5px] right-[5px] z-[2] w-[7px] h-[7px] rounded-full bg-[var(--down)] border border-[var(--bg-surface)]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleRightTab?.('orderbook')}
            className={`tv-press relative h-[34px] w-[34px] rounded-[7px] inline-flex items-center justify-center cursor-pointer transition-colors ${
              rightVisible && rightTab === 'orderbook'
                ? 'bg-[var(--bg-active-blue)] text-[var(--accent)]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
            title="Object Tree, Order Book & Market Depth"
          >
            <RailObjectTreeIcon className="w-[36px] h-[36px] shrink-0" />
          </button>
        </div>

        <div className="w-px h-[22px] bg-[var(--border)] mx-1 shrink-0" />

        {/* Saved Layout Label (Main / Save v) */}
        <div className="relative hidden lg:block" ref={saveRef}>
          <div className="flex items-center">
            <button
              type="button"
              onClick={triggerSave}
              className="tv-press h-[34px] px-2 rounded-l-[7px] hover:bg-[var(--bg-hover)] flex items-center gap-1 cursor-pointer"
              title="Save workspace layout"
            >
              <span className="text-[13px] font-medium text-[var(--text-main)] leading-none">
                Main
              </span>
              {justSaved && (
                <span className="text-[10.5px] text-[#089981] inline-flex items-center gap-0.5">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setSaveMenuOpen((v) => !v)}
              className="tv-press h-[34px] px-1.5 rounded-r-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] cursor-pointer"
              title="Manage layouts"
            >
              <TvChevronDownIcon className="w-[9px] h-[5px]" />
            </button>
          </div>
          {saveMenuOpen && (
            <div className="tv-animate-menu absolute right-0 top-[38px] w-44 bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[9px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] py-1 z-50 text-[12.5px] text-[var(--text-main)]">
              <button
                type="button"
                onClick={() => {
                  triggerSave();
                  setSaveMenuOpen(false);
                }}
                className="w-full px-3 py-1.5 text-left hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                Save now
              </button>
              <button
                type="button"
                onClick={() => {
                  setSaveMenuOpen(false);
                  onOpenSettings();
                }}
                className="w-full px-3 py-1.5 text-left hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                Chart settings...
              </button>
              <button
                type="button"
                onClick={() => {
                  setSaveMenuOpen(false);
                  onSnapshot('download');
                }}
                className="w-full px-3 py-1.5 text-left hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                Download chart PNG
              </button>
            </div>
          )}
        </div>

        <div className="hidden lg:block w-px h-[22px] bg-[var(--border)] mx-1 shrink-0" />

        {/* Quick Search */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="tv-press h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] cursor-pointer"
          title="Quick search (Ctrl+K)"
        >
          <QuickSearchBoltIcon className="w-[23px] h-[23px]" />
        </button>

        {/* Hexagon Nut Settings Icon */}
        <button
          type="button"
          onClick={onOpenSettings}
          className="tv-press h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] cursor-pointer"
          title="Settings"
        >
          <HexSettingsIcon className="w-[23px] h-[23px]" />
        </button>

        {/* 4-Corner Brackets Fullscreen Icon */}
        <button
          type="button"
          onClick={toggleFullscreen}
          className={`tv-press hidden sm:inline-flex h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] items-center justify-center cursor-pointer ${
            isFullscreen ? 'bg-[var(--bg-active)] text-[var(--accent)]' : 'text-[var(--text-main)]'
          }`}
          title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen mode'}
        >
          <CornerFullscreenIcon className="w-[23px] h-[23px]" />
        </button>

        {/* Camera / Chart Snapshot Dropdown */}
        <div className="relative hidden sm:block" ref={snapRef}>
          <button
            type="button"
            onClick={() => setSnapMenuOpen((v) => !v)}
            className={`tv-press h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] cursor-pointer ${
              snapMenuOpen ? 'bg-[var(--bg-hover)]' : ''
            }`}
            title="Take a snapshot"
            aria-haspopup="menu"
            aria-expanded={snapMenuOpen}
          >
            <CameraTvIcon className="w-[23px] h-[23px]" />
          </button>

          {snapMenuOpen && (
            <div
              role="menu"
              className="tv-animate-menu absolute right-0 top-[38px] w-[232px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[9px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] py-1.5 z-50 select-none"
            >
              <div className="px-3.5 pt-1 pb-1.5 text-[10px] font-semibold tracking-[0.06em] uppercase text-[var(--text-muted)]">
                Chart Snapshot
              </div>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setSnapMenuOpen(false);
                  onSnapshot('download');
                }}
                className="w-full px-3.5 py-[6px] flex items-center justify-between gap-2.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Download className="w-[15px] h-[15px] text-[var(--text-main)] shrink-0" strokeWidth={1.6} />
                  <span>Download image</span>
                </span>
                <span className="text-[10.5px] font-mono-num text-[var(--text-muted)] whitespace-nowrap">
                  Ctrl + Alt + S
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setSnapMenuOpen(false);
                  onSnapshot('copy');
                }}
                className="w-full px-3.5 py-[6px] flex items-center justify-between gap-2.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Copy className="w-[15px] h-[15px] text-[var(--text-main)] shrink-0" strokeWidth={1.6} />
                  <span>Copy image</span>
                </span>
                <span className="text-[10.5px] font-mono-num text-[var(--text-muted)] whitespace-nowrap">
                  Ctrl + Shift + S
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setSnapMenuOpen(false);
                  onSnapshot('copy_link');
                }}
                className="w-full px-3.5 py-[6px] flex items-center justify-between gap-2.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Link2 className="w-[15px] h-[15px] text-[var(--text-main)] shrink-0" strokeWidth={1.6} />
                  <span>Copy link</span>
                </span>
                <span className="text-[10.5px] font-mono-num text-[var(--text-muted)] whitespace-nowrap">
                  Alt + S
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setSnapMenuOpen(false);
                  onSnapshot('open_tab');
                }}
                className="w-full px-3.5 py-[6px] flex items-center justify-between gap-2.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ExternalLink className="w-[15px] h-[15px] text-[var(--text-main)] shrink-0" strokeWidth={1.6} />
                  <span>Open in new tab</span>
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setSnapMenuOpen(false);
                  onSnapshot('post_x');
                }}
                className="w-full px-3.5 py-[6px] flex items-center justify-between gap-2.5 text-[12px] text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-[14px] h-[14px] text-[var(--text-main)] shrink-0"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>Post image</span>
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Publish Idea Lightbulb+ */}
        <button
          type="button"
          onClick={() => onSnapshot('copy')}
          className="tv-press hidden md:inline-flex h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] items-center justify-center text-[var(--text-main)] shrink-0 cursor-pointer"
          title="Copy & Share Chart Snapshot"
        >
          <PublishIdeaIcon className="w-[23px] h-[23px]" />
        </button>

        {/* Theme Switch */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="tv-press h-[34px] w-[34px] rounded-[7px] hover:bg-[var(--bg-hover)] inline-flex items-center justify-center text-[var(--text-main)] shrink-0 cursor-pointer"
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? (
            <Sun className="w-[18px] h-[18px]" strokeWidth={1.6} />
          ) : (
            <Moon className="w-[18px] h-[18px]" strokeWidth={1.6} />
          )}
        </button>

        {/* Signature High-Craft Trade Button */}
        <button
          type="button"
          onClick={onToggleTrade}
          className={`tv-press h-[32px] px-3 ml-1 rounded-[7px] border text-[12.5px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-all ${
            isTradeOpen
              ? 'border-[var(--accent)] bg-[var(--bg-active-blue)] text-[var(--accent)] shadow-[0_1px_2px_rgba(37,99,235,0.12)]'
              : 'border-black/[0.1] dark:border-white/[0.12] bg-[linear-gradient(135deg,#ffffff_0%,#f4f6fb_100%)] dark:bg-[linear-gradient(135deg,#1a202e_0%,#121620_100%)] text-[var(--text-main)] hover:border-[var(--accent)]/50 shadow-[0_1px_2px_rgba(15,23,42,0.05)]'
          }`}
          title="Paper Trading Panel"
        >
          <span>Trade</span>
          {openPositionsCount > 0 && (
            <span className="font-mono-num text-[11px] font-semibold text-[var(--accent)]">
              ({openPositionsCount})
            </span>
          )}
        </button>
      </div>
    </header>
  );
});
