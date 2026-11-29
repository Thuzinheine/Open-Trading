import React from 'react';

interface IconProps {
  className?: string;
}

/* =========================================================================
 * TOP TOOLBAR OFFICIAL TRADINGVIEW 28x28 / 18x18 SVGs
 * ========================================================================= */

/** Tiny two-candlestick icon inside the TopBar Symbol Pill (18x18 official) */
export const TwoCandlesPillIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M6 5h1a1 1 0 0 1 1 1v7a1 1 0 0 1-.897.995L7 14H6v2H5v-2H4l-.103-.005a1 1 0 0 1-.892-.893L3 13V6a1 1 0 0 1 1-1h1V3h1zm7 1h1a1 1 0 0 1 1 1v5l-.005.102a1 1 0 0 1-.893.893L14 13h-1v2h-1v-2h-1l-.102-.005a1 1 0 0 1-.893-.893L10 12V7a1 1 0 0 1 1-1h1V4h1zm-9 7h3V6H4zm7-1h3V7h-3z"
    />
  </svg>
);

/** TopBar Compare / Add Symbol Circle-Plus (28x28 official) */
export const CompareCirclePlusIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M13.5 6a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM4 14.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"
    />
    <path fill="currentColor" d="M9 14h4v-4h1v4h4v1h-4v4h-1v-4H9v-1z" />
  </svg>
);

/** TopBar Small Dropdown Chevron (16x8 official, rendered at 8x4 / 10x5) */
export const TvChevronDownIcon: React.FC<IconProps> = ({ className = 'w-[9px] h-[5px]' }) => (
  <svg viewBox="0 0 16 8" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M0 1.475l7.396 6.04.596.485.593-.49L16 1.39 14.807 0 7.393 6.122 8.58 6.12 1.186.08z"
    />
  </svg>
);

/** TopBar Hollow Candles Chart Style Icon (28x28 official) */
export const HollowCandlesIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17 11v6h3v-6h-3zm-.5-1h4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5z" />
    <path d="M18 7h1v3.5h-1zm0 10.5h1V21h-1z" />
    <path d="M9 8v12h3V8H9zm-.5-1h4a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-13a.5.5 0 0 1 .5-.5z" />
    <path d="M10 4h1v3.5h-1zm0 16.5h1V24h-1z" />
  </svg>
);

/** TopBar Indicators Icon (28x28 official) */
export const IndicatorsChartIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path stroke="currentColor" d="M6 12l4.8-4.8a1 1 0 0 1 1.4 0l2.7 2.7a1 1 0 0 0 1.3.1L23 5" />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M19 12a1 1 0 0 0-1 1v4h-3v-1a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v2H7a1 1 0 0 0-1 1v4h17V13a1 1 0 0 0-1-1h-3zm0 10h3v-9h-3v9zm-1 0v-4h-3v4h3zm-4-4.5V22h-3v-6h3v1.5zM10 22v-3H7v3h3z"
    />
  </svg>
);

/** TopBar Alert Alarm Clock + Sparkle Icon (28x28 official) */
export const AlertClockSparkleIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M19.215 15.2a.304.304 0 0 1 .57 0l.6 1.617c.308.833.965 1.49 1.798 1.798l1.618.6a.304.304 0 0 1 0 .57l-1.618.6-.155.061c-.76.33-1.354.956-1.643 1.737l-.51 1.373-.09.245a.304.304 0 0 1-.549.047l-.021-.047-.091-.245-.509-1.373a3.04 3.04 0 0 0-1.643-1.737l-.155-.061-1.618-.6a.304.304 0 0 1 0-.57l1.618-.6a3.04 3.04 0 0 0 1.798-1.798zM14.463 5.011A9 9 0 0 1 23 14h-1a8 8 0 1 0-8 8v1l-.463-.012A9 9 0 0 1 14 5zM19.5 17.298a4.04 4.04 0 0 1-2.202 2.202 4.04 4.04 0 0 1 2.202 2.201 4.04 4.04 0 0 1 2.201-2.201 4.04 4.04 0 0 1-2.201-2.202M15 15.002h-4v-1h3v-5h1zM8.643 3.68 3.734 8.997l-.367-.339L3 8.32l4.91-5.317zm16.355 4.64-.368.338-.367.34L19.36 3.68l.735-.678z"
    />
  </svg>
);

/** TopBar Replay Double Hollow Left Chevrons Icon (28x28 official) */
export const ReplayChevronsIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path fill="none" stroke="currentColor" d="M13.5 20V9l-6 5.5 6 5.5zM21.5 20V9l-6 5.5 6 5.5z" />
  </svg>
);

/** TopBar Undo Curved Arrow (28x28 official) */
export const UndoTvIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M8.707 13l2.647 2.646-.707.708L6.792 12.5l3.853-3.854.708.708L8.707 12H14.5a5.5 5.5 0 0 1 5.5 5.5V19h-1v-1.5a4.5 4.5 0 0 0-4.5-4.5H8.707z"
    />
  </svg>
);

/** TopBar Redo Curved Arrow (28x28 official) */
export const RedoTvIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M18.293 13l-2.647 2.646.707.708 3.854-3.854-3.854-3.854-.707.708L18.293 12H12.5A5.5 5.5 0 0 0 7 17.5V19h1v-1.5a4.5 4.5 0 0 1 4.5-4.5h5.793z"
    />
  </svg>
);

/** TopBar Single Pane Layout Icon (21x19 official) */
export const LayoutPaneIcon: React.FC<IconProps> = ({ className = 'w-[20px] h-[18px]' }) => (
  <svg viewBox="-1 -1 21 19" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M2.5 1C1.67 1 1 1.67 1 2.5v12c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5h-14ZM0 2.5A2.5 2.5 0 0 1 2.5 0h14A2.5 2.5 0 0 1 19 2.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 0 14.5v-12Z"
    />
  </svg>
);

/** TopBar Quick Search Magnifying Glass + Lightning Bolt (28x28 official) */
export const QuickSearchBoltIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17 4v4h2a1 1 0 0 1 .83 1.55l-4 6A1 1 0 0 1 14 15v-4h-2a1 1 0 0 1-.83-1.55l4-6A1 1 0 0 1 17 4m-2 11 4-6h-3V4l-4 6h3z" />
    <path d="M5 13.5a7.5 7.5 0 0 1 6-7.35v1.02A6.5 6.5 0 1 0 18.98 13h1l.02.5a7.47 7.47 0 0 1-1.85 4.94L23 23.29l-.71.7-4.85-4.84A7.5 7.5 0 0 1 5 13.5" />
  </svg>
);

/** TradingView Hexagon Nut Settings Icon (28x28 official) */
export const HexSettingsIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="currentColor" className={className} aria-hidden="true">
    <path fillRule="evenodd" d="M18 14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-1 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path
      fillRule="evenodd"
      d="M8.5 5h11l5 9-5 9h-11l-5-9 5-9Zm-3.86 9L9.1 6h9.82l4.45 8-4.45 8H9.1l-4.45-8Z"
    />
  </svg>
);

/** TradingView 4-Corner Brackets Fullscreen / Expand Icon (28x28 official) */
export const CornerFullscreenIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M7 18.5A2.5 2.5 0 0 0 9.5 21H12v1H9.5A3.5 3.5 0 0 1 6 18.5V16h1zm15 0a3.5 3.5 0 0 1-3.5 3.5H16v-1h2.5a2.5 2.5 0 0 0 2.5-2.5V16h1zM12 7H9.5A2.5 2.5 0 0 0 7 9.5V12H6V9.5A3.5 3.5 0 0 1 9.5 6H12zm6.5-1A3.5 3.5 0 0 1 22 9.5V12h-1V9.5A2.5 2.5 0 0 0 18.5 7H16V6z"
    />
  </svg>
);

/** TopBar Snapshot Camera Icon (28x28 official) */
export const CameraTvIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.118 6a.5.5 0 0 0-.447.276L9.809 8H5.5A1.5 1.5 0 0 0 4 9.5v10A1.5 1.5 0 0 0 5.5 21h16a1.5 1.5 0 0 0 1.5-1.5v-10A1.5 1.5 0 0 0 21.5 8h-4.309l-.862-1.724A.5.5 0 0 0 15.882 6h-4.764zm-1.342-.17A1.5 1.5 0 0 1 11.118 5h4.764a1.5 1.5 0 0 1 1.342.83L17.809 7H21.5A2.5 2.5 0 0 1 24 9.5v10a2.5 2.5 0 0 1-2.5 2.5h-16A2.5 2.5 0 0 1 3 19.5v-10A2.5 2.5 0 0 1 5.5 7h3.691l.585-1.17z"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm0 1a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z"
    />
  </svg>
);

/** TopBar Publish Idea Lightbulb+ Icon (28x28 official) */
export const PublishIdeaIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M13.502 3c4.683 0 8.5 3.704 8.5 8.3 0 2.595-1.088 4.93-3.002 6.459V21h-2v3h-7v-3H8v-3.186c-1.824-1.555-3-4-3-6.514C5 6.704 8.819 3 13.502 3M11 23h5v-2h-5zm-2-3h9v-2H9zm4.502-16C9.347 4 6 7.28 6 11.3c0 2.194 1.024 4.333 2.593 5.7h9.75c1.684-1.33 2.66-3.379 2.66-5.7 0-4.02-3.346-7.3-7.501-7.3M14 10.5h3.5v1H14V15h-1v-3.5H9.5v-1H13V7h1z"
    />
  </svg>
);

/* =========================================================================
 * LEFT DRAWING TOOLBAR OFFICIAL TRADINGVIEW 28x28 SVGs
 * ========================================================================= */

/** Left Toolbar Flyout Right-Pointing Arrow (10x16 official) */
export const FlyoutArrowIcon: React.FC<IconProps> = ({ className = 'w-[4px] h-[7px]' }) => (
  <svg viewBox="0 0 10 16" fill="currentColor" className={className} aria-hidden="true">
    <path d="M.6 1.4l1.4-1.4 8 8-8 8-1.4-1.4 6.389-6.532-6.389-6.668z" />
  </svg>
);

/** Left Toolbar |✦| AI Range / Pattern Tool Icon (28x28 official) */
export const SparkleBarsIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M3 24H2V4H3V24ZM26 24H25V4H26V24ZM13.6191 8.26465C13.75 7.91161 14.25 7.91161 14.3809 8.26465L15.1797 10.4229C15.5907 11.5336 16.4664 12.4093 17.5771 12.8203L19.7354 13.6191C20.0884 13.75 20.0884 14.25 19.7354 14.3809L19.4082 14.501L17.5771 15.1797L17.3711 15.2617C16.3582 15.7007 15.565 16.5359 15.1797 17.5771L14.501 19.4082L14.3809 19.7354L14.3516 19.7969C14.1993 20.0674 13.8007 20.0674 13.6484 19.7969L13.6191 19.7354L12.8203 17.5771C12.435 16.5359 11.6418 15.7007 10.6289 15.2617L10.4229 15.1797L8.26465 14.3809C7.91161 14.25 7.91161 13.75 8.26465 13.6191L10.4229 12.8203C11.5336 12.4093 12.4093 11.5336 12.8203 10.4229L13.6191 8.26465ZM13.7588 10.7705C13.2465 12.1549 12.1549 13.2465 10.7705 13.7588L10.1182 14L10.7705 14.2412C12.1549 14.7535 13.2465 15.8451 13.7588 17.2295L14 17.8809L14.2412 17.2295C14.7535 15.8451 15.8451 14.7535 17.2295 14.2412L17.8809 14L17.2295 13.7588C15.8451 13.2465 14.7535 12.1549 14.2412 10.7705L14 10.1182L13.7588 10.7705Z"
    />
  </svg>
);

/** Left Toolbar Zoom In Magnifying Glass (28x28 official) */
export const ZoomInTvIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.646 18.354l4 4 .708-.708-4-4z" />
    <path d="M12.5 21a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17zm0-1a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z" />
    <path d="M9 13h7v-1H9z" />
    <path d="M13 16V9h-1v7z" />
  </svg>
);

/** Left Toolbar Weak Magnet (28x28 official) */
export const MagnetTvIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <g fill="currentColor" fillRule="evenodd">
      <path
        fillRule="nonzero"
        d="M14 10a2 2 0 0 0-2 2v11H6V12c0-4.416 3.584-8 8-8s8 3.584 8 8v11h-6V12a2 2 0 0 0-2-2zm-3 2a3 3 0 0 1 6 0v10h4V12c0-3.864-3.136-7-7-7s-7 3.136-7 7v10h4V12z"
      />
      <path d="M6.5 18h5v1h-5zm10 0h5v1h-5z" />
    </g>
  </svg>
);

/** Left Toolbar Strong Magnet (28x28 with magnetic waves) */
export const StrongMagnetTvIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <g fill="currentColor" fillRule="evenodd">
      <path
        fillRule="nonzero"
        d="M14 9a2 2 0 0 0-2 2v8H6v-8c0-4.416 3.584-8 8-8s8 3.584 8 8v8h-6v-8a2 2 0 0 0-2-2zm-3 2a3 3 0 0 1 6 0v7h4v-7c0-3.864-3.136-7-7-7s-7 3.136-7 7v7h4v-7z"
      />
      <path d="M6.5 15h5v1h-5zm10 0h5v1h-5z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        d="M9 21c-.9.9.9 1.8 0 2.8M19 21c.9.9-.9 1.8 0 2.8"
      />
    </g>
  </svg>
);

/** Left Toolbar Stay in Drawing Mode (28x28 official) */
export const StayInDrawingIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M17.27 4.56a2.5 2.5 0 0 0-3.54 0l-.58.59-9 9-1 1-.15.14V20h4.7l.15-.15 1-1 9-9 .59-.58a2.5 2.5 0 0 0 0-3.54l-1.17-1.17Zm-2.83.7a1.5 1.5 0 0 1 2.12 0l1.17 1.18a1.5 1.5 0 0 1 0 2.12l-.23.23-3.3-3.29.24-.23Zm-.94.95 3.3 3.29-8.3 8.3-3.3-3.3 8.3-8.3Zm-9 9 3.3 3.29-.5.5H4v-3.3l.5-.5Zm16.5.29a1.5 1.5 0 0 0-3 0V18h4.5c.83 0 1.5.67 1.5 1.5v4c0 .83-.67 1.5-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5v-4c0-.83.67-1.5 1.5-1.5h.5v-2.5a2.5 2.5 0 0 1 5 0v.5h-1v-.5ZM16.5 19a.5.5 0 0 0-.5.5v4c0 .28.22.5.5.5h6a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 0-.5-.5h-6Zm2.5 4v-2h1v2h-1Z"
    />
  </svg>
);

/** Left Toolbar Lock All Drawings Padlock (28x28 official) */
export const PadlockTvIcon: React.FC<IconProps & { locked?: boolean }> = ({
  className = 'w-[28px] h-[28px]',
  locked = false,
}) =>
  locked ? (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M14 4a4 4 0 0 1 4 4v3h1.5A2.5 2.5 0 0 1 22 13.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 6 20.5v-7A2.5 2.5 0 0 1 8.5 11H10V8a4 4 0 0 1 4-4Zm0 1a3 3 0 0 0-3 3v3h6V8a3 3 0 0 0-3-3Zm-5.5 7A1.5 1.5 0 0 0 7 13.5v7A1.5 1.5 0 0 0 8.5 22h11a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5h-11Zm5.5 3a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1Z"
      />
    </svg>
  ) : (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M9.877 3.607a3.997 3.997 0 0 1 5.508 1.27l.026.043-.848.53-.01-.017-.005.004a2.998 2.998 0 0 0-5.474 2.226 3 3 0 0 0 .302.79l.08.133L10.964 11H19.5l.256.012A2.5 2.5 0 0 1 22 13.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 6 20.5v-7a2.5 2.5 0 0 1 2.244-2.488L8.5 11h1.27L8.612 9.15a4 4 0 0 1-.58-1.645 4 4 0 0 1 1.845-3.898M8.5 12A1.5 1.5 0 0 0 7 13.5v7A1.5 1.5 0 0 0 8.5 22h11a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5zm5.5 3a1 1 0 0 1 1 1v2a1 1 0 0 1-2 0v-2a1 1 0 0 1 1-1"
      />
    </svg>
  );

/** Left Toolbar Hide All Drawings Eye + Paintbrush (28x28 official) */
export const EyeBrushIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M5 10.76l-.41-.72-.03-.04.03-.04a15 15 0 012.09-2.9c1.47-1.6 3.6-3.12 6.32-3.12 2.73 0 4.85 1.53 6.33 3.12a15.01 15.01 0 012.08 2.9l.03.04-.03.04a15 15 0 01-2.09 2.9c-1.47 1.6-3.6 3.12-6.32 3.12-2.73 0-4.85-1.53-6.33-3.12a15 15 0 01-1.66-2.18zm17.45-.98L22 10l.45.22-.01.02a5.04 5.04 0 01-.15.28 16.01 16.01 0 01-2.23 3.1c-1.56 1.69-3.94 3.44-7.06 3.44-3.12 0-5.5-1.75-7.06-3.44a16 16 0 01-2.38-3.38v-.02h-.01L4 10l-.45-.22.01-.02a5.4 5.4 0 01.15-.28 16 16 0 012.23-3.1C7.5 4.69 9.88 2.94 13 2.94c3.12 0 5.5 1.75 7.06 3.44a16.01 16.01 0 012.38 3.38v.02h.01zM22 10l.45-.22.1.22-.1.22L22 10zM3.55 9.78L4 10l-.45.22-.1-.22.1-.22zm6.8.22A2.6 2.6 0 0113 7.44 2.6 2.6 0 0115.65 10 2.6 2.6 0 0113 12.56 2.6 2.6 0 0110.35 10zM13 6.44A3.6 3.6 0 009.35 10 3.6 3.6 0 0013 13.56c2 0 3.65-1.58 3.65-3.56A3.6 3.6 0 0013 6.44zm7.85 12l.8-.8.7.71-.79.8a.5.5 0 000 .7l.59.59c.2.2.5.2.7 0l1.8-1.8.7.71-1.79 1.8a1.5 1.5 0 01-2.12 0l-.59-.59a1.5 1.5 0 010-2.12zM16.5 21.5l-.35-.35a.5.5 0 00-.07.07l-1 1.5-1 1.5a.5.5 0 00.42.78h4a2.5 2.5 0 001.73-.77A2.5 2.5 0 0021 22.5a2.5 2.5 0 00-.77-1.73A2.5 2.5 0 0018.5 20a3.1 3.1 0 00-1.65.58 5.28 5.28 0 00-.69.55v.01h-.01l.35.36zm.39.32l-.97 1.46-.49.72h3.07c.34 0 .72-.17 1.02-.48.3-.3.48-.68.48-1.02 0-.34-.17-.72-.48-1.02-.3-.3-.68-.48-1.02-.48-.35 0-.75.18-1.1.42a4.27 4.27 0 00-.51.4z"
    />
  </svg>
);

/** Left Toolbar Minimal Trash Icon (28x28 official) */
export const TrashMinimalIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M18 7h5v1h-2.01l-1.33 14.64a1.5 1.5 0 0 1-1.5 1.36H9.84a1.5 1.5 0 0 1-1.49-1.36L7.01 8H5V7h5V6c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v1Zm-6-2a1 1 0 0 0-1 1v1h6V6a1 1 0 0 0-1-1h-4ZM8.02 8l1.32 14.54a.5.5 0 0 0 .5.46h8.33a.5.5 0 0 0 .5-.46L19.99 8H8.02Z"
    />
  </svg>
);

/* =========================================================================
 * CHART CONTROLS, FLOATING NAV BAR & WATCHLIST HEADER OFFICIAL SVGs
 * ========================================================================= */

/** Chart Bottom Bar "Go to Date" Calendar-Arrow (28x28 official) */
export const GoToDateTvIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M11 4h-1v2H7.5A2.5 2.5 0 0 0 5 8.5V13h1v-2h16v8.5c0 .83-.67 1.5-1.5 1.5H14v1h6.5a2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 20.5 6H18V4h-1v2h-6V4Zm6 4V7h-6v1h-1V7H7.5C6.67 7 6 7.67 6 8.5V10h16V8.5c0-.83-.67-1.5-1.5-1.5H18v1h-1Zm-5.15 10.15-3.5-3.5-.7.7L10.29 18H4v1h6.3l-2.65 2.65.7.7 3.5-3.5.36-.35-.36-.35Z"
    />
  </svg>
);

/** Chart Floating Nav: Zoom Out (18x18 official) */
export const NavZoomOutIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 18 18" className={className} aria-hidden="true">
    <path fill="currentColor" d="M14 10H4V8.5h10V10Z" />
  </svg>
);

/** Chart Floating Nav: Zoom In (18x18 official) */
export const NavZoomInIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 18 18" className={className} aria-hidden="true">
    <path fill="currentColor" d="M14 9.75H9.75V14h-1.5V9.75H4v-1.5h4.25V4h1.5v4.25H14v1.5Z" />
  </svg>
);

/** Chart Floating Nav: Scroll Right / Left Chevron (18x18 official) */
export const NavScrollChevronIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 18 18" className={className} aria-hidden="true">
    <path fill="currentColor" d="M7.83 3.92 12.28 9l-4.45 5.08-1.13-1L10.29 9l-3.6-4.09 1.14-.99Z" />
  </svg>
);

/** Chart Floating Nav: Reset Chart View (18x18 official) */
export const NavResetViewIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 18 18" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M10 6.38V8L6 5.5 10 3v1.85A5.25 5.25 0 1 1 3.75 10a.75.75 0 0 1 1.5 0A3.75 3.75 0 1 0 10 6.38Z"
    />
  </svg>
);

/** Chart Floating Nav: Scroll to Most Recent Bar (18x18 official) */
export const NavScrollRecentIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 18 18" className={className} aria-hidden="true">
    <path fill="currentColor" d="M7.45 3.5 12.48 9l-5.03 5.49 1.1 1.01L14.52 9 8.55 2.49 7.45 3.5Z" />
    <path fill="currentColor" d="m3.93 5.99 2.58 3-2.58 3.02 1.14.98 3.42-4-3.42-3.98L3.93 6Z" />
  </svg>
);

/** Three Hollow Dots More Icon (18x18 official) */
export const MoreDotsTvIcon: React.FC<IconProps> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg viewBox="0 0 18 18" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M3 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm0 1a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm6-1a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm0 1a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm7-2a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm1 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"
    />
  </svg>
);

/** Watchlist Header Add Symbol Plus (28x28 official) */
export const PlusTvIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path fill="currentColor" d="M7 13h7V6h1v7h7v1h-7v7h-1v-7H7v-1z" />
  </svg>
);

/** Watchlist Details Header: Metrics 4-Squares Icon (28x28 official) */
export const DetailsMetricsIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M7 6h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1ZM5 7c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Zm12-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm-2 1c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V7Zm-4 9H7a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1Zm-4-1a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H7Zm10 1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Zm-2 1c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-4Z"
    />
  </svg>
);

/** Watchlist Details Header: Add Note Icon (28x28 official) */
export const DetailsAddNoteIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M15 6H7.5C6.67 6 6 6.67 6 7.5v13c0 .83.67 1.5 1.5 1.5h13c.83 0 1.5-.67 1.5-1.5V16h1v4.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 5 20.5v-13A2.5 2.5 0 0 1 7.5 5H15v1Z"
    />
    <path
      fill="currentColor"
      d="M22.41 5.7a2 2 0 0 0-2.82 0L11 14.3V18h3.7l8.6-8.59a2 2 0 0 0 0-2.82l-.89-.88Zm-2.12.71a1 1 0 0 1 1.42 0l.88.88a1 1 0 0 1 0 1.42l-.59.58L19.7 7l.6-.59Zm1 3.59-7 7H12v-2.3l7-7 2.3 2.3Z"
    />
  </svg>
);

/** Chart Legend Hover Flag Icon (12x12 official) */
export const LegendFlagTvIcon: React.FC<IconProps> = ({ className = 'w-[12px] h-[12px]' }) => (
  <svg viewBox="0 0 12 12" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M11.57 0H1a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10.57a.5.5 0 0 0 .41-.78l-3.3-4.94a.5.5 0 0 1 0-.56l3.3-4.94a.5.5 0 0 0-.41-.78z"
    />
  </svg>
);

/* =========================================================================
 * WATCHLIST "Main v" DROPDOWN MENU OFFICIAL TRADINGVIEW 28x28 SVGs
 * ========================================================================= */

/** Watchlist Menu: Copy link... (28x28 thin chain link) */
export const MenuCopyLinkIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      d="M11.6 16.4l4.8-4.8M15.2 17.8l-1.9 1.9a3.5 3.5 0 0 1-4.95-4.95l1.9-1.9M12.8 10.2l1.9-1.9a3.5 3.5 0 1 1 4.95 4.95l-1.9 1.9"
    />
  </svg>
);

/** Watchlist Menu: Add alert on the list... (28x28 alarm clock + plus) */
export const MenuAddAlertIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M8.64 4.18 4.4 8.78l-.74-.68L7.9 3.5l.74.68ZM24.34 8.1l-.74.68-4.24-4.6.74-.68 4.24 4.6ZM14 9v6h-4v-1h3V9h1Z"
    />
    <path
      fill="currentColor"
      d="M14 6a8.5 8.5 0 0 1 8.48 8h-1A7.5 7.5 0 1 0 14 22v1a8.5 8.5 0 1 1 0-17Z"
    />
    <path fill="currentColor" d="M19 16v3h-3v1h3v3h1v-3h3v-1h-3v-3h-1Z" />
  </svg>
);

/** Watchlist Menu: Make a copy... (28x28 two overlapping squares) */
export const MenuMakeCopyIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11 6.5A1.5 1.5 0 0 1 12.5 5h8A1.5 1.5 0 0 1 22 6.5v8a1.5 1.5 0 0 1-1.5 1.5H18v4.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20.5v-9A1.5 1.5 0 0 1 7.5 10H11V6.5ZM12 10h4.5A1.5 1.5 0 0 1 18 11.5V15h2.5a.5.5 0 0 0 .5-.5v-8a.5.5 0 0 0-.5-.5h-8a.5.5 0 0 0-.5.5V10Zm-4.5 1a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-9Z"
    />
  </svg>
);

/** Watchlist Menu: Rename (28x28 diagonal thin pencil) */
export const MenuRenamePencilIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M18.67 6.08a2 2 0 0 1 2.83 0l.42.42a2 2 0 0 1 0 2.83L11.24 20H7v-4.24L18.67 6.08Zm2.12.71a1 1 0 0 0-1.41 0l-1.44 1.44 2.83 2.83 1.44-1.44a1 1 0 0 0 0-1.41l-.42-.42Zm-1.73 3.98-2.83-2.83L8 16.17V19h2.83l8.23-8.23Z"
    />
  </svg>
);

/** Watchlist Menu: Add section (28x28 3 dashes above slim rounded bar) */
export const MenuAddSectionIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M5 10h4v1H5v-1Zm7 0h4v1h-4v-1Zm7 0h4v1h-4v-1Z"
    />
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.5 14h13a1.5 1.5 0 0 1 1.5 1.5v2a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 6 17.5v-2A1.5 1.5 0 0 1 7.5 14Zm0 1a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 0-.5-.5h-13Z"
    />
  </svg>
);

/** Watchlist Menu: Clear list (28x28 TradingView broom) */
export const MenuClearListBroomIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.2 5.3a1.1 1.1 0 0 1 1.55 1.55l-5.7 5.7-1.55-1.55 5.7-5.7ZM14.5 11l2.5 2.5-1.45 1.45-2.5-2.5L14.5 11ZM12.8 12.7c-2.6 1.5-5.3 3.2-6.8 5.3 1.7 1.8 4.4 3.5 7 4.5 1.5-2.1 2.7-4.8 3.6-7.6M8.5 19.8l2-2.3M10.7 21.1l1.8-2.6"
    />
  </svg>
);

/** Watchlist Menu: Create new list... (28x28 bookmark with lines + plus) */
export const MenuCreateListIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M8.5 6h11A1.5 1.5 0 0 1 21 7.5V15h-1V7.5a.5.5 0 0 0-.5-.5h-11a.5.5 0 0 0-.5.5v13.78l5.64-2.25.36-.15.36.15 2.14.85v1.08l-2.5-1-6.5 2.6a.5.5 0 0 1-.69-.46V7.5A1.5 1.5 0 0 1 8.5 6ZM11 10h6v1h-6v-1Zm0 3h6v1h-6v-1Z"
    />
    <path fill="currentColor" d="M20 16v3h-3v1h3v3h1v-3h3v-1h-3v-3h-1Z" />
  </svg>
);

/** Watchlist Menu: Upload list... (28x28 upward arrow from tray) */
export const MenuUploadListIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M14 5.79l4.35 4.36-.7.7L14.5 7.71V18h-1V7.71l-3.15 3.14-.7-.7L14 5.79ZM7 16v3.5c0 .83.67 1.5 1.5 1.5h11c.83 0 1.5-.67 1.5-1.5V16h1v3.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 6 19.5V16h1Z"
    />
  </svg>
);

/** Watchlist Menu: Open list... (28x28 thin folder) */
export const MenuOpenFolderIcon: React.FC<IconProps> = ({ className = 'w-[28px] h-[28px]' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M7.5 7A1.5 1.5 0 0 0 6 8.5v11A1.5 1.5 0 0 0 7.5 21h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 20.5 10h-6.1l-1.56-2.33A1.5 1.5 0 0 0 11.6 7H7.5ZM7 8.5a.5.5 0 0 1 .5-.5h4.1c.17 0 .32.08.41.22L13.86 11h6.64a.5.5 0 0 1 .5.5V13H7V8.5ZM7 14v5.5a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5V14H7Z"
    />
  </svg>
);

/** Watchlist Menu: Filled Star (16x16 official) */
export const MenuStarFilledIcon: React.FC<IconProps> = ({ className = 'w-[16px] h-[16px]' }) => (
  <svg viewBox="0 0 18 18" fill="currentColor" className={className} aria-hidden="true">
    <path d="M9 1.6l2.18 4.42 4.88.71-3.53 3.44.83 4.86L9 12.74l-4.36 2.29.83-4.86-3.53-3.44 4.88-.71L9 1.6Z" />
  </svg>
);

/* =========================================================================
 * FAR-RIGHT ICON RAIL OFFICIAL TRADINGVIEW 44x44 SVGs
 * ========================================================================= */

/** Right Rail: Watchlist Bookmark (44x44 official) */
export const WatchlistBookmarkIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M31 11a1 1 0 0 1 1 1v22l-10-4-10 4V12a1 1 0 0 1 1-1zM13 32.523l9-3.6 9 3.6V12H13zM28 23H16v-1h12zm0-6H16v-1h12z"
    />
  </svg>
);

/** Right Rail: Alerts Alarm Clock (44x44 official) */
export const RailAlertsIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M35 14.66 29.16 9l-.7.72 5.84 5.66.7-.72ZM9 14.66 14.84 9l.7.72-5.84 5.66-.7-.72ZM22 16v7h-5v1h6v-8h-1Z"
    />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M22 33a11 11 0 1 0 0-22 11 11 0 0 0 0 22Zm0-1a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
    />
  </svg>
);

/** Right Rail: Object Tree / Order Book Layers (44x44 official) */
export const RailObjectTreeIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M21.34 12.13a1 1 0 0 1 .98 0l10.41 5.93a1 1 0 0 1 0 1.73l-10.4 5.93a1 1 0 0 1-.99 0L10.78 19.8a1 1 0 0 1 0-1.75l10.56-5.92Zm.49.87-10.56 5.93 10.56 5.93 10.4-5.93L21.84 13ZM33.5 24.86l-11.66 6.8L10 25l.5-.87 11.33 6.38L32.99 24l.5.87Z"
    />
  </svg>
);

/** Right Rail: AI Copilot 4-Point Star (44x44 official) */
export const RailAiCopilotIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <path
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinejoin="round"
      d="m22 10.5-1.53 4.15a9.9 9.9 0 0 1-5.82 5.82L10.5 22l4.15 1.53c2.7 1 4.82 3.13 5.82 5.82L22 33.5l1.53-4.15c1-2.7 3.13-4.82 5.82-5.82L33.5 22l-4.15-1.53a9.9 9.9 0 0 1-5.82-5.82Z"
    />
  </svg>
);

/** Right Rail: Screener Radar Circle (44x44 official) */
export const RailScreenerIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M22 8a14 14 0 1 0 0 28 14 14 0 0 0 0-28ZM9 22a13 13 0 0 1 22.03-9.35L27.5 16.2a8 8 0 1 0 .68.73l3.55-3.55A13 13 0 1 1 9 22Zm17.79-5.1a7 7 0 1 0 .68.74l-3.62 3.6A2 2 0 0 1 22 24a2 2 0 1 1 1.25-3.56l3.54-3.54Z"
    />
  </svg>
);

/** Right Rail: Pine Screener (44x44 official) */
export const RailPineScreenerIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M28.834 23.009A6.5 6.5 0 0 1 35 29.5l-.007.334A6.5 6.5 0 0 1 28.5 36l-.334-.008a6.5 6.5 0 0 1-6.158-6.158L22 29.501A6.5 6.5 0 0 1 28.5 23zM28.5 24a5.502 5.502 0 0 0 0 11.001 5.5 5.5 0 0 0 4.226-9.02l-1.424 1.423a3.5 3.5 0 1 1-.706-.707l1.423-1.423A5.48 5.48 0 0 0 28.5 24m-14.454 2.293.404.296L10.486 32h10.942q.183.52.438 1H9.5a.502.502 0 0 1-.403-.796l4.545-6.207zm14.453.706a2.5 2.5 0 1 0 2.084 1.124l-1.873 1.874-.353-.353-.354-.355 1.874-1.874a2.5 2.5 0 0 0-1.378-.416M21.986 10a.5.5 0 0 1 .395.178l9.498 11.25a.5.5 0 0 1-.115.745l-.539.34a7.5 7.5 0 0 0-1.284-.373l.804-.507-8.726-10.334-8.113 10.678 5.552-1.949.064-.017a.5.5 0 0 1 .425.106l4.034 3.398q-.406.306-.767.663l-3.694-3.113-6.854 2.407a.501.501 0 0 1-.564-.775l9.499-12.5.077-.08a.5.5 0 0 1 .308-.117"
    />
  </svg>
);

/** Right Rail: Pine Editor (44x44 official) */
export const RailPineEditorIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M22.38 10.18a.5.5 0 0 0-.78.02l-9.5 12.5a.5.5 0 0 0 .57.77l6.85-2.4 5.72 4.81c.17.14.4.16.59.04l5.93-3.75a.5.5 0 0 0 .12-.74zm-8.47 11.8L22 11.3l8.73 10.33-5.14 3.25-5.65-4.76a.5.5 0 0 0-.5-.1z"
    />
    <path
      fill="currentColor"
      d="M13.64 26 9.1 32.2a.5.5 0 0 0 .4.8h25a.5.5 0 0 0 .4-.8L30.36 26l-.8.59 3.95 5.4H10.5l3.96-5.4z"
    />
  </svg>
);

/** Right Rail: Calendars (44x44 official) */
export const RailCalendarIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M15 11h2v4h-2v-4Zm-1 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1h8v-1a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1h1a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3h1v-1Zm4 2h8v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2h1a2 2 0 0 1 2 2v4H11v-4c0-1.1.9-2 2-2h1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2Zm-7 7v11c0 1.1.9 2 2 2h18a2 2 0 0 0 2-2V20H11Zm18-9h-2v4h2v-4Z"
    />
  </svg>
);

/** Right Rail: Community Feed RSS (44x44 official) */
export const RailCommunityIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 10c-.335 0-.669.008-1 .023v1.002c.331-.017.665-.025 1-.025 11.046 0 20 8.954 20 20 0 .335-.008.669-.025 1h1.002c.015-.331.023-.665.023-1 0-11.598-9.402-21-21-21Z"
    />
    <path
      fill="currentColor"
      d="M27 31c0 .336-.011.67-.033 1h-1.002c.023-.33.035-.664.035-1 0-7.732-6.268-14-14-14-.336 0-.67.012-1 .035v-1.002c.33-.022.664-.033 1-.033 8.284 0 15 6.716 15 15Z"
    />
    <path
      fill="currentColor"
      d="M21 31c0 .338-.019.672-.055 1h-1.007A8 8 0 0 0 11 23.062v-1.007A9 9 0 0 1 21 31Z"
    />
    <path
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15 30a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm-1 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
    />
  </svg>
);

/** Right Rail: Notifications Bell (44x44 official) */
export const RailNotificationsIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M22 10a9 9 0 0 1 9 9v4c0 1.105.988 1.959 1.855 2.643A3 3 0 0 1 31 31h-5a4 4 0 0 1-8 0h-5a3 3 0 0 1-1.982-5.251l.127-.106C12.012 24.959 13 24.105 13 23v-4a9 9 0 0 1 9-9m-3 21a3 3 0 1 0 6 0zm3-20a8 8 0 0 0-8 8v4c0 .866-.39 1.573-.826 2.11-.432.53-.974.974-1.41 1.318A2 2 0 0 0 13 30h18a2 2 0 0 0 1.236-3.572c-.436-.344-.978-.788-1.41-1.319C30.39 24.573 30 23.866 30 23v-4a8 8 0 0 0-8-8"
    />
  </svg>
);

/** Right Rail: Chats Overlapping Bubbles (44x44 official) */
export const RailChatsIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M26.5 12a2.5 2.5 0 0 1 2.5 2.5V18h1.5a2.5 2.5 0 0 1 2.5 2.5V34l-4.2-4h-8.3a2.5 2.5 0 0 1-2.5-2.5V26h-2.8L11 30V14.5a2.5 2.5 0 0 1 2.5-2.5zM29 23.5a2.5 2.5 0 0 1-2.5 2.5H19v1.5a1.5 1.5 0 0 0 1.5 1.5h8.7l.145.139L32 31.672V20.5a1.5 1.5 0 0 0-1.5-1.5H29zM13.5 13a1.5 1.5 0 0 0-1.5 1.5v13.172l2.655-2.533L14.8 25h11.7a1.5 1.5 0 0 0 1.5-1.5v-9a1.5 1.5 0 0 0-1.5-1.5z"
    />
  </svg>
);

/** Right Rail: Dark Circular 3x3 Products Grid (44x44 official) */
export const AppsCircleIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M22 5a17 17 0 1 1 0 34 17 17 0 0 1 0-34m-8 22a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm7 0a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm7 0a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm-14-7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm7 0a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm7 0a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm-14-7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm7 0a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1zm7 0a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1z"
    />
  </svg>
);

/** Right Rail: Help Question Circle (44x44 official) */
export const RailHelpIcon: React.FC<IconProps> = ({ className = 'w-[44px] h-[44px]' }) => (
  <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M22 8c7.732 0 14 6.268 14 14s-6.268 14-14 14S8 29.732 8 22 14.268 8 22 8m0 1C14.82 9 9 14.82 9 22s5.82 13 13 13 13-5.82 13-13S29.18 9 22 9m.201 18.01A2.016 2.016 0 0 1 24 29l-.01.204A2.017 2.017 0 0 1 22 31l-.201-.01a2.02 2.02 0 0 1-1.788-1.785L20 29c0-1.104.917-2 2-2zM22 28c-.537 0-1 .455-1 1s.462 1 1 1 1-.455 1-1-.462-1-1-1m.31-15C24.9 13 27 15.1 27 17.69a4.31 4.31 0 0 1-2.195 3.754l-.872.492a2.81 2.81 0 0 0-1.433 2.45V25h-1v-.614c0-1.377.743-2.647 1.942-3.322l.872-.49A3.31 3.31 0 0 0 26 17.688 3.69 3.69 0 0 0 22.31 14H22a4 4 0 0 0-4 4h-1a5 5 0 0 1 5-5z"
    />
  </svg>
);
