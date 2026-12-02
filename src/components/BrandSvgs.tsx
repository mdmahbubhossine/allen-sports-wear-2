import { useId } from "react";
import type { BuilderPatternOverlay } from "../lib/builderCatalog";

export function AllenBrandMarkSvg({
  variant = "dark",
  className = "shrink-0",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <svg
      width="28"
      height="18"
      viewBox="0 0 36 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 20L15.5 2H22.5L13 20H2Z" fill="#D71C24" />
      <path
        d="M15.5 20L24 5L34 20H26.5L23.5 14.5L20 20H15.5Z"
        fill={variant === "light" ? "#FFFFFF" : "#16130F"}
      />
    </svg>
  );
}

/** Exact checkmark badge SVG from https://www.allensportswear.com/basketball/ & /about/ */
export function CheckBadgeIcon({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12l5 5L20 6" />
    </svg>
  );
}

/** Exact play icon SVG from https://www.allensportswear.com/ */
export function PlayTriangleSvg({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

/** Exact Step 3 Builder "Team Logos" circle-A SVG */
export function BuilderStepASvg() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      width="22"
      height="22"
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2" />
      <text
        x="14"
        y="19"
        textAnchor="middle"
        fontFamily='"Archivo Black", Arial, sans-serif'
        fontSize="11"
        fontWeight="900"
        fill="currentColor"
      >
        A
      </text>
    </svg>
  );
}

/** Exact Step 3 Builder "Ghosted Mascots" hexagon SVG */
export function BuilderStepHexSvg() {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      width="22"
      height="22"
      aria-hidden="true"
    >
      <polygon points="14,3 25,10 25,18 14,25 3,18 3,10" fill="#9E9E9E" />
    </svg>
  );
}

/** Exact Step 2 Builder "Arc" layout preview SVG from https://www.allensportswear.com/builder/ */
export function BuilderArcTextPreviewSvg({
  className = "",
}: {
  className?: string;
}) {
  const pathId = `arc-prev-path-${useId().replace(/:/g, "")}`;
  return (
    <svg
      viewBox="0 0 46 32"
      width="38"
      height="26"
      className={className}
      aria-hidden="true"
    >
      <path id={pathId} d="M4,26 A22,22 0 0,1 42,26" fill="none" />
      <text
        fontSize="8"
        fontWeight="800"
        fill="currentColor"
        fontFamily='"Archivo Black", Arial, sans-serif'
      >
        <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
          ALLEN
        </textPath>
      </text>
    </svg>
  );
}

/** Exact Step 1 Pattern tile SVG swatches matching https://www.allensportswear.com/builder/ */
export function PatternSwatchTileSvg({
  pattern,
}: {
  pattern: BuilderPatternOverlay;
}) {
  return (
    <svg viewBox="0 0 36 30" className="w-full h-8" aria-hidden="true">
      <defs>
        <pattern
          id="sw-diamond"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="12" fill="#f0ede8" />
          <polygon
            points="6,1 11,6 6,11 1,6"
            fill="none"
            stroke="rgba(0,0,0,0.4)"
            strokeWidth="1.2"
          />
        </pattern>
        <pattern
          id="sw-stripe"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="8" height="8" fill="#f0ede8" />
          <rect width="4" height="8" fill="rgba(0,0,0,0.25)" />
        </pattern>
        <pattern
          id="sw-hex"
          width="20"
          height="17"
          patternUnits="userSpaceOnUse"
        >
          <rect width="20" height="17" fill="#f0ede8" />
          <polygon
            points="10,1 19,5 19,12 10,16 1,12 1,5"
            fill="none"
            stroke="rgba(0,0,0,0.4)"
            strokeWidth="1"
          />
        </pattern>
        <pattern
          id="sw-cross"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="10" height="10" fill="#f0ede8" />
          <path
            d="M0,0 L10,10 M0,10 L10,0"
            fill="none"
            stroke="rgba(0,0,0,0.28)"
            strokeWidth="0.9"
          />
        </pattern>
        <pattern
          id="sw-grid"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="12" fill="#f0ede8" />
          <path
            d="M0,0 H12 M0,0 V12"
            fill="none"
            stroke="rgba(0,0,0,0.28)"
            strokeWidth="0.9"
          />
        </pattern>
        <pattern
          id="sw-vertical"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="8" fill="#f0ede8" />
          <rect width="2.4" height="8" fill="rgba(0,0,0,0.28)" />
        </pattern>
        <pattern
          id="sw-horizontal"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="8" fill="#f0ede8" />
          <rect width="8" height="2.4" fill="rgba(0,0,0,0.28)" />
        </pattern>
        <pattern
          id="sw-dots"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="10" height="10" fill="#f0ede8" />
          <circle cx="5" cy="5" r="1.8" fill="rgba(0,0,0,0.32)" />
        </pattern>
        <pattern
          id="sw-chevron"
          width="12"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="10" fill="#f0ede8" />
          <path
            d="M0,8 L6,2 L12,8"
            fill="none"
            stroke="rgba(0,0,0,0.4)"
            strokeWidth="1.1"
          />
        </pattern>
        <pattern
          id="sw-weave"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <rect width="12" height="12" fill="#f0ede8" />
          <rect x="0" y="1" width="5" height="3" fill="rgba(0,0,0,0.3)" />
          <rect x="7" y="7" width="5" height="3" fill="rgba(0,0,0,0.3)" />
          <rect x="7" y="1" width="3" height="5" fill="rgba(0,0,0,0.3)" />
          <rect x="1" y="7" width="3" height="5" fill="rgba(0,0,0,0.3)" />
        </pattern>
        <pattern
          id="sw-prism"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(60)"
        >
          <rect width="10" height="10" fill="#f0ede8" />
          <rect width="3.5" height="10" fill="rgba(0,0,0,0.3)" />
        </pattern>
        <pattern
          id="sw-rope"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="16" height="16" fill="#f0ede8" />
          <rect width="5" height="16" fill="rgba(0,0,0,0.32)" />
          <rect x="9" width="1.5" height="16" fill="rgba(0,0,0,0.15)" />
        </pattern>
        <pattern
          id="sw-lines"
          width="7"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(22)"
        >
          <rect width="7" height="4" fill="#f0ede8" />
          <rect width="0.9" height="4" fill="rgba(0,0,0,0.28)" />
        </pattern>
        <pattern
          id="sw-swerve"
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(75)"
        >
          <rect width="12" height="12" fill="#f0ede8" />
          <rect width="3" height="12" fill="rgba(0,0,0,0.28)" />
        </pattern>
        <pattern
          id="sw-memphis"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <rect width="14" height="14" fill="#f0ede8" />
          <circle cx="3" cy="3" r="1.5" fill="rgba(0,0,0,0.3)" />
          <circle cx="10" cy="10" r="1.5" fill="rgba(0,0,0,0.3)" />
          <line
            x1="7"
            y1="0"
            x2="14"
            y2="7"
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="1.2"
          />
          <line
            x1="0"
            y1="7"
            x2="7"
            y2="14"
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="1.2"
          />
        </pattern>
      </defs>

      {pattern === "None" ? (
        <g>
          <rect width="36" height="30" fill="#f0ede8" />
          <text x="18" y="19" textAnchor="middle" fontSize="14" fill="#999999">
            ×
          </text>
        </g>
      ) : (
        <rect
          width="36"
          height="30"
          fill={`url(#sw-${
            pattern === "Cross"
              ? "cross"
              : pattern === "Lines"
                ? "lines"
                : pattern.toLowerCase()
          })`}
        />
      )}
    </svg>
  );
}

/** Verbatim 7 Footer Social SVGs from https://www.allensportswear.com/ */
export const FOOTER_SOCIAL_LINKS = [
  {
    name: "Facebook",
    aria: "Allen Sportswear on Facebook",
    href: "https://www.facebook.com/AllenSportswear",
    d: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    name: "Instagram",
    aria: "Allen Sportswear on Instagram",
    href: "https://www.instagram.com/allensportswear/",
    d: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    name: "X",
    aria: "Allen Sportswear on X",
    href: "https://x.com/AllenSportswear",
    d: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "YouTube",
    aria: "Allen Sportswear on YouTube",
    href: "https://www.youtube.com/channel/UCAoK0HABUI-QhwoBrFdIViQ",
    d: "M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "Pinterest",
    aria: "Allen Sportswear on Pinterest",
    href: "https://www.pinterest.com/allensportswear/",
    d: "M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z",
  },
  {
    name: "TikTok",
    aria: "Allen Sportswear on TikTok",
    href: "https://www.tiktok.com/@allen.sportswear",
    d: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  },
  {
    name: "LinkedIn",
    aria: "Allen Sportswear on LinkedIn",
    href: "https://www.linkedin.com/company/allen-sportswear-inc",
    d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
] as const;

/** Exact SVGs from https://www.allensportswear.com/design/ */
export function DraftboardPlayCircleSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5l5 3.5-5 3.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DraftboardTrophySvg() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M8 21h8M12 17v4M6 4h12v4a6 6 0 0 1-12 0V4zM6 6H3v2a3 3 0 0 0 3 3M18 6h3v2a3 3 0 0 1-3 3" />
    </svg>
  );
}

export function DraftboardUsersSvg() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11" />
    </svg>
  );
}

export function DraftboardSparkSvg() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  );
}

export function DraftboardShieldCheckSvg() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function DraftboardJerseyIconSvg({
  size = 24,
  strokeWidth = 1.6,
}: {
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 3l4 2 4-2 5 4-3 3v9H6v-9L3 7z" />
    </svg>
  );
}

export function DraftboardDropletSvg() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3s6 6.4 6 10a6 6 0 0 1-12 0c0-3.6 6-10 6-10z" />
    </svg>
  );
}

export function DraftboardUploadSvg() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 15V3m0 0L8 7m4-4l4 4M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

export function DraftboardClipboardCheckSvg() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="6" y="4" width="12" height="17" rx="2" />
      <path d="M9 4V3h6v1M9 12l2 2 4-4" />
    </svg>
  );
}

export function DraftboardHeadsetSvg() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2zM20 14a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2zM18 16a4 4 0 0 1-4 4h-2" />
    </svg>
  );
}
