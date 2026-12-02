import {
  ChartSettings,
  ChartSettingsTemplate,
  DrawingObject,
  DrawingTemplate,
  DrawingTool,
  DrawingVisibility,
  IndicatorConfig,
  IndicatorTemplate,
  MagnetMode,
  PaperAccountState,
  PriceAlert,
  SavedZoomState,
  SmaEmaBundleConfig,
  Timeframe,
  VolumeIndicatorConfig,
  WatchlistCollection,
  WatchlistItem,
  WatchlistViewPrefs,
} from '../types/trading';
import { DEFAULT_WATCHLIST } from './binance';

const KEYS = {
  THEME: 'tp_theme_v1',
  WATCHLIST: 'tp_watchlist_v1',
  WATCHLIST_COLLECTIONS: 'tp_watchlists_v2',
  WATCHLIST_ACTIVE_ID: 'tp_watchlist_active_v2',
  WATCHLIST_PREFS: 'tp_watchlist_prefs_v1',
  SYMBOL_NOTES: 'tp_symbol_notes_v1',
  INDICATORS: 'tp_indicators_v1',
  DRAWINGS: 'tp_drawings_v1',
  ALERTS: 'tp_alerts_v1',
  PAPER: 'tp_paper_account_v1',
  ZOOM: 'tp_chart_zoom_v1',
  FAVORITE_TOOLS: 'tp_fav_tools_v2',
  FAVORITE_TOOLS_LEGACY: 'tp_fav_tools_v1',
  TOOL_PREFS: 'tp_tool_prefs_v1',
  TEMPLATES: 'tp_drawing_templates_v1',
  CHART_SETTINGS: 'tp_chart_settings_v2',
  CHART_TEMPLATES: 'tp_chart_templates_v1',
  LAST_CHART: 'tp_last_chart_v1',
  SYMBOL_VIEWPORTS: 'tp_symbol_viewports_v1',
  IND_CUSTOM_DEFAULTS: 'tp_ind_custom_defaults_v1',
  INDICATOR_TEMPLATES: 'tp_indicator_templates_v1',
};

export const DEFAULT_VISIBILITY: DrawingVisibility = {
  ticks: true,
  seconds: { enabled: true, min: 1, max: 59 },
  minutes: { enabled: true, min: 1, max: 59 },
  hours: { enabled: true, min: 1, max: 24 },
  days: { enabled: true, min: 1, max: 366 },
  weeks: { enabled: true, min: 1, max: 52 },
  months: { enabled: true, min: 1, max: 12 },
  ranges: true,
};

export function cloneVisibility(v?: Partial<DrawingVisibility>): DrawingVisibility {
  return {
    ticks: v?.ticks !== undefined ? v.ticks : DEFAULT_VISIBILITY.ticks,
    seconds: { ...DEFAULT_VISIBILITY.seconds, ...v?.seconds },
    minutes: { ...DEFAULT_VISIBILITY.minutes, ...v?.minutes },
    hours: { ...DEFAULT_VISIBILITY.hours, ...v?.hours },
    days: { ...DEFAULT_VISIBILITY.days, ...v?.days },
    weeks: { ...DEFAULT_VISIBILITY.weeks, ...v?.weeks },
    months: { ...DEFAULT_VISIBILITY.months, ...v?.months },
    ranges: v?.ranges !== undefined ? v.ranges : DEFAULT_VISIBILITY.ranges,
  };
}

export const DEFAULT_SMA_EMA_INDICATOR: SmaEmaBundleConfig = {
  enabled: true,
  hidden: false,
  sma1: { enabled: false, period: 50, source: 'close', color: '#089981', lineWidth: 1, lineStyle: 'solid' },
  sma2: { enabled: false, period: 150, source: 'close', color: '#f23645', lineWidth: 1, lineStyle: 'solid' },
  sma3: { enabled: false, period: 200, source: 'close', color: '#787b86', lineWidth: 1, lineStyle: 'solid' },
  ema1: { enabled: true, period: 10, source: 'close', color: '#089981', lineWidth: 1, lineStyle: 'solid' },
  ema2: { enabled: true, period: 20, source: 'close', color: '#787b86', lineWidth: 1, lineStyle: 'solid' },
  ema3: { enabled: false, period: 200, source: 'close', color: '#131722', lineWidth: 1, lineStyle: 'solid' },
  plotsBackground: true,
  bgColor0: 'rgba(8, 153, 129, 0.14)',
  bgColor1: 'rgba(242, 54, 69, 0.14)',
  precision: 'default',
  labelsOnPriceScale: true,
  valuesInStatusLine: true,
  inputsInStatusLine: true,
  visibility: cloneVisibility(),
};

export const DEFAULT_VOLUME_INDICATOR: VolumeIndicatorConfig = {
  enabled: true,
  hidden: false,
  showVolume: true,
  maPeriod: 20,
  colorBasedOnPrevClose: true,
  growingColor: 'rgba(8, 153, 129, 0.48)',
  fallingColor: 'rgba(242, 54, 69, 0.48)',
  showMa: true,
  maColor: '#787b86',
  maLineWidth: 1,
  maLineStyle: 'solid',
  precision: 'default',
  labelsOnPriceScale: true,
  valuesInStatusLine: true,
  inputsInStatusLine: true,
  visibility: cloneVisibility(),
};

export const DEFAULT_INDICATORS: IndicatorConfig = {
  smaEma: DEFAULT_SMA_EMA_INDICATOR,
  bb: { enabled: false, hidden: false, period: 20, stdDev: 2, color: '#787b86' },
  volume: DEFAULT_VOLUME_INDICATOR,
  rsi: { enabled: false, hidden: false, period: 14, color: '#787b86' },
};

export const BUILT_IN_INDICATOR_TEMPLATES: IndicatorTemplate[] = [
  {
    id: 'builtin-day-trading',
    name: 'Day Trading',
    builtIn: true,
    description: 'EMA 9 / 21 / 50 · RSI 14 · Vol',
    config: {
      smaEma: {
        ...DEFAULT_SMA_EMA_INDICATOR,
        enabled: true,
        hidden: false,
        sma1: { ...DEFAULT_SMA_EMA_INDICATOR.sma1, enabled: false },
        sma2: { ...DEFAULT_SMA_EMA_INDICATOR.sma2, enabled: false },
        sma3: { ...DEFAULT_SMA_EMA_INDICATOR.sma3, enabled: false },
        ema1: { enabled: true, period: 9, source: 'close', color: '#f23645', lineWidth: 1, lineStyle: 'solid' },
        ema2: { enabled: true, period: 21, source: 'close', color: '#2962ff', lineWidth: 1, lineStyle: 'solid' },
        ema3: { enabled: true, period: 50, source: 'close', color: '#089981', lineWidth: 1, lineStyle: 'solid' },
        plotsBackground: true,
        visibility: cloneVisibility(),
      },
      bb: { enabled: false, hidden: false, period: 20, stdDev: 2, color: '#06b6d4' },
      volume: { ...DEFAULT_VOLUME_INDICATOR, enabled: true, hidden: false, showVolume: true, showMa: true, maPeriod: 20, visibility: cloneVisibility() },
      rsi: { enabled: true, hidden: false, period: 14, color: '#9c27b0' },
    },
  },
  {
    id: 'builtin-trend-following',
    name: 'Trend Following',
    builtIn: true,
    description: 'SMA 50 / 200 · EMA 20 · Vol',
    config: {
      smaEma: {
        ...DEFAULT_SMA_EMA_INDICATOR,
        enabled: true,
        hidden: false,
        sma1: { enabled: true, period: 50, source: 'close', color: '#089981', lineWidth: 2, lineStyle: 'solid' },
        sma2: { ...DEFAULT_SMA_EMA_INDICATOR.sma2, enabled: false },
        sma3: { enabled: true, period: 200, source: 'close', color: '#7986cb', lineWidth: 2, lineStyle: 'solid' },
        ema1: { enabled: true, period: 20, source: 'close', color: '#2962ff', lineWidth: 1, lineStyle: 'solid' },
        ema2: { ...DEFAULT_SMA_EMA_INDICATOR.ema2, enabled: false },
        ema3: { ...DEFAULT_SMA_EMA_INDICATOR.ema3, enabled: false },
        plotsBackground: false,
        visibility: cloneVisibility(),
      },
      bb: { enabled: false, hidden: false, period: 20, stdDev: 2, color: '#06b6d4' },
      volume: { ...DEFAULT_VOLUME_INDICATOR, enabled: true, hidden: false, showVolume: true, showMa: true, maPeriod: 20, visibility: cloneVisibility() },
      rsi: { enabled: false, hidden: false, period: 14, color: '#9c27b0' },
    },
  },
  {
    id: 'builtin-mean-reversion',
    name: 'Volatility & Mean Reversion',
    builtIn: true,
    description: 'BB 20,2 · RSI 14 · EMA 20 · Vol',
    config: {
      smaEma: {
        ...DEFAULT_SMA_EMA_INDICATOR,
        enabled: true,
        hidden: false,
        sma1: { ...DEFAULT_SMA_EMA_INDICATOR.sma1, enabled: false },
        sma2: { ...DEFAULT_SMA_EMA_INDICATOR.sma2, enabled: false },
        sma3: { ...DEFAULT_SMA_EMA_INDICATOR.sma3, enabled: false },
        ema1: { enabled: true, period: 20, source: 'close', color: '#ff9800', lineWidth: 1, lineStyle: 'solid' },
        ema2: { ...DEFAULT_SMA_EMA_INDICATOR.ema2, enabled: false },
        ema3: { ...DEFAULT_SMA_EMA_INDICATOR.ema3, enabled: false },
        plotsBackground: false,
        visibility: cloneVisibility(),
      },
      bb: { enabled: true, hidden: false, period: 20, stdDev: 2, color: '#06b6d4' },
      volume: { ...DEFAULT_VOLUME_INDICATOR, enabled: true, hidden: false, showVolume: true, showMa: true, maPeriod: 20, visibility: cloneVisibility() },
      rsi: { enabled: true, hidden: false, period: 14, color: '#9c27b0' },
    },
  },
];

export const DEFAULT_PAPER_ACCOUNT: PaperAccountState = {
  balance: 100000,
  realizedPnl: 0,
  positions: [],
  limitOrders: [],
  history: [],
};

export const DEFAULT_ZOOM: SavedZoomState = {
  visibleBars: 150,
  rightOffset: 8,
};

export function isVisibilityActiveOnTimeframe(
  v: DrawingVisibility | undefined,
  tf: Timeframe
): boolean {
  if (!v) return true;
  if (tf === '1m') return v.minutes.enabled && 1 >= v.minutes.min && 1 <= v.minutes.max;
  if (tf === '5m') return v.minutes.enabled && 5 >= v.minutes.min && 5 <= v.minutes.max;
  if (tf === '15m') return v.minutes.enabled && 15 >= v.minutes.min && 15 <= v.minutes.max;
  if (tf === '30m') return v.minutes.enabled && 30 >= v.minutes.min && 30 <= v.minutes.max;
  if (tf === '1h') return v.hours.enabled && 1 >= v.hours.min && 1 <= v.hours.max;
  if (tf === '4h') return v.hours.enabled && 4 >= v.hours.min && 4 <= v.hours.max;
  if (tf === '1d') return v.days.enabled && 1 >= v.days.min && 1 <= v.days.max;
  if (tf === '1w') return v.weeks.enabled && 1 >= v.weeks.min && 1 <= v.weeks.max;
  return true;
}

export function isDrawingVisibleOnTimeframe(d: DrawingObject, tf: Timeframe): boolean {
  if (d.hidden) return false;
  return isVisibilityActiveOnTimeframe(d.visibility, tf);
}

export interface ToolPrefs {
  magnetMode: MagnetMode;
  snapToIndicators: boolean;
  stayInDrawingMode: boolean;
  lockDrawings: boolean;
}

const DEFAULT_TOOL_PREFS: ToolPrefs = {
  magnetMode: 'weak',
  snapToIndicators: false,
  stayInDrawingMode: false,
  lockDrawings: false,
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTheme(): boolean {
  try {
    return localStorage.getItem(KEYS.THEME) === 'dark';
  } catch {
    return false;
  }
}

export function saveTheme(isDark: boolean): void {
  try {
    localStorage.setItem(KEYS.THEME, isDark ? 'dark' : 'light');
  } catch {}
}

export function loadWatchlist(): WatchlistItem[] {
  const list = safeRead<WatchlistItem[]>(KEYS.WATCHLIST, DEFAULT_WATCHLIST);
  return Array.isArray(list) && list.length > 0 ? list : DEFAULT_WATCHLIST;
}

export function saveWatchlist(list: WatchlistItem[]): void {
  safeWrite(KEYS.WATCHLIST, list);
}

export const DEFAULT_WATCHLIST_PREFS: WatchlistViewPrefs = {
  tableView: false,
  groupBy: 'sections',
  columns: {
    last: true,
    chg: true,
    chgPct: true,
    volume: false,
    extHours: false,
  },
  showLogo: true,
  symbolDisplay: 'symbol',
};

export function loadWatchlistCollections(): WatchlistCollection[] {
  const stored = safeRead<WatchlistCollection[] | null>(KEYS.WATCHLIST_COLLECTIONS, null);
  if (Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  const legacyItems = loadWatchlist().map((item) => ({
    ...item,
    flagColor: item.flagColor !== undefined ? item.flagColor : '#f23645',
  }));
  return [
    {
      id: 'main',
      name: 'Main',
      color: '#f23645',
      shared: false,
      items: legacyItems,
    },
  ];
}

export function saveWatchlistCollections(lists: WatchlistCollection[]): void {
  safeWrite(KEYS.WATCHLIST_COLLECTIONS, lists);
}

export function loadActiveWatchlistId(): string {
  try {
    return localStorage.getItem(KEYS.WATCHLIST_ACTIVE_ID) || 'main';
  } catch {
    return 'main';
  }
}

export function saveActiveWatchlistId(id: string): void {
  try {
    localStorage.setItem(KEYS.WATCHLIST_ACTIVE_ID, id);
  } catch {}
}

export function loadWatchlistPrefs(): WatchlistViewPrefs {
  const stored = safeRead<Partial<WatchlistViewPrefs>>(KEYS.WATCHLIST_PREFS, {});
  return {
    tableView: Boolean(stored.tableView),
    groupBy: stored.groupBy || DEFAULT_WATCHLIST_PREFS.groupBy,
    columns: { ...DEFAULT_WATCHLIST_PREFS.columns, ...stored.columns },
    showLogo: stored.showLogo !== undefined ? stored.showLogo : true,
    symbolDisplay: stored.symbolDisplay || 'symbol',
  };
}

export function saveWatchlistPrefs(prefs: WatchlistViewPrefs): void {
  safeWrite(KEYS.WATCHLIST_PREFS, prefs);
}

export function loadSymbolNotes(): Record<string, string> {
  return safeRead<Record<string, string>>(KEYS.SYMBOL_NOTES, {});
}

export function saveSymbolNotes(notes: Record<string, string>): void {
  safeWrite(KEYS.SYMBOL_NOTES, notes);
}

export function loadIndicators(): IndicatorConfig {
  const stored = safeRead<Record<string, unknown>>(KEYS.INDICATORS, {});
  const storedSmaEma = stored.smaEma as Partial<SmaEmaBundleConfig> | undefined;
  const legacyFast = stored.emaFast as { enabled?: boolean; period?: number; color?: string } | undefined;
  const legacySlow = stored.emaSlow as { enabled?: boolean; period?: number; color?: string } | undefined;
  const legacyCloud = stored.emaCloud as { enabled?: boolean } | undefined;
  const legacy200 = stored.ema200 as { enabled?: boolean; period?: number; color?: string } | undefined;
  const storedVol = stored.volume as Partial<VolumeIndicatorConfig> | undefined;
  const storedBb = stored.bb as Partial<IndicatorConfig['bb']> | undefined;
  const storedRsi = stored.rsi as Partial<IndicatorConfig['rsi']> | undefined;

  const smaEma: SmaEmaBundleConfig = storedSmaEma
    ? {
        ...DEFAULT_SMA_EMA_INDICATOR,
        ...storedSmaEma,
        sma1: { ...DEFAULT_SMA_EMA_INDICATOR.sma1, ...storedSmaEma.sma1 },
        sma2: { ...DEFAULT_SMA_EMA_INDICATOR.sma2, ...storedSmaEma.sma2 },
        sma3: { ...DEFAULT_SMA_EMA_INDICATOR.sma3, ...storedSmaEma.sma3 },
        ema1: { ...DEFAULT_SMA_EMA_INDICATOR.ema1, ...storedSmaEma.ema1 },
        ema2: { ...DEFAULT_SMA_EMA_INDICATOR.ema2, ...storedSmaEma.ema2 },
        ema3: { ...DEFAULT_SMA_EMA_INDICATOR.ema3, ...storedSmaEma.ema3 },
        visibility: cloneVisibility(storedSmaEma.visibility),
      }
    : {
        ...DEFAULT_SMA_EMA_INDICATOR,
        enabled:
          legacyFast !== undefined || legacySlow !== undefined
            ? Boolean(legacyFast?.enabled || legacySlow?.enabled || legacy200?.enabled)
            : true,
        ema1: {
          ...DEFAULT_SMA_EMA_INDICATOR.ema1,
          ...(legacyFast?.color ? { color: legacyFast.color } : {}),
          ...(legacyFast?.enabled !== undefined ? { enabled: legacyFast.enabled } : {}),
        },
        ema2: {
          ...DEFAULT_SMA_EMA_INDICATOR.ema2,
          ...(legacySlow?.color ? { color: legacySlow.color } : {}),
          ...(legacySlow?.enabled !== undefined ? { enabled: legacySlow.enabled } : {}),
        },
        ema3: {
          ...DEFAULT_SMA_EMA_INDICATOR.ema3,
          ...(legacy200?.period ? { period: legacy200.period } : {}),
          ...(legacy200?.enabled !== undefined ? { enabled: legacy200.enabled } : {}),
        },
        plotsBackground:
          legacyCloud?.enabled !== undefined
            ? legacyCloud.enabled
            : DEFAULT_SMA_EMA_INDICATOR.plotsBackground,
        visibility: cloneVisibility(),
      };

  const volume: VolumeIndicatorConfig = {
    ...DEFAULT_VOLUME_INDICATOR,
    ...storedVol,
    visibility: cloneVisibility(storedVol?.visibility),
  };

  const mergedInd: IndicatorConfig = {
    smaEma,
    bb: { ...DEFAULT_INDICATORS.bb, ...storedBb },
    volume,
    rsi: { ...DEFAULT_INDICATORS.rsi, ...storedRsi },
  };

  try {
    if (!localStorage.getItem('tp_ind_palette_v1')) {
      if (mergedInd.smaEma.ema2.color === '#1d54d4' || mergedInd.smaEma.ema2.color === '#2962ff') {
        mergedInd.smaEma.ema1.color = '#089981';
        mergedInd.smaEma.ema2.color = '#787b86';
        mergedInd.smaEma.bgColor0 = 'rgba(8, 153, 129, 0.14)';
        mergedInd.smaEma.bgColor1 = 'rgba(242, 54, 69, 0.14)';
      }
      if (mergedInd.volume.maColor === '#9c27b0') {
        mergedInd.volume.maColor = '#787b86';
      }
      localStorage.setItem('tp_ind_palette_v1', '1');
      safeWrite(KEYS.INDICATORS, mergedInd);
    }
    if (!localStorage.getItem('tp_ind_vol_scale_restore_v1')) {
      mergedInd.volume.enabled = true;
      mergedInd.volume.showVolume = true;
      mergedInd.volume.showMa = true;
      mergedInd.volume.labelsOnPriceScale = true;
      mergedInd.volume.valuesInStatusLine = true;
      localStorage.setItem('tp_ind_vol_scale_restore_v1', '1');
      safeWrite(KEYS.INDICATORS, mergedInd);
    }
  } catch {}

  return mergedInd;
}

export function saveIndicators(cfg: IndicatorConfig): void {
  safeWrite(KEYS.INDICATORS, cfg);
}

export function loadCustomIndicatorDefaults(): {
  volume?: VolumeIndicatorConfig;
  smaEma?: SmaEmaBundleConfig;
} {
  return safeRead<{ volume?: VolumeIndicatorConfig; smaEma?: SmaEmaBundleConfig }>(
    KEYS.IND_CUSTOM_DEFAULTS,
    {}
  );
}

export function saveCustomIndicatorDefaults(data: {
  volume?: VolumeIndicatorConfig;
  smaEma?: SmaEmaBundleConfig;
}): void {
  safeWrite(KEYS.IND_CUSTOM_DEFAULTS, data);
}

export function loadIndicatorTemplates(): IndicatorTemplate[] {
  const stored = safeRead<IndicatorTemplate[]>(KEYS.INDICATOR_TEMPLATES, []);
  if (!Array.isArray(stored)) return [];
  return stored
    .filter((tpl) => tpl && typeof tpl.id === 'string' && typeof tpl.name === 'string' && tpl.config)
    .map((tpl) => ({
      ...tpl,
      builtIn: false,
      config: {
        smaEma: {
          ...DEFAULT_SMA_EMA_INDICATOR,
          ...(tpl.config.smaEma || {}),
          sma1: { ...DEFAULT_SMA_EMA_INDICATOR.sma1, ...(tpl.config.smaEma?.sma1 || {}) },
          sma2: { ...DEFAULT_SMA_EMA_INDICATOR.sma2, ...(tpl.config.smaEma?.sma2 || {}) },
          sma3: { ...DEFAULT_SMA_EMA_INDICATOR.sma3, ...(tpl.config.smaEma?.sma3 || {}) },
          ema1: { ...DEFAULT_SMA_EMA_INDICATOR.ema1, ...(tpl.config.smaEma?.ema1 || {}) },
          ema2: { ...DEFAULT_SMA_EMA_INDICATOR.ema2, ...(tpl.config.smaEma?.ema2 || {}) },
          ema3: { ...DEFAULT_SMA_EMA_INDICATOR.ema3, ...(tpl.config.smaEma?.ema3 || {}) },
          visibility: cloneVisibility(tpl.config.smaEma?.visibility),
        },
        bb: { ...DEFAULT_INDICATORS.bb, ...(tpl.config.bb || {}) },
        volume: {
          ...DEFAULT_VOLUME_INDICATOR,
          ...(tpl.config.volume || {}),
          visibility: cloneVisibility(tpl.config.volume?.visibility),
        },
        rsi: { ...DEFAULT_INDICATORS.rsi, ...(tpl.config.rsi || {}) },
      },
    }));
}

export function saveIndicatorTemplates(list: IndicatorTemplate[]): void {
  safeWrite(KEYS.INDICATOR_TEMPLATES, list);
}

export function loadAllDrawings(): Record<string, DrawingObject[]> {
  return safeRead<Record<string, DrawingObject[]>>(KEYS.DRAWINGS, {});
}

export function saveAllDrawings(map: Record<string, DrawingObject[]>): void {
  safeWrite(KEYS.DRAWINGS, map);
}

export function loadAlerts(): PriceAlert[] {
  return safeRead<PriceAlert[]>(KEYS.ALERTS, []);
}

export function saveAlerts(alerts: PriceAlert[]): void {
  safeWrite(KEYS.ALERTS, alerts);
}

export function loadPaperAccount(): PaperAccountState {
  const stored = safeRead<Partial<PaperAccountState>>(KEYS.PAPER, {});
  return {
    balance: typeof stored.balance === 'number' ? stored.balance : DEFAULT_PAPER_ACCOUNT.balance,
    realizedPnl: typeof stored.realizedPnl === 'number' ? stored.realizedPnl : 0,
    positions: Array.isArray(stored.positions) ? stored.positions : [],
    limitOrders: Array.isArray(stored.limitOrders) ? stored.limitOrders : [],
    history: Array.isArray(stored.history) ? stored.history : [],
  };
}

export function savePaperAccount(state: PaperAccountState): void {
  safeWrite(KEYS.PAPER, state);
}

export function loadSavedZoom(): SavedZoomState {
  const stored = safeRead<Partial<SavedZoomState>>(KEYS.ZOOM, DEFAULT_ZOOM);
  const visibleBars =
    typeof stored.visibleBars === 'number' && stored.visibleBars >= 4 && stored.visibleBars <= 5000
      ? stored.visibleBars
      : DEFAULT_ZOOM.visibleBars;
  const rightOffset =
    typeof stored.rightOffset === 'number' &&
    stored.rightOffset >= -5000 &&
    stored.rightOffset <= 5000
      ? stored.rightOffset
      : DEFAULT_ZOOM.rightOffset;
  const toTime = typeof stored.toTime === 'number' && Number.isFinite(stored.toTime) ? stored.toTime : undefined;
  return { visibleBars, rightOffset, ...(toTime !== undefined ? { toTime } : {}) };
}

export function saveZoomState(zoom: SavedZoomState): void {
  safeWrite(KEYS.ZOOM, zoom);
}

export function loadSymbolViewports(): Record<string, SavedZoomState> {
  return safeRead<Record<string, SavedZoomState>>(KEYS.SYMBOL_VIEWPORTS, {});
}

export function saveSymbolViewport(key: string, zoom: SavedZoomState): void {
  const map = loadSymbolViewports();
  map[key] = zoom;
  // Cap map size to 120 most recent symbol/timeframe views
  const keys = Object.keys(map);
  if (keys.length > 120) {
    delete map[keys[0]];
  }
  safeWrite(KEYS.SYMBOL_VIEWPORTS, map);
}

const VALID_TIMEFRAMES: Timeframe[] = ['1m', '5m', '15m', '30m', '1h', '4h', '1d', '1w'];

export function loadLastChartState(): { symbol: string; interval: Timeframe } {
  const stored = safeRead<{ symbol?: string; interval?: string }>(KEYS.LAST_CHART, {});
  const symbol =
    typeof stored.symbol === 'string' && stored.symbol.length >= 4 ? stored.symbol : 'BTCUSDT';
  const interval = VALID_TIMEFRAMES.includes(stored.interval as Timeframe)
    ? (stored.interval as Timeframe)
    : '1d';
  return { symbol, interval };
}

export function saveLastChartState(state: { symbol: string; interval: Timeframe }): void {
  safeWrite(KEYS.LAST_CHART, state);
}

export function loadFavoriteTools(): DrawingTool[] {
  try {
    const rawV2 = localStorage.getItem(KEYS.FAVORITE_TOOLS);
    if (rawV2 !== null) {
      const parsed = JSON.parse(rawV2);
      return Array.isArray(parsed) ? (parsed as DrawingTool[]) : [];
    }
    const rawLegacy = localStorage.getItem(KEYS.FAVORITE_TOOLS_LEGACY);
    if (rawLegacy) {
      const parsedLegacy = JSON.parse(rawLegacy);
      const oldDefault = ['trendline', 'hline', 'fib', 'rect'];
      const isOldHardcodedDefault =
        Array.isArray(parsedLegacy) &&
        parsedLegacy.length === oldDefault.length &&
        parsedLegacy.every((t, i) => t === oldDefault[i]);
      if (Array.isArray(parsedLegacy) && !isOldHardcodedDefault) {
        safeWrite(KEYS.FAVORITE_TOOLS, parsedLegacy);
        return parsedLegacy as DrawingTool[];
      }
    }
    safeWrite(KEYS.FAVORITE_TOOLS, []);
  } catch {
    // Ignore storage errors
  }
  return [];
}

export function saveFavoriteTools(tools: DrawingTool[]): void {
  safeWrite(KEYS.FAVORITE_TOOLS, tools);
}

export function loadToolPrefs(): ToolPrefs {
  const stored = safeRead<Partial<ToolPrefs>>(KEYS.TOOL_PREFS, DEFAULT_TOOL_PREFS);
  return {
    magnetMode: stored.magnetMode || DEFAULT_TOOL_PREFS.magnetMode,
    snapToIndicators: Boolean(stored.snapToIndicators),
    stayInDrawingMode: Boolean(stored.stayInDrawingMode),
    lockDrawings: Boolean(stored.lockDrawings),
  };
}

export function saveToolPrefs(prefs: ToolPrefs): void {
  safeWrite(KEYS.TOOL_PREFS, prefs);
}

export function loadDrawingTemplates(): DrawingTemplate[] {
  return safeRead<DrawingTemplate[]>(KEYS.TEMPLATES, []);
}

export function saveDrawingTemplates(list: DrawingTemplate[]): void {
  safeWrite(KEYS.TEMPLATES, list);
}

export const DEFAULT_CHART_SETTINGS: ChartSettings = {
  symbol: {
    colorBasedOnPrevClose: false,
    bodyEnabled: true,
    upColor: '#089981',
    downColor: '#f23645',
    bordersEnabled: true,
    borderUpColor: '#089981',
    borderDownColor: '#f23645',
    wickEnabled: true,
    wickUpColor: '#089981',
    wickDownColor: '#f23645',
    precision: 'default',
    timezone: 'local',
  },
  statusLine: {
    logo: true,
    title: true,
    titleMode: 'name',
    openMarketStatus: true,
    ohlcValues: true,
    barChangeValues: true,
    volume: false,
    lastDayChangeValues: false,
    buySellButtons: false,
    indTitles: true,
    indInputs: true,
    indValues: true,
    indBackground: true,
    indBackgroundOpacity: 80,
  },
  scales: {
    autoScale: true,
    lockPriceToBarRatio: false,
    lockPriceToBarRatioValue: '',
    invertScale: false,
    currencyAndUnitVisibility: 'hover',
    scaleModesVisibility: 'hover',
    scalesPlacement: 'right',
    noOverlappingLabels: true,
    plusButton: true,
    countdownToBarClose: true,
    symbolLabel: 'value_line',
    symbolShowName: false,
    symbolValueMode: 'scale',
    indicatorsLabel: 'value',
    indicatorsShowName: false,
    highLowLines: 'hidden',
    highLowColor: '#089981',
    bidAskLines: 'hidden',
    bidColor: '#2962ff',
    askColor: '#f23645',
    dayOfWeekOnLabels: true,
    dateFormat: 'short',
    timeHoursFormat: '24',
    saveLeftEdgeOnIntervalChange: false,
    allowExtendedZoomOut: false,
  },
  canvas: {
    backgroundType: 'solid',
    backgroundColor: '',
    backgroundColor2: '#f0f3fa',
    vertGridEnabled: false,
    vertGridColor: '',
    vertGridStyle: 'solid',
    horzGridEnabled: false,
    horzGridColor: '',
    horzGridStyle: 'solid',
    crosshairColor: '#9598a1',
    crosshairStyle: 'dashed',
    watermarkMode: 'replay',
    watermarkColor: 'rgba(120, 123, 134, 0.14)',
    scaleTextColor: '',
    scaleFontSize: 12,
    scaleLineColor: '',
    navigationButtons: 'hover',
    paneButtons: 'hover',
    marginTop: 6,
    marginBottom: 7,
    marginRightBars: 8,
  },
  trading: {
    buySellButtons: false,
    oneClickTrading: false,
    executionSound: true,
    executionSoundVolume: 65,
    executionSoundName: 'alarm',
    onlyRejectionNotifications: false,
    positionsAndOrders: true,
    reversePositionButton: true,
    tradingControlsVisibility: 'hover',
    projectOrderForMarketOrders: true,
    pnlValueEnabled: true,
    pnlPositionMode: 'money',
    pnlBracketMode: 'money',
    executionMarks: true,
    executionLabels: false,
    extendedPriceLines: true,
    orderAndPositionAlignment: 'right',
    showOrdersInSnapshots: false,
  },
  alerts: {
    alertLines: true,
    alertLineColor: '#f59e0b',
    onlyActiveAlerts: true,
    alertVolumeEnabled: true,
    alertVolume: 70,
    autoHideToasts: true,
  },
  events: {
    ideas: false,
    ideasFilter: 'all',
    economicEvents: true,
    onlyFutureEvents: true,
    sessionBreaks: false,
    sessionBreaksColor: '#787b86',
    sessionBreaksStyle: 'dashed',
    latestNews: false,
    newsNotification: false,
  },
};

export function loadChartSettings(): ChartSettings {
  const stored = safeRead<Partial<ChartSettings>>(KEYS.CHART_SETTINGS, {});
  const merged: ChartSettings = {
    symbol: { ...DEFAULT_CHART_SETTINGS.symbol, ...stored.symbol },
    statusLine: { ...DEFAULT_CHART_SETTINGS.statusLine, ...stored.statusLine },
    scales: { ...DEFAULT_CHART_SETTINGS.scales, ...stored.scales },
    canvas: { ...DEFAULT_CHART_SETTINGS.canvas, ...stored.canvas },
    trading: { ...DEFAULT_CHART_SETTINGS.trading, ...stored.trading },
    alerts: { ...DEFAULT_CHART_SETTINGS.alerts, ...stored.alerts },
    events: { ...DEFAULT_CHART_SETTINGS.events, ...stored.events },
  };
  try {
    if (!localStorage.getItem('tp_scale_font_v5')) {
      merged.canvas.scaleFontSize = 12;
      merged.canvas.scaleTextColor = '';
      localStorage.setItem('tp_scale_font_v5', '1');
      safeWrite(KEYS.CHART_SETTINGS, merged);
    }
    if (
      merged.canvas.marginTop === 8 &&
      merged.canvas.marginBottom === 20 &&
      !localStorage.getItem('tp_chart_margins_tv_v1')
    ) {
      merged.canvas.marginTop = 6;
      merged.canvas.marginBottom = 7;
      localStorage.setItem('tp_chart_margins_tv_v1', '1');
    }
    if (!localStorage.getItem('tp_palette_green_red_v1')) {
      const s = merged.symbol;
      if (s.upColor === '#2962ff') {
        s.upColor = '#089981';
      }
      if (s.borderUpColor === '#000000' || s.borderUpColor === '#2962ff') {
        s.borderUpColor = '#089981';
        s.borderDownColor = '#f23645';
        s.wickUpColor = '#089981';
        s.wickDownColor = '#f23645';
      }
      localStorage.setItem('tp_palette_green_red_v1', '1');
      safeWrite(KEYS.CHART_SETTINGS, merged);
    }
  } catch {}
  return merged;
}

export function saveChartSettings(settings: ChartSettings): void {
  safeWrite(KEYS.CHART_SETTINGS, settings);
}

export function loadChartTemplates(): ChartSettingsTemplate[] {
  return safeRead<ChartSettingsTemplate[]>(KEYS.CHART_TEMPLATES, []);
}

export function saveChartTemplates(list: ChartSettingsTemplate[]): void {
  safeWrite(KEYS.CHART_TEMPLATES, list);
}

