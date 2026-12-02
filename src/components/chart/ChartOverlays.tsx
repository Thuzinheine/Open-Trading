import React from 'react';
import { Pause, Play, Rewind, SkipForward, X } from 'lucide-react';
import {
  NavResetViewIcon,
  NavScrollChevronIcon,
  NavZoomInIcon,
  NavZoomOutIcon,
} from '../TradingViewIcons';
import { fmtPrice } from '../../utils/binance';
import { useTicker } from '../../utils/tickerStore';
import { RollingNumber } from '../CoinLogo';

export interface ScaleBadgeItem {
  id: string;
  kind: 'price' | 'indicator';
  text: string;
  subText?: string;
  bgColor: string;
  top: number;
  height: number;
}

export const ScaleBadgesLayer: React.FC<{
  badges: ScaleBadgeItem[];
  scalesPlacement: 'left' | 'right';
  rightScaleWidth: number;
  scaleFontSize: number;
}> = React.memo(({ badges, scalesPlacement, rightScaleWidth, scaleFontSize }) => {
  if (!badges.length) return null;
  const widthPx = `${Math.max(68, rightScaleWidth - 1)}px`;
  const isLeft = scalesPlacement === 'left';
  const sideClass = isLeft ? 'left-0' : 'right-0';
  const fs = scaleFontSize || 12;
  const pricePillFs = Math.max(11, Math.min(12, fs - 0.5));

  return (
    <>
      {badges.map((badge) => {
        if (badge.kind === 'price') {
          return (
            <div
              key={badge.id}
              data-scale-badge-id={badge.id}
              className={`absolute top-0 ${sideClass} z-[10] pointer-events-none select-none flex ${
                isLeft ? 'justify-end pr-[1px]' : 'justify-start pl-[1px]'
              }`}
              style={{
                transform: `translate3d(0, ${badge.top}px, 0)`,
                willChange: 'transform',
                width: widthPx,
                fontSize: `${pricePillFs}px`,
                fontFamily:
                  '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontVariantNumeric: 'tabular-nums',
                fontFeatureSettings: '"tnum" 1',
              }}
            >
              {!isLeft && (
                <span
                  data-scale-badge-tick={badge.id}
                  className="w-[3px] h-[1.5px] mt-[8.5px] mr-[1px] shrink-0 rounded-full opacity-80"
                  style={{ backgroundColor: badge.bgColor }}
                />
              )}
              <div className="inline-flex flex-col items-stretch min-w-[58px]">
                <div
                  data-scale-badge-bg={badge.id}
                  className="h-[19px] px-[7px] rounded-full text-white inline-flex items-center justify-center"
                  style={{ backgroundColor: badge.bgColor }}
                >
                  <span
                    data-scale-badge-text={badge.id}
                    className="font-bold leading-none whitespace-nowrap tracking-[-0.01em]"
                  >
                    {badge.text}
                  </span>
                </div>
                {badge.subText && (
                  <div
                    data-scale-badge-subbox={badge.id}
                    className="mt-[1px] h-[17px] px-[6px] w-full rounded-full bg-[#e8eaed] dark:bg-[#1e2433] inline-flex items-center justify-center"
                    style={{ color: badge.bgColor }}
                  >
                    <span
                      data-scale-badge-subtext={badge.id}
                      className="font-medium leading-none whitespace-nowrap tracking-[-0.01em]"
                    >
                      {badge.subText}
                    </span>
                  </div>
                )}
              </div>
              {isLeft && (
                <span
                  data-scale-badge-tick={badge.id}
                  className="w-[3px] h-[1.5px] mt-[8.5px] ml-[1px] shrink-0 rounded-full opacity-80"
                  style={{ backgroundColor: badge.bgColor }}
                />
              )}
            </div>
          );
        }

        return (
          <div
            key={badge.id}
            data-scale-badge-id={badge.id}
            data-scale-badge-bg={badge.id}
            className={`absolute top-0 ${sideClass} z-[9] pointer-events-none select-none text-white rounded-none flex items-center overflow-hidden`}
            style={{
              transform: `translate3d(0, ${badge.top}px, 0)`,
              willChange: 'transform',
              height: `${badge.height}px`,
              width: widthPx,
              backgroundColor: badge.bgColor,
              paddingLeft: '6px',
              paddingRight: '3px',
              fontSize: `${pricePillFs}px`,
              fontFamily:
                '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
              fontVariantNumeric: 'tabular-nums',
              fontFeatureSettings: '"tnum" 1',
            }}
          >
            <span
              data-scale-badge-text={badge.id}
              className="font-semibold leading-none whitespace-nowrap tracking-[-0.01em]"
            >
              {badge.text}
            </span>
          </div>
        );
      })}
    </>
  );
});

export const ChartStatusTickerDelta: React.FC<{
  symbol: string;
  visible: boolean;
}> = React.memo(({ symbol, visible }) => {
  const ticker = useTicker(symbol);
  if (!visible || !ticker) return null;
  const signChg = ticker.chg >= 0 ? '+' : '\u2212';
  const signPct = ticker.pct >= 0 ? '+' : '\u2212';
  return (
    <span
      className={`font-mono-num text-[10.5px] font-medium inline-flex items-center ${
        ticker.pct >= 0 ? 'text-[var(--up)]' : 'text-[var(--down)]'
      }`}
    >
      <RollingNumber
        value={`${signChg}${fmtPrice(Math.abs(ticker.chg))} (${signPct}${Math.abs(ticker.pct).toFixed(2)}%)`}
      />
    </span>
  );
});

export const ChartQuickOrderButtons: React.FC<{
  symbol: string;
  fallbackPrice: number;
  visible: boolean;
  oneClickTrading: boolean;
  onQuickOrder: (side: 'BUY' | 'SELL') => void;
}> = React.memo(({ symbol, fallbackPrice, visible, oneClickTrading, onQuickOrder }) => {
  const ticker = useTicker(symbol);
  if (!visible) return null;
  const livePrice = fallbackPrice || ticker?.last || 0;
  if (livePrice <= 0) return null;

  return (
    <div data-ui-overlay="true" className="pointer-events-auto inline-flex items-center gap-1.5 mt-0.5">
      <button
        type="button"
        onClick={() => onQuickOrder('SELL')}
        className="h-7 px-2.5 rounded border border-[var(--down)] bg-[var(--down)]/95 hover:bg-[var(--down)] text-white text-[11px] font-mono-num font-bold shadow-sm flex flex-col justify-center leading-none cursor-pointer"
        title={oneClickTrading ? 'One-click Market Sell' : 'Open Sell Order'}
      >
        <span>{fmtPrice(livePrice * 0.9999)}</span>
        <span className="text-[8px] opacity-85 uppercase tracking-wider">Sell</span>
      </button>
      <button
        type="button"
        onClick={() => onQuickOrder('BUY')}
        className="h-7 px-2.5 rounded border border-[var(--accent)] bg-[var(--accent)]/95 hover:bg-[var(--accent)] text-white text-[11px] font-mono-num font-bold shadow-sm flex flex-col justify-center leading-none cursor-pointer"
        title={oneClickTrading ? 'One-click Market Buy' : 'Open Buy Order'}
      >
        <span>{fmtPrice(livePrice * 1.0001)}</span>
        <span className="text-[8px] opacity-85 uppercase tracking-wider">Buy</span>
      </button>
    </div>
  );
});

export const ChartBottomNav: React.FC<{
  visible: boolean;
  scalesPlacement: 'left' | 'right';
  rightScaleWidth: number;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onScrollLeft: () => void;
  onScrollRight: () => void;
  onResetView: () => void;
}> = React.memo(
  ({
    visible,
    scalesPlacement,
    rightScaleWidth,
    onZoomOut,
    onZoomIn,
    onScrollLeft,
    onScrollRight,
    onResetView,
  }) => {
    return (
      <div
        data-ui-overlay="true"
        style={{
          left:
            scalesPlacement === 'left'
              ? `calc(50% + ${Math.max(58, rightScaleWidth) / 2}px)`
              : `calc(50% - ${Math.max(58, rightScaleWidth) / 2}px)`,
        }}
        className={`absolute bottom-[46px] -translate-x-1/2 z-20 transition-opacity duration-150 flex items-center gap-[6px] ${
          visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center gap-[2px]">
          <button
            type="button"
            onClick={onZoomOut}
            title="Zoom out"
            aria-label="Zoom out"
            className="tv-press w-[24px] h-[24px] rounded-[6px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] text-[var(--text-main)] border border-[var(--border)] dark:border-white/[0.08] shadow-[0_2px_6px_rgba(15,23,42,0.12)] inline-flex items-center justify-center cursor-pointer"
          >
            <NavZoomOutIcon className="w-[16px] h-[16px]" />
          </button>
          <button
            type="button"
            onClick={onZoomIn}
            title="Zoom in"
            aria-label="Zoom in"
            className="tv-press w-[24px] h-[24px] rounded-[6px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] text-[var(--text-main)] border border-[var(--border)] dark:border-white/[0.08] shadow-[0_2px_6px_rgba(15,23,42,0.12)] inline-flex items-center justify-center cursor-pointer"
          >
            <NavZoomInIcon className="w-[16px] h-[16px]" />
          </button>
        </div>

        <div className="flex items-center gap-[2px]">
          <button
            type="button"
            onClick={onScrollLeft}
            title="Scroll to the left"
            aria-label="Scroll to the left"
            className="tv-press w-[24px] h-[24px] rounded-[6px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] text-[var(--text-main)] border border-[var(--border)] dark:border-white/[0.08] shadow-[0_2px_6px_rgba(15,23,42,0.12)] inline-flex items-center justify-center cursor-pointer"
          >
            <NavScrollChevronIcon className="w-[16px] h-[16px] rotate-180" />
          </button>
          <button
            type="button"
            onClick={onScrollRight}
            title="Scroll to the right"
            aria-label="Scroll to the right"
            className="tv-press w-[24px] h-[24px] rounded-[6px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] text-[var(--text-main)] border border-[var(--border)] dark:border-white/[0.08] shadow-[0_2px_6px_rgba(15,23,42,0.12)] inline-flex items-center justify-center cursor-pointer"
          >
            <NavScrollChevronIcon className="w-[16px] h-[16px]" />
          </button>
        </div>

        <button
          type="button"
          onClick={onResetView}
          title="Reset chart view (Alt + R)"
          aria-label="Reset chart view (Alt + R)"
          className="tv-press w-[24px] h-[24px] rounded-[6px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] text-[var(--text-main)] border border-[var(--border)] dark:border-white/[0.08] shadow-[0_2px_6px_rgba(15,23,42,0.12)] inline-flex items-center justify-center cursor-pointer"
        >
          <NavResetViewIcon className="w-[16px] h-[16px]" />
        </button>
      </div>
    );
  }
);

export const ChartReplayBar: React.FC<{
  replayIndex: number;
  totalBars: number;
  isReplayPlaying: boolean;
  replaySpeed: number;
  onReplayIndexChange: (idx: number) => void;
  onToggleReplayPlay: () => void;
  onReplayStep: () => void;
  onReplaySpeedChange: (speed: number) => void;
  onExitReplay: () => void;
}> = React.memo(
  ({
    replayIndex,
    totalBars,
    isReplayPlaying,
    replaySpeed,
    onReplayIndexChange,
    onToggleReplayPlay,
    onReplayStep,
    onReplaySpeedChange,
    onExitReplay,
  }) => {
    return (
      <div
        data-ui-overlay="true"
        className="tv-animate-menu absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[10px] shadow-[0_12px_32px_rgba(15,23,42,0.16)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] px-3 py-2 flex items-center gap-2.5 text-xs"
      >
        <div className="flex items-center gap-1 text-[var(--accent)] font-bold">
          <Rewind className="w-3.5 h-3.5" />
          <span>Replay</span>
        </div>

        <button
          onClick={onToggleReplayPlay}
          className="w-7 h-7 rounded bg-[var(--accent)] text-white inline-flex items-center justify-center hover:opacity-90 cursor-pointer"
          title={isReplayPlaying ? 'Pause Replay' : 'Play Replay'}
        >
          {isReplayPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          onClick={onReplayStep}
          className="h-7 px-2 rounded border border-[var(--border)] hover:bg-[var(--bg-hover)] inline-flex items-center gap-1 font-medium cursor-pointer"
          title="Step Forward 1 Bar"
        >
          <SkipForward className="w-3.5 h-3.5" />
          <span>+1</span>
        </button>

        <input
          type="range"
          min={25}
          max={totalBars}
          value={replayIndex}
          onChange={(e) => onReplayIndexChange(parseInt(e.target.value, 10))}
          className="w-28 sm:w-40 accent-[var(--accent)] cursor-pointer"
          title="Scrub Replay Bar"
        />

        <span className="font-mono-num text-[11px] text-[var(--text-muted)] whitespace-nowrap">
          {replayIndex}/{totalBars}
        </span>

        <div className="flex items-center gap-0.5 border border-[var(--border)] rounded overflow-hidden">
          {[1, 2, 5].map((sp) => (
            <button
              key={sp}
              onClick={() => onReplaySpeedChange(sp)}
              className={`px-1.5 py-0.5 text-[10px] font-mono-num font-bold cursor-pointer ${
                replaySpeed === sp
                  ? 'bg-[var(--bg-active)] text-[var(--accent)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
              }`}
            >
              {sp}x
            </button>
          ))}
        </div>

        <button
          onClick={onExitReplay}
          className="p-1 rounded hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[var(--down)] cursor-pointer"
          title="Exit Bar Replay"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }
);
