import React, { useState, useRef, useEffect } from 'react';
import { Star, EyeOff, ZoomOut } from 'lucide-react';
import { DrawingTool, MagnetMode } from '../types/trading';
import {
  ALL_TOOLS_MAP,
  findGroupForTool,
  MEASURE_TOOL,
  TOOL_GROUPS,
} from '../utils/drawingToolsCatalog';
import {
  EyeBrushIcon,
  FlyoutArrowIcon,
  MagnetTvIcon,
  PadlockTvIcon,
  SparkleBarsIcon,
  StayInDrawingIcon,
  StrongMagnetTvIcon,
  TrashMinimalIcon,
  ZoomInTvIcon,
} from './TradingViewIcons';

interface LeftToolbarProps {
  activeTool: DrawingTool;
  onSelectTool: (tool: DrawingTool) => void;
  favoriteTools: DrawingTool[];
  onToggleFavoriteTool: (tool: DrawingTool) => void;
  magnetMode: MagnetMode;
  onChangeMagnetMode: (mode: MagnetMode) => void;
  snapToIndicators: boolean;
  onToggleSnapToIndicators: () => void;
  stayInDrawingMode: boolean;
  onToggleStayInDrawingMode: () => void;
  lockDrawings: boolean;
  onToggleLockDrawings: () => void;
  drawingsHidden: boolean;
  onToggleHideDrawings: () => void;
  drawingsCount: number;
  selectedDrawingId: string | null;
  onDeleteSelectedDrawing: () => void;
  onClearDrawings: () => void;
  onZoomOut: () => void;
  onOpenIndicators?: () => void;
}

export const LeftToolbar: React.FC<LeftToolbarProps> = React.memo(({
  activeTool,
  onSelectTool,
  favoriteTools,
  onToggleFavoriteTool,
  magnetMode,
  onChangeMagnetMode,
  snapToIndicators,
  onToggleSnapToIndicators,
  stayInDrawingMode,
  onToggleStayInDrawingMode,
  lockDrawings,
  onToggleLockDrawings,
  drawingsHidden,
  onToggleHideDrawings,
  drawingsCount,
  selectedDrawingId,
  onDeleteSelectedDrawing,
  onClearDrawings,
  onZoomOut,
  onOpenIndicators,
}) => {
  const [groupActiveTool, setGroupActiveTool] = useState<Record<string, DrawingTool>>(() =>
    TOOL_GROUPS.reduce((acc, g) => {
      acc[g.id] = g.defaultTool;
      return acc;
    }, {} as Record<string, DrawingTool>)
  );

  const [lastMagnetStrength, setLastMagnetStrength] = useState<'weak' | 'strong'>(
    magnetMode === 'strong' ? 'strong' : 'weak'
  );
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [menuTop, setMenuTop] = useState<number>(48);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (magnetMode === 'weak' || magnetMode === 'strong') {
      setLastMagnetStrength(magnetMode);
    }
  }, [magnetMode]);

  useEffect(() => {
    const grp = findGroupForTool(activeTool);
    if (grp) {
      setGroupActiveTool((prev) =>
        prev[grp.id] === activeTool ? prev : { ...prev, [grp.id]: activeTool }
      );
    }
  }, [activeTool]);

  useEffect(() => {
    if (!openMenuId) return;
    const handleOutside = (e: MouseEvent) => {
      if (railRef.current && !railRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [openMenuId]);

  const openFlyout = (id: string, buttonEl: HTMLElement | null) => {
    if (openMenuId === id) {
      setOpenMenuId(null);
      return;
    }
    if (buttonEl) {
      const rect = buttonEl.getBoundingClientRect();
      const maxTop = window.innerHeight - 360;
      setMenuTop(Math.max(44, Math.min(rect.top, maxTop)));
    }
    setOpenMenuId(id);
  };

  const handlePickTool = (toolId: DrawingTool) => {
    const grp = findGroupForTool(toolId);
    if (grp) {
      setGroupActiveTool((prev) => ({ ...prev, [grp.id]: toolId }));
    }
    onSelectTool(toolId);
    setOpenMenuId(null);
  };

  const openGroup = TOOL_GROUPS.find((g) => g.id === openMenuId);

  return (
    <aside
      ref={railRef}
      className="relative w-[52px] bg-[var(--bg-surface)] border-r border-[var(--border)] flex flex-col items-center py-1 shrink-0 select-none z-30"
    >
      {/* Category Tool Slots (52px x 38px per slot with subtle OpenMarket scroll-fade mask) */}
      <div
        style={{
          maskImage:
            'linear-gradient(to bottom, transparent 0, #000 8px, #000 calc(100% - 12px), transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0, #000 8px, #000 calc(100% - 12px), transparent 100%)',
        }}
        className="flex flex-col items-center w-full overflow-y-auto overflow-x-hidden py-1"
      >
        {TOOL_GROUPS.map((group) => {
          const currentId = groupActiveTool[group.id] || group.defaultTool;
          const toolDef = ALL_TOOLS_MAP[currentId];
          const isGroupActive = group.tools.some((t) => t.id === activeTool);
          const isMenuOpen = openMenuId === group.id;
          const hasFlyout = group.tools.length > 1;

          return (
            <div
              key={group.id}
              className="relative group/slot flex items-center justify-center w-full h-[38px] shrink-0"
            >
              <button
                type="button"
                onClick={() => onSelectTool(currentId)}
                title={`${toolDef.label}${toolDef.shortcut ? ` (${toolDef.shortcut})` : ''}`}
                className={`tv-press w-[34px] h-[34px] rounded-[7px] flex items-center justify-center cursor-pointer ${
                  isGroupActive
                    ? 'bg-[var(--bg-active-blue)] text-[var(--accent)]'
                    : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                {toolDef.renderIcon('w-[28px] h-[28px]')}
              </button>

              {hasFlyout && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openFlyout(group.id, e.currentTarget.parentElement);
                  }}
                  title={`${group.title} menu`}
                  className={`absolute right-0 top-1/2 -translate-y-1/2 w-[11px] h-[34px] rounded-r-[4px] flex items-center justify-center transition-opacity cursor-pointer ${
                    isMenuOpen
                      ? 'opacity-100 bg-[var(--bg-hover)] text-[var(--text-main)]'
                      : 'opacity-0 group-hover/slot:opacity-100 hover:bg-[var(--bg-hover)] text-[var(--text-muted)]'
                  }`}
                >
                  <FlyoutArrowIcon
                    className={`w-[4px] h-[7px] transition-transform ${
                      isMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              )}
            </div>
          );
        })}

        <div className="w-[36px] h-px bg-[var(--border)] my-1.5 shrink-0" />

        {/* 9. AI Range / Pattern & Indicator Quick Trigger (|✦|) */}
        <div className="flex items-center justify-center w-full h-[38px] shrink-0">
          <button
            type="button"
            onClick={() => onOpenIndicators?.()}
            title="AI Range & Indicators"
            className="w-[34px] h-[34px] rounded-[6px] flex items-center justify-center text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
          >
            <SparkleBarsIcon className="w-[26px] h-[26px]" />
          </button>
        </div>

        {/* 10. Measure Tool (Diagonal Ruler) */}
        <div className="flex items-center justify-center w-full h-[38px] shrink-0">
          <button
            type="button"
            onClick={() => onSelectTool('measure')}
            title="Measure Price & Bars (Drag)"
            className={`tv-press w-[34px] h-[34px] rounded-[7px] flex items-center justify-center cursor-pointer ${
              activeTool === 'measure'
                ? 'bg-[var(--bg-active-blue)] text-[var(--accent)]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            {MEASURE_TOOL.renderIcon('w-[28px] h-[28px]')}
          </button>
        </div>

        {/* 11. Zoom In Box Tool + Zoom Out */}
        <div className="relative group/slot flex items-center justify-center w-full h-[38px] shrink-0">
          <button
            type="button"
            onClick={() => onSelectTool('zoom_in')}
            title="Zoom In (Drag Box on Chart)"
            className={`tv-press w-[34px] h-[34px] rounded-[7px] flex items-center justify-center cursor-pointer ${
              activeTool === 'zoom_in'
                ? 'bg-[var(--bg-active-blue)] text-[var(--accent)]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <ZoomInTvIcon className="w-[26px] h-[26px]" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onZoomOut();
            }}
            title="Zoom Out"
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[11px] h-[34px] rounded-r-[4px] flex items-center justify-center opacity-0 group-hover/slot:opacity-100 hover:bg-[var(--bg-hover)] text-[var(--text-muted)] cursor-pointer"
          >
            <ZoomOut className="w-2.5 h-2.5" />
          </button>
        </div>

        <div className="w-[36px] h-px bg-[var(--border)] my-1.5 shrink-0" />

        {/* 12. Magnet Mode (Solid #222222 charcoal pressed pill just like TradingView) */}
        <div className="relative group/slot flex items-center justify-center w-full h-[38px] shrink-0">
          <button
            type="button"
            onClick={() =>
              onChangeMagnetMode(magnetMode === 'off' ? lastMagnetStrength : 'off')
            }
            title={
              magnetMode === 'off'
                ? `Magnet Mode: OFF (Click to enable ${
                    lastMagnetStrength === 'strong' ? 'Strong' : 'Weak'
                  } Magnet)`
                : magnetMode === 'weak'
                ? 'Weak Magnet: ON (Snaps near candle OHLC)'
                : 'Strong Magnet: ON (Always snaps to candle OHLC)'
            }
            className={`w-[34px] h-[34px] rounded-[6px] flex items-center justify-center transition-colors cursor-pointer ${
              magnetMode !== 'off'
                ? 'bg-[#222222] dark:bg-[#f2f2f2] text-white dark:text-[#0f0f0f]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            {magnetMode === 'strong' || (magnetMode === 'off' && lastMagnetStrength === 'strong') ? (
              <StrongMagnetTvIcon className="w-[26px] h-[26px]" />
            ) : (
              <MagnetTvIcon className="w-[26px] h-[26px]" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openFlyout('magnet', e.currentTarget.parentElement);
            }}
            title="Magnet Mode Options"
            className={`absolute right-0 top-1/2 -translate-y-1/2 w-[11px] h-[34px] rounded-r-[4px] flex items-center justify-center transition-opacity cursor-pointer ${
              openMenuId === 'magnet'
                ? 'opacity-100 bg-[var(--bg-hover)] text-[var(--text-main)]'
                : 'opacity-0 group-hover/slot:opacity-100 hover:bg-[var(--bg-hover)] text-[var(--text-muted)]'
            }`}
          >
            <FlyoutArrowIcon
              className={`w-[4px] h-[7px] transition-transform ${
                openMenuId === 'magnet' ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* 13. Keep Drawing Mode (Official 28x28 Pencil + Padlock SVG) */}
        <div className="flex items-center justify-center w-full h-[38px] shrink-0">
          <button
            type="button"
            onClick={onToggleStayInDrawingMode}
            title={
              stayInDrawingMode
                ? 'Keep drawing: ON (Keep tool active after drawing)'
                : 'Keep drawing: OFF (Return to cursor after drawing)'
            }
            className={`w-[34px] h-[34px] rounded-[6px] flex items-center justify-center transition-colors cursor-pointer ${
              stayInDrawingMode
                ? 'bg-[var(--bg-active)] text-[var(--accent)]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <StayInDrawingIcon className="w-[26px] h-[26px]" />
          </button>
        </div>

        {/* 14. Lock All Drawings (with Official TradingView Flyout Arrow) */}
        <div className="relative group/slot flex items-center justify-center w-full h-[38px] shrink-0">
          <button
            type="button"
            onClick={onToggleLockDrawings}
            title={
              lockDrawings
                ? 'All Drawings Locked (Click to unlock)'
                : 'Lock all drawings'
            }
            className={`w-[34px] h-[34px] rounded-[6px] flex items-center justify-center transition-colors cursor-pointer ${
              lockDrawings
                ? 'bg-[var(--bg-active)] text-[var(--accent)]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <PadlockTvIcon className="w-[26px] h-[26px]" locked={lockDrawings} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openFlyout('lock', e.currentTarget.parentElement);
            }}
            title="Lock options"
            className={`absolute right-0 top-1/2 -translate-y-1/2 w-[11px] h-[34px] rounded-r-[4px] flex items-center justify-center transition-opacity cursor-pointer ${
              openMenuId === 'lock'
                ? 'opacity-100 bg-[var(--bg-hover)] text-[var(--text-main)]'
                : 'opacity-0 group-hover/slot:opacity-100 hover:bg-[var(--bg-hover)] text-[var(--text-muted)]'
            }`}
          >
            <FlyoutArrowIcon
              className={`w-[4px] h-[7px] transition-transform ${
                openMenuId === 'lock' ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* 15. Hide All Drawings (with Official TradingView Flyout Arrow) */}
        <div className="relative group/slot flex items-center justify-center w-full h-[38px] shrink-0">
          <button
            type="button"
            onClick={onToggleHideDrawings}
            title={drawingsHidden ? 'Show all drawings' : 'Hide all drawings'}
            className={`w-[34px] h-[34px] rounded-[6px] flex items-center justify-center transition-colors cursor-pointer ${
              drawingsHidden
                ? 'bg-[var(--bg-active)] text-[var(--accent)]'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            {drawingsHidden ? (
              <EyeOff className="w-[21px] h-[21px]" strokeWidth={1.35} />
            ) : (
              <EyeBrushIcon className="w-[26px] h-[26px]" />
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openFlyout('hide', e.currentTarget.parentElement);
            }}
            title="Hide options"
            className={`absolute right-0 top-1/2 -translate-y-1/2 w-[11px] h-[34px] rounded-r-[4px] flex items-center justify-center transition-opacity cursor-pointer ${
              openMenuId === 'hide'
                ? 'opacity-100 bg-[var(--bg-hover)] text-[var(--text-main)]'
                : 'opacity-0 group-hover/slot:opacity-100 hover:bg-[var(--bg-hover)] text-[var(--text-muted)]'
            }`}
          >
            <FlyoutArrowIcon
              className={`w-[4px] h-[7px] transition-transform ${
                openMenuId === 'hide' ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        <div className="w-[36px] h-px bg-[var(--border)] my-1.5 shrink-0" />

        {/* 16. Remove Objects (Official 28x28 Minimal Trash + Flyout Arrow) */}
        <div className="relative group/slot flex items-center justify-center w-full h-[38px] shrink-0">
          <button
            type="button"
            onClick={() => {
              if (drawingsCount === 0) return;
              if (selectedDrawingId) onDeleteSelectedDrawing();
              else onClearDrawings();
            }}
            title={
              selectedDrawingId
                ? 'Delete Selected Drawing (Del)'
                : `Remove objects (${drawingsCount})`
            }
            className="w-[34px] h-[34px] rounded-[6px] flex items-center justify-center text-[var(--text-main)] hover:bg-[var(--bg-hover)] hover:text-[var(--down)] transition-colors cursor-pointer"
          >
            <TrashMinimalIcon className="w-[26px] h-[26px]" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openFlyout('trash', e.currentTarget.parentElement);
            }}
            title="Remove options"
            className={`absolute right-0 top-1/2 -translate-y-1/2 w-[11px] h-[34px] rounded-r-[4px] flex items-center justify-center transition-opacity cursor-pointer ${
              openMenuId === 'trash'
                ? 'opacity-100 bg-[var(--bg-hover)] text-[var(--text-main)]'
                : 'opacity-0 group-hover/slot:opacity-100 hover:bg-[var(--bg-hover)] text-[var(--text-muted)]'
            }`}
          >
            <FlyoutArrowIcon
              className={`w-[4px] h-[7px] transition-transform ${
                openMenuId === 'trash' ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* FLYOUT SUBMENU FOR TOOL GROUPS */}
      {openGroup && (
        <div
          style={{ top: `${menuTop}px` }}
          className="tv-animate-menu fixed left-[56px] w-[256px] max-h-[calc(100vh-64px)] overflow-y-auto bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[10px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] py-2 z-50"
        >
          {openGroup.tools.map((tool, idx) => {
            const prevSection = idx > 0 ? openGroup.tools[idx - 1].section : null;
            const showSection = tool.section && tool.section !== prevSection;
            const isSelected = activeTool === tool.id;
            const isFav = favoriteTools.includes(tool.id);

            return (
              <React.Fragment key={tool.id}>
                {showSection && (
                  <div
                    className={`px-3.5 pt-2 pb-1 text-[11px] font-medium tracking-[0.04em] text-[var(--text-muted)] ${
                      idx > 0 ? 'mt-1.5 border-t border-[var(--border)] pt-2.5' : ''
                    }`}
                  >
                    {tool.section}
                  </div>
                )}
                <div
                  onClick={() => handlePickTool(tool.id)}
                  className={`group/item px-3 py-1.5 mx-1.5 rounded-[5px] flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[var(--bg-active)] text-[var(--accent)] font-medium'
                      : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="shrink-0 opacity-90">
                      {tool.renderIcon('w-[24px] h-[24px]')}
                    </span>
                    <span className="text-[14px] truncate">{tool.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {tool.shortcut && (
                      <span className="text-[12px] font-mono-num text-[var(--text-muted)]">
                        {tool.shortcut}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavoriteTool(tool.id);
                      }}
                      title={isFav ? 'Remove from Favorites bar' : 'Add to Favorites bar'}
                      className={`p-0.5 rounded transition-opacity cursor-pointer ${
                        isFav
                          ? 'opacity-100 text-[#f59e0b]'
                          : 'opacity-0 group-hover/item:opacity-100 text-[var(--text-muted)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* MAGNET FLYOUT */}
      {openMenuId === 'magnet' && (
        <div
          style={{ top: `${menuTop}px` }}
          className="tv-animate-menu fixed left-[56px] w-[212px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[10px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] p-1.5 z-50 select-none"
        >
          <button
            type="button"
            onClick={() => {
              onChangeMagnetMode(magnetMode === 'weak' ? 'off' : 'weak');
              setOpenMenuId(null);
            }}
            className={`w-full h-[38px] px-2.5 rounded-[6px] flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer ${
              magnetMode === 'weak'
                ? 'bg-[#222222] dark:bg-[#f2f2f2] text-white dark:text-[#0f0f0f] font-normal'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <MagnetTvIcon className="w-[24px] h-[24px] shrink-0" />
            <span>Weak magnet</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onChangeMagnetMode(magnetMode === 'strong' ? 'off' : 'strong');
              setOpenMenuId(null);
            }}
            className={`w-full h-[38px] px-2.5 mt-0.5 rounded-[6px] flex items-center gap-2.5 text-[14px] transition-colors cursor-pointer ${
              magnetMode === 'strong'
                ? 'bg-[#222222] dark:bg-[#f2f2f2] text-white dark:text-[#0f0f0f] font-normal'
                : 'text-[var(--text-main)] hover:bg-[var(--bg-hover)]'
            }`}
          >
            <StrongMagnetTvIcon className="w-[24px] h-[24px] shrink-0" />
            <span>Strong magnet</span>
          </button>

          <div className="my-1.5 border-t border-[var(--border)]" />

          <button
            type="button"
            role="switch"
            aria-checked={snapToIndicators}
            onClick={onToggleSnapToIndicators}
            className="w-full h-[38px] px-2.5 rounded-[6px] flex items-center justify-between gap-2 text-[14px] text-[var(--text-main)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
          >
            <span>Snap to indicators</span>
            <span
              className={`relative inline-flex items-center w-[36px] h-[20px] rounded-full transition-colors shrink-0 ${
                snapToIndicators
                  ? 'bg-[#222222] dark:bg-[var(--accent)]'
                  : 'bg-[#b2b5be] dark:bg-[#434651]'
              }`}
            >
              <span
                className={`inline-block w-[16px] h-[16px] rounded-full bg-white shadow-sm transform transition-transform ${
                  snapToIndicators ? 'translate-x-[18px]' : 'translate-x-[2px]'
                }`}
              />
            </span>
          </button>
        </div>
      )}

      {/* LOCK OPTIONS FLYOUT */}
      {openMenuId === 'lock' && (
        <div
          style={{ top: `${menuTop}px` }}
          className="tv-animate-menu fixed left-[56px] w-[216px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[10px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] p-1.5 z-50 text-[14px]"
        >
          <button
            type="button"
            onClick={() => {
              onToggleLockDrawings();
              setOpenMenuId(null);
            }}
            className="w-full h-[36px] px-2.5 rounded-[6px] flex items-center gap-2.5 text-left hover:bg-[var(--bg-hover)] text-[var(--text-main)] cursor-pointer"
          >
            <PadlockTvIcon className="w-[22px] h-[22px] shrink-0" locked={!lockDrawings} />
            <span>{lockDrawings ? 'Unlock all drawings' : 'Lock all drawings'}</span>
          </button>
        </div>
      )}

      {/* HIDE OPTIONS FLYOUT */}
      {openMenuId === 'hide' && (
        <div
          style={{ top: `${menuTop}px` }}
          className="tv-animate-menu fixed left-[56px] w-[216px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[10px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] p-1.5 z-50 text-[14px]"
        >
          <button
            type="button"
            onClick={() => {
              onToggleHideDrawings();
              setOpenMenuId(null);
            }}
            className="w-full h-[36px] px-2.5 rounded-[6px] flex items-center gap-2.5 text-left hover:bg-[var(--bg-hover)] text-[var(--text-main)] cursor-pointer"
          >
            <EyeBrushIcon className="w-[22px] h-[22px] shrink-0" />
            <span>{drawingsHidden ? 'Show all drawings' : 'Hide all drawings'}</span>
          </button>
        </div>
      )}

      {/* TRASH FLYOUT */}
      {openMenuId === 'trash' && (
        <div
          style={{ top: `${menuTop}px` }}
          className="tv-animate-menu fixed left-[56px] w-[224px] bg-[var(--bg-surface)] dark:bg-[var(--bg-elevated)] border border-[var(--border)] dark:border-white/[0.08] rounded-[10px] shadow-[0_10px_28px_rgba(15,23,42,0.14)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.55)] p-1.5 z-50 text-[14px]"
        >
          {selectedDrawingId && (
            <button
              type="button"
              onClick={() => {
                onDeleteSelectedDrawing();
                setOpenMenuId(null);
              }}
              className="w-full h-[36px] px-2.5 rounded-[6px] text-left hover:bg-[var(--bg-hover)] text-[var(--text-main)] cursor-pointer"
            >
              Remove selected drawing
            </button>
          )}
          <button
            type="button"
            disabled={drawingsCount === 0}
            onClick={() => {
              onClearDrawings();
              setOpenMenuId(null);
            }}
            className="w-full h-[36px] px-2.5 rounded-[6px] text-left hover:bg-[var(--bg-hover)] text-[var(--down)] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            Remove {drawingsCount} {drawingsCount === 1 ? 'drawing' : 'drawings'}
          </button>
        </div>
      )}
    </aside>
  );
});
