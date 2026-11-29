import React from 'react';
import { DrawingTool } from '../types/trading';

export interface ToolDefinition {
  id: DrawingTool;
  label: string;
  shortcut?: string;
  section?: string;
  renderIcon: (className?: string) => React.ReactNode;
}

export interface ToolGroup {
  id: string;
  title: string;
  defaultTool: DrawingTool;
  tools: ToolDefinition[];
}

const Tv28Icon: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = 'w-[28px] h-[28px]',
}) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    {children}
  </svg>
);

const SvgIcon: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = 'w-[24px] h-[24px]',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

/**
 * Exact 8 top-level Drawing Tool Groups matching TradingView Left Toolbox 1:1
 * with verbatim 28x28 official TradingView SVG paths:
 * 1. Crosshair
 * 2. Trendline
 * 3. Fib Retracement
 * 4. Patterns (XABCD)
 * 5. Projection / Long Position
 * 6. Brush
 * 7. Text (serif T)
 * 8. Icons / Markers (smiley face)
 */
export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: 'cursors',
    title: 'Cursors',
    defaultTool: 'cursor',
    tools: [
      {
        id: 'cursor',
        label: 'Crosshair',
        shortcut: 'Esc',
        section: 'CURSORS',
        renderIcon: (c) => (
          <Tv28Icon className={c}>
            <g fill="currentColor">
              <path d="M18 15h8v-1h-8z" />
              <path d="M14 18v8h1v-8zM14 3v8h1v-8zM3 15h8v-1h-8z" />
            </g>
          </Tv28Icon>
        ),
      },
      {
        id: 'dot',
        label: 'Dot',
        section: 'CURSORS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          </SvgIcon>
        ),
      },
      {
        id: 'arrow',
        label: 'Arrow',
        section: 'CURSORS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <path d="M5.5 4.5l12.5 6.8-5.7 1.7-2.2 5.8-4.6-14.3z" />
          </SvgIcon>
        ),
      },
    ],
  },
  {
    id: 'lines',
    title: 'Trend Line Tools',
    defaultTool: 'trendline',
    tools: [
      {
        id: 'trendline',
        label: 'Trendline',
        shortcut: 'Alt + T',
        section: 'LINES',
        renderIcon: (c) => (
          <Tv28Icon className={c}>
            <g fill="currentColor" fillRule="nonzero">
              <path d="M7.354 21.354l14-14-.707-.707-14 14z" />
              <path d="M22.5 7c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5zM5.5 24c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5z" />
            </g>
          </Tv28Icon>
        ),
      },
      {
        id: 'ray',
        label: 'Ray',
        section: 'LINES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="5.2" y1="18.8" x2="19.8" y2="4.2" />
            <circle cx="5.2" cy="18.8" r="1.7" fill="var(--bg-surface)" />
            <circle cx="12.5" cy="11.5" r="1.7" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'infoline',
        label: 'Info line',
        section: 'LINES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="4.8" y1="18.5" x2="17.2" y2="6.1" />
            <circle cx="4.8" cy="18.5" r="1.55" fill="var(--bg-surface)" />
            <circle cx="17.2" cy="6.1" r="1.55" fill="var(--bg-surface)" />
            <rect x="13" y="14" width="6.8" height="4.8" rx="1.1" />
          </SvgIcon>
        ),
      },
      {
        id: 'extended',
        label: 'Extended line',
        section: 'LINES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="3.5" y1="20.5" x2="20.5" y2="3.5" />
            <circle cx="8.5" cy="15.5" r="1.55" fill="var(--bg-surface)" />
            <circle cx="15.5" cy="8.5" r="1.55" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'angle',
        label: 'Trend angle',
        section: 'LINES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="4.5" y1="18" x2="19.5" y2="18" />
            <line x1="4.5" y1="18" x2="17.5" y2="5.5" />
            <path d="M11 18a6.5 6.5 0 0 0-2-4.7" />
            <circle cx="4.5" cy="18" r="1.5" fill="var(--bg-surface)" />
            <circle cx="17.5" cy="5.5" r="1.5" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'hline',
        label: 'Horizontal line',
        shortcut: 'Alt + H',
        section: 'LINES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="3.5" y1="12" x2="20.5" y2="12" />
            <circle cx="12" cy="12" r="1.8" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'hray',
        label: 'Horizontal ray',
        shortcut: 'Alt + J',
        section: 'LINES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="6.5" y1="12" x2="20.5" y2="12" />
            <circle cx="5.5" cy="12" r="1.8" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'vline',
        label: 'Vertical line',
        shortcut: 'Alt + V',
        section: 'LINES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="12" y1="3.5" x2="12" y2="20.5" />
            <circle cx="12" cy="12" r="1.8" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'crossline',
        label: 'Crossline',
        shortcut: 'Alt + C',
        section: 'LINES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="3.5" y1="12" x2="20.5" y2="12" />
            <line x1="12" y1="3.5" x2="12" y2="20.5" />
            <circle cx="12" cy="12" r="1.7" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'channel',
        label: 'Parallel channel',
        section: 'CHANNELS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="4.5" y1="14" x2="15" y2="4.5" />
            <line x1="9" y1="19.5" x2="19.5" y2="10" />
            <circle cx="5.8" cy="12.8" r="1.4" fill="var(--bg-surface)" />
            <circle cx="14" cy="5.4" r="1.4" fill="var(--bg-surface)" />
            <circle cx="14.5" cy="14.6" r="1.4" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'flat_channel',
        label: 'Flat top/bottom',
        section: 'CHANNELS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="4.5" y1="7" x2="19.5" y2="7" />
            <line x1="4.5" y1="18" x2="19.5" y2="12" />
            <circle cx="5.2" cy="7" r="1.4" fill="var(--bg-surface)" />
            <circle cx="18.8" cy="7" r="1.4" fill="var(--bg-surface)" />
            <circle cx="5.2" cy="17.7" r="1.4" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'disjoint_channel',
        label: 'Disjoint channel',
        section: 'CHANNELS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="4.5" y1="11" x2="19.5" y2="5.5" />
            <line x1="4.5" y1="14" x2="19.5" y2="19" />
            <circle cx="5.2" cy="10.7" r="1.4" fill="var(--bg-surface)" />
            <circle cx="18.8" cy="5.7" r="1.4" fill="var(--bg-surface)" />
            <circle cx="18.8" cy="18.7" r="1.4" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'pitchfork',
        label: 'Pitchfork',
        section: 'PITCHFORKS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="4.5" y1="19" x2="18" y2="5.5" />
            <line x1="8" y1="11" x2="15" y2="4.5" />
            <line x1="12" y1="17" x2="19.5" y2="9.5" />
            <line x1="8" y1="11" x2="12" y2="17" strokeDasharray="2 2" />
            <circle cx="4.5" cy="19" r="1.4" fill="var(--bg-surface)" />
            <circle cx="8" cy="11" r="1.4" fill="var(--bg-surface)" />
            <circle cx="12" cy="17" r="1.4" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
    ],
  },
  {
    id: 'fib',
    title: 'Fib & Gann Tools',
    defaultTool: 'fib',
    tools: [
      {
        id: 'fib',
        label: 'Fib retracement',
        shortcut: 'Alt + F',
        section: 'FIBONACCI',
        renderIcon: (c) => (
          <Tv28Icon className={c}>
            <g fill="currentColor" fillRule="nonzero">
              <path d="M3 5h22v-1h-22z" />
              <path d="M3 17h22v-1h-22z" />
              <path d="M3 11h19.5v-1h-19.5z" />
              <path d="M5.5 23h19.5v-1h-19.5z" />
              <path d="M3.5 24c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5zM24.5 12c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5z" />
            </g>
          </Tv28Icon>
        ),
      },
      {
        id: 'fib_ext',
        label: 'Trend-based fib extension',
        section: 'FIBONACCI',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <polyline points="4.5,18 11,8 15,13" />
            <line x1="12" y1="5.5" x2="20.5" y2="5.5" />
            <line x1="12" y1="9.5" x2="20.5" y2="9.5" />
            <line x1="12" y1="15" x2="20.5" y2="15" />
            <circle cx="4.5" cy="18" r="1.4" fill="var(--bg-surface)" />
            <circle cx="11" cy="8" r="1.4" fill="var(--bg-surface)" />
            <circle cx="15" cy="13" r="1.4" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
    ],
  },
  {
    id: 'patterns',
    title: 'Patterns',
    defaultTool: 'path',
    tools: [
      {
        id: 'path',
        label: 'XABCD Pattern / Path',
        section: 'PATTERNS',
        renderIcon: (c) => (
          <Tv28Icon className={c}>
            <g fill="currentColor" fillRule="nonzero">
              <path d="M20.449 8.505l2.103 9.112.974-.225-2.103-9.112zM13.943 14.011l7.631 4.856.537-.844-7.631-4.856zM14.379 11.716l4.812-3.609-.6-.8-4.812 3.609zM10.96 13.828l-4.721 6.744.819.573 4.721-6.744zM6.331 20.67l2.31-13.088-.985-.174-2.31 13.088zM9.041 7.454l1.995 3.492.868-.496-1.995-3.492z" />
              <path d="M8.5 7c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5zM5.5 24c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5zM12.5 14c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5zM20.5 8c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5zM23.5 21c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5zm0 1c-1.381 0-2.5-1.119-2.5-2.5s1.119-2.5 2.5-2.5 2.5 1.119 2.5 2.5-1.119 2.5-2.5 2.5z" />
            </g>
          </Tv28Icon>
        ),
      },
      {
        id: 'triangle',
        label: 'Triangle pattern',
        section: 'PATTERNS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <polygon points="12,4.8 19.5,18.5 4.5,18.5" />
            <circle cx="12" cy="4.8" r="1.5" fill="var(--bg-surface)" />
            <circle cx="19.5" cy="18.5" r="1.5" fill="var(--bg-surface)" />
            <circle cx="4.5" cy="18.5" r="1.5" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
    ],
  },
  {
    id: 'forecast',
    title: 'Prediction & Measurement',
    defaultTool: 'long_pos',
    tools: [
      {
        id: 'long_pos',
        label: 'Long position',
        section: 'PROJECTION',
        renderIcon: (c) => (
          <Tv28Icon className={c}>
            <path
              fill="currentColor"
              d="M5.5 20c1.2 0 2.22.86 2.45 2H25v1H7.95a2.5 2.5 0 1 1-2.45-3m0 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M25 18H5v-1h20zm-11-4h3v1h-4V9h1zM5.5 4c1.2 0 2.22.86 2.45 2H25v1H7.95A2.5 2.5 0 1 1 5.5 4m0 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
            />
          </Tv28Icon>
        ),
      },
      {
        id: 'short_pos',
        label: 'Short position',
        section: 'PROJECTION',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="7.5" y1="6.2" x2="19.5" y2="6.2" />
            <line x1="5.5" y1="10.2" x2="19.5" y2="10.2" />
            <line x1="7.5" y1="18.2" x2="19.5" y2="18.2" />
            <path d="M13.8 12.2c-1.5-.3-2.3.4-1.4 1.3.9.8.2 2-1.5 1.8" />
            <circle cx="5.7" cy="6.2" r="1.6" fill="var(--bg-surface)" />
            <circle cx="5.7" cy="18.2" r="1.6" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'price_range',
        label: 'Price range',
        section: 'MEASUREMENT',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <rect x="5" y="5" width="14" height="14" rx="1" strokeDasharray="2 2" />
            <path d="M12 7.5v9M9.5 10l2.5-2.5 2.5 2.5M9.5 14l2.5 2.5 2.5-2.5" />
          </SvgIcon>
        ),
      },
      {
        id: 'date_range',
        label: 'Date range',
        section: 'MEASUREMENT',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <rect x="5" y="5" width="14" height="14" rx="1" strokeDasharray="2 2" />
            <path d="M7.5 12h9M10 9.5L7.5 12 10 14.5M14 9.5l2.5 2.5-2.5 2.5" />
          </SvgIcon>
        ),
      },
    ],
  },
  {
    id: 'shapes',
    title: 'Brushes & Geometric Shapes',
    defaultTool: 'brush',
    tools: [
      {
        id: 'brush',
        label: 'Brush',
        section: 'BRUSHES',
        renderIcon: (c) => (
          <Tv28Icon className={c}>
            <g fill="currentColor" fillRule="nonzero">
              <path d="M1.789 23l.859-.854.221-.228c.18-.19.38-.409.597-.655.619-.704 1.238-1.478 1.815-2.298.982-1.396 1.738-2.776 2.177-4.081 1.234-3.667 5.957-4.716 8.923-1.263 3.251 3.785-.037 9.38-5.379 9.38h-9.211zm9.211-1c4.544 0 7.272-4.642 4.621-7.728-2.45-2.853-6.225-2.015-7.216.931-.474 1.408-1.273 2.869-2.307 4.337-.599.852-1.241 1.653-1.882 2.383l-.068.078h6.853z" />
              <path d="M18.182 6.002l-1.419 1.286c-1.031.935-1.075 2.501-.096 3.48l1.877 1.877c.976.976 2.553.954 3.513-.045l5.65-5.874-.721-.693-5.65 5.874c-.574.596-1.507.609-2.086.031l-1.877-1.877c-.574-.574-.548-1.48.061-2.032l1.419-1.286-.672-.741z" />
            </g>
          </Tv28Icon>
        ),
      },
      {
        id: 'highlighter',
        label: 'Highlighter',
        section: 'BRUSHES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <path d="M15 4.5l4.5 4.5-8.5 8.5H6.5V13L15 4.5z" />
            <line x1="4.5" y1="19.5" x2="18.5" y2="19.5" strokeWidth="2" />
          </SvgIcon>
        ),
      },
      {
        id: 'rect',
        label: 'Rectangle',
        section: 'SHAPES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <rect x="4.5" y="6.5" width="15" height="11" rx="0.8" />
            <circle cx="4.5" cy="6.5" r="1.4" fill="var(--bg-surface)" />
            <circle cx="19.5" cy="17.5" r="1.4" fill="var(--bg-surface)" />
          </SvgIcon>
        ),
      },
      {
        id: 'ellipse',
        label: 'Circle / Ellipse',
        section: 'SHAPES',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <ellipse cx="12" cy="12" rx="7.8" ry="5.8" />
          </SvgIcon>
        ),
      },
      {
        id: 'arrow_line',
        label: 'Arrow',
        section: 'ARROWS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <line x1="5.5" y1="18.5" x2="18.5" y2="5.5" />
            <polyline points="12.5,5.5 18.5,5.5 18.5,11.5" />
          </SvgIcon>
        ),
      },
    ],
  },
  {
    id: 'annotations',
    title: 'Text',
    defaultTool: 'text',
    tools: [
      {
        id: 'text',
        label: 'Text',
        section: 'ANNOTATIONS',
        renderIcon: (c) => (
          <Tv28Icon className={c}>
            <path
              fill="currentColor"
              d="M8 6.5c0-.28.22-.5.5-.5H14v16h-2v1h5v-1h-2V6h5.5c.28 0 .5.22.5.5V9h1V6.5c0-.83-.67-1.5-1.5-1.5h-12C7.67 5 7 5.67 7 6.5V9h1V6.5Z"
            />
          </Tv28Icon>
        ),
      },
      {
        id: 'callout',
        label: 'Callout',
        section: 'ANNOTATIONS',
        renderIcon: (c) => (
          <SvgIcon className={c}>
            <path d="M5 5.5h14v9.5h-8l-3.8 3.8V15H5V5.5z" />
          </SvgIcon>
        ),
      },
    ],
  },
  {
    id: 'icons',
    title: 'Icons & Labels',
    defaultTool: 'price_label',
    tools: [
      {
        id: 'price_label',
        label: 'Price label / Marker',
        section: 'ICONS & LABELS',
        renderIcon: (c) => (
          <Tv28Icon className={c}>
            <path
              fill="currentColor"
              d="M4.05 14a9.95 9.95 0 1 1 19.9 0 9.95 9.95 0 0 1-19.9 0ZM14 3a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm-3 13.03a.5.5 0 0 1 .64.3 2.5 2.5 0 0 0 4.72 0 .5.5 0 0 1 .94.34 3.5 3.5 0 0 1-6.6 0 .5.5 0 0 1 .3-.64Zm.5-4.53a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm5 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"
            />
          </Tv28Icon>
        ),
      },
    ],
  },
];

export const MEASURE_TOOL: ToolDefinition = {
  id: 'measure',
  label: 'Measure',
  renderIcon: (c) => (
    <Tv28Icon className={c}>
      <path
        fill="currentColor"
        d="M2 9.75a1.5 1.5 0 0 0-1.5 1.5v5.5a1.5 1.5 0 0 0 1.5 1.5h24a1.5 1.5 0 0 0 1.5-1.5v-5.5a1.5 1.5 0 0 0-1.5-1.5zm0 1h3v2.5h1v-2.5h3.25v3.9h1v-3.9h3.25v2.5h1v-2.5h3.25v3.9h1v-3.9H22v2.5h1v-2.5h3a.5.5 0 0 1 .5.5v5.5a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5v-5.5a.5.5 0 0 1 .5-.5z"
        transform="rotate(-45 14 14)"
      />
    </Tv28Icon>
  ),
};

export const ZOOM_TOOL: ToolDefinition = {
  id: 'zoom_in',
  label: 'Zoom In (Drag Box)',
  renderIcon: (c) => (
    <Tv28Icon className={c}>
      <g fill="currentColor">
        <path d="M17.646 18.354l4 4 .708-.708-4-4z" />
        <path d="M12.5 21a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17zm0-1a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z" />
        <path d="M9 13h7v-1H9z" />
        <path d="M13 16V9h-1v7z" />
      </g>
    </Tv28Icon>
  ),
};

export const ALL_TOOLS_MAP: Record<DrawingTool, ToolDefinition> = [
  ...TOOL_GROUPS.flatMap((g) => g.tools),
  MEASURE_TOOL,
  ZOOM_TOOL,
].reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {} as Record<DrawingTool, ToolDefinition>);

export function findGroupForTool(tool: DrawingTool): ToolGroup | undefined {
  return TOOL_GROUPS.find((g) => g.tools.some((t) => t.id === tool));
}
