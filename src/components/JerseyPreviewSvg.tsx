import React, { useEffect, useId, useMemo, useState } from 'react';
import type { MascotLogoDef } from '../lib/builderCatalog';
import { processAllenUniformSvg, resolveTemplateFiles } from '../lib/allenSvgProcessor';
import type { SportName, UniformDesignConfig } from '../lib/domain';
import { LEGACY_MASCOT_MAP, LIVE_MASCOTS } from '../lib/liveMascots';

export function MascotEmblemSvg({
  logo,
  size = 48,
  ghosted = false,
}: {
  logo: MascotLogoDef;
  size?: number;
  ghosted?: boolean;
}) {
  const resolvedId = LEGACY_MASCOT_MAP[logo.id] || logo.id;
  const liveLogo = LIVE_MASCOTS.find((m) => m.id === resolvedId) || LIVE_MASCOTS[0];
  if (!liveLogo) return null;

  return (
    <svg
      width={size}
      height={size}
      viewBox={liveLogo.viewBox}
      opacity={ghosted ? 0.22 : 1}
      aria-hidden="true"
    >
      {liveLogo.shapes.map((shape, idx) => {
        const fill = ghosted
          ? shape.colorClass === 'color_1' || shape.fill === '#000000' || shape.fill === '#001821'
            ? '#000000'
            : '#FFFFFF'
          : shape.fill;

        if (shape.tag === 'polygon' && shape.points) {
          return <polygon key={idx} points={shape.points} fill={fill} />;
        }
        return (
          <path
            key={idx}
            d={shape.d}
            fill={fill}
            fillRule={shape.fillRule}
            clipRule={shape.fillRule}
          />
        );
      })}
    </svg>
  );
}

// Module-level cache for Illustrator option SVGs served from /api/option-svg/:filename
const rawSvgCache = new Map<string, string>();
const inFlightSvgCache = new Map<string, Promise<string>>();

function fetchOptionSvg(filename: string): Promise<string> {
  const cached = rawSvgCache.get(filename);
  if (cached) return Promise.resolve(cached);

  const pending = inFlightSvgCache.get(filename);
  if (pending) return pending;

  const req = fetch(`/api/option-svg/${encodeURIComponent(filename)}`)
    .then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${filename}`);
      const text = await res.text();
      if (!text.includes('<svg')) {
        throw new Error(`Invalid SVG payload for ${filename}`);
      }
      rawSvgCache.set(filename, text);
      return text;
    })
    .finally(() => {
      inFlightSvgCache.delete(filename);
    });

  inFlightSvgCache.set(filename, req);
  return req;
}

const ALLOWED_SVG_TAGS = new Set([
  'svg',
  'g',
  'path',
  'rect',
  'circle',
  'ellipse',
  'polygon',
  'polyline',
  'line',
  'defs',
  'linearGradient',
  'radialGradient',
  'stop',
  'clipPath',
  'pattern',
  'mask',
  'filter',
  'feColorMatrix',
  'feDropShadow',
  'feGaussianBlur',
  'feOffset',
  'feBlend',
  'feMerge',
  'feMergeNode',
  'symbol',
  'use',
  'image',
  'style',
  'text',
  'tspan',
  'textPath',
  'title',
  'desc',
]);

const SVG_ATTR_MAP: Record<string, string> = {
  class: 'className',
  'clip-path': 'clipPath',
  'clip-rule': 'clipRule',
  'dominant-baseline': 'dominantBaseline',
  'fill-opacity': 'fillOpacity',
  'fill-rule': 'fillRule',
  'font-family': 'fontFamily',
  'font-size': 'fontSize',
  'font-style': 'fontStyle',
  'font-weight': 'fontWeight',
  'letter-spacing': 'letterSpacing',
  'paint-order': 'paintOrder',
  'stop-color': 'stopColor',
  'stop-opacity': 'stopOpacity',
  'stroke-dasharray': 'strokeDasharray',
  'stroke-dashoffset': 'strokeDashoffset',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'stroke-miterlimit': 'strokeMiterlimit',
  'stroke-opacity': 'strokeOpacity',
  'stroke-width': 'strokeWidth',
  'text-anchor': 'textAnchor',
  'xlink:href': 'href',
};

const SKIP_SVG_ATTRS = new Set(['xmlns:xlink', 'xml:space', 'enable-background', 'version']);

function parseInlineStyleString(styleStr: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const decl of styleStr.split(';')) {
    const colonIdx = decl.indexOf(':');
    if (colonIdx <= 0) continue;
    const rawProp = decl.slice(0, colonIdx).trim();
    const rawVal = decl.slice(colonIdx + 1).trim();
    if (!rawProp || !rawVal || rawProp.toLowerCase() === 'enable-background') continue;
    const prop = rawProp.startsWith('--')
      ? rawProp
      : rawProp.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase());
    out[prop] = rawVal;
  }
  return out;
}

function domNodeToReactElement(
  node: ChildNode,
  key: number | string,
  rootOverride?: {
    className?: string;
    cssVars: Record<string, string>;
    ariaLabel: string;
    aspectRatio?: string;
  }
): React.ReactNode {
  if (node.nodeType === 3) {
    return node.textContent;
  }
  if (node.nodeType !== 1) return null;

  const el = node as Element;
  const tagName = el.tagName;
  if (!ALLOWED_SVG_TAGS.has(tagName)) return null;

  const props: Record<string, unknown> = { key };
  let parsedStyle: Record<string, string> | undefined;

  for (const attr of Array.from(el.attributes)) {
    const lower = attr.name.toLowerCase();
    if (lower.startsWith('on') || SKIP_SVG_ATTRS.has(lower)) continue;
    if (tagName === 'svg' && !rootOverride && lower === 'xmlns') continue;

    if (lower === 'style') {
      const st = parseInlineStyleString(attr.value);
      if (Object.keys(st).length > 0) parsedStyle = st;
      continue;
    }

    const mappedName = SVG_ATTR_MAP[lower] || attr.name;
    props[mappedName] = attr.value;
  }

  if (rootOverride && tagName === 'svg') {
    const baseCls = typeof props.className === 'string' ? props.className : '';
    props.className = [baseCls, rootOverride.className].filter(Boolean).join(' ');
    props.style = {
      ...(parsedStyle || {}),
      ...rootOverride.cssVars,
      ...(rootOverride.aspectRatio ? { aspectRatio: rootOverride.aspectRatio } : {}),
    };
    props.role = 'img';
    props['aria-label'] = rootOverride.ariaLabel;
  } else if (parsedStyle) {
    props.style = parsedStyle;
  }

  if (tagName === 'style') {
    return React.createElement('style', props, el.textContent || '');
  }

  const children: React.ReactNode[] = [];
  const childNodes = Array.from(el.childNodes);
  for (let i = 0; i < childNodes.length; i++) {
    const childEl = domNodeToReactElement(childNodes[i], i);
    if (childEl !== null && childEl !== undefined) {
      children.push(childEl);
    }
  }

  return React.createElement(tagName, props, ...children);
}

interface JerseyPreviewSvgProps {
  sport: SportName;
  design: UniformDesignConfig;
  playerNumber: string;
  playerName: string;
  side: 'front' | 'back' | 'side';
  part?: 'jersey' | 'shorts';
  className?: string;
}

export function JerseyPreviewSvg({
  sport,
  design,
  playerNumber,
  playerName,
  side,
  part = 'jersey',
  className = 'w-full h-auto max-h-[360px] select-none',
}: JerseyPreviewSvgProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const cellKey = `${uid}_${part}_${side}`;
  const isLower = part === 'shorts';
  const angle: 0 | 1 | 2 = side === 'front' ? 0 : side === 'back' ? 1 : 2;

  const { upperSvgFile, lowerSvgFile, panelKey } = useMemo(
    () => resolveTemplateFiles(sport, design.designTemplateId),
    [sport, design.designTemplateId]
  );

  const targetFile = isLower && lowerSvgFile ? lowerSvgFile : upperSvgFile;
  const [rawSvg, setRawSvg] = useState<string | null>(() => rawSvgCache.get(targetFile) ?? null);

  useEffect(() => {
    let active = true;
    const cached = rawSvgCache.get(targetFile);
    if (cached) {
      setRawSvg(cached);
      return;
    }
    setRawSvg(null);
    fetchOptionSvg(targetFile)
      .then((svgText) => {
        if (active) setRawSvg(svgText);
      })
      .catch(() => {
        if (active) setRawSvg(null);
      });
    return () => {
      active = false;
    };
  }, [targetFile]);

  const renderedSvg = useMemo(() => {
    if (!rawSvg || typeof DOMParser === 'undefined') return null;

    const { svgMarkup, cssVars, viewBox } = processAllenUniformSvg(rawSvg, {
      sport,
      panelKey,
      isLower,
      angle,
      cellKey,
      design,
      playerNumber,
      playerName,
    });

    const doc = new DOMParser().parseFromString(svgMarkup, 'image/svg+xml');
    const parseErr = doc.querySelector('parsererror');
    const rootSvg = doc.documentElement;
    if (parseErr || !rootSvg || rootSvg.tagName.toLowerCase() !== 'svg') {
      return null;
    }

    const parts = viewBox.split(/\s+/).map(Number);
    const aspectRatio =
      parts.length === 4 && parts[2] > 0 && parts[3] > 0 ? `${parts[2]} / ${parts[3]}` : undefined;

    const ariaLabel = `${sport} ${part} ${side} view for ${(design.teamText || 'ALLEN').toUpperCase()}`;

    return domNodeToReactElement(rootSvg, cellKey, {
      className,
      cssVars,
      ariaLabel,
      aspectRatio,
    });
  }, [
    rawSvg,
    sport,
    panelKey,
    isLower,
    angle,
    cellKey,
    design,
    playerNumber,
    playerName,
    part,
    side,
    className,
  ]);

  if (!renderedSvg) {
    return (
      <svg
        viewBox={angle === 2 ? '0 0 180 340' : '0 0 320 340'}
        className={className}
        role="img"
        aria-label={`Loading ${sport} ${part} ${side} preview`}
      >
        <rect
          x={angle === 2 ? 30 : 40}
          y="24"
          width={angle === 2 ? 120 : 240}
          height="292"
          rx="16"
          fill={design.primaryColor || '#EC1C2D'}
          fillOpacity="0.16"
        />
      </svg>
    );
  }

  return <>{renderedSvg}</>;
}

export function UniformStudioCanvas({
  sport,
  design,
  playerNumber,
  playerName,
  garmentViewMode,
}: {
  sport: SportName;
  design: UniformDesignConfig;
  playerNumber: string;
  playerName: string;
  garmentViewMode: 'full' | 'jersey' | 'shorts';
}) {
  const showJersey = garmentViewMode === 'full' || garmentViewMode === 'jersey';
  const showShorts = garmentViewMode === 'full' || garmentViewMode === 'shorts';

  return (
    <div className="w-full space-y-6">
      {showJersey && (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_0.58fr] gap-4 items-center">
          <div className="flex flex-col items-center justify-center">
            <JerseyPreviewSvg
              sport={sport}
              design={design}
              playerNumber={playerNumber}
              playerName={playerName}
              side="front"
              part="jersey"
              className="h-[195px] sm:h-[225px] w-auto max-w-full select-none"
            />
          </div>
          <div className="flex flex-col items-center justify-center">
            <JerseyPreviewSvg
              sport={sport}
              design={design}
              playerNumber={playerNumber}
              playerName={playerName}
              side="back"
              part="jersey"
              className="h-[195px] sm:h-[225px] w-auto max-w-full select-none"
            />
          </div>
          <div className="flex flex-col items-center justify-center">
            <JerseyPreviewSvg
              sport={sport}
              design={design}
              playerNumber={playerNumber}
              playerName={playerName}
              side="side"
              part="jersey"
              className="h-[195px] sm:h-[225px] w-auto max-w-full select-none"
            />
          </div>
        </div>
      )}

      {showShorts && (
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_0.58fr] gap-4 items-center">
          <div className="flex flex-col items-center justify-center">
            <JerseyPreviewSvg
              sport={sport}
              design={design}
              playerNumber={playerNumber}
              playerName={playerName}
              side="front"
              part="shorts"
              className="h-[180px] sm:h-[205px] w-auto max-w-full select-none"
            />
          </div>
          <div className="flex flex-col items-center justify-center">
            <JerseyPreviewSvg
              sport={sport}
              design={design}
              playerNumber={playerNumber}
              playerName={playerName}
              side="back"
              part="shorts"
              className="h-[180px] sm:h-[205px] w-auto max-w-full select-none"
            />
          </div>
          <div className="flex flex-col items-center justify-center">
            <JerseyPreviewSvg
              sport={sport}
              design={design}
              playerNumber={playerNumber}
              playerName={playerName}
              side="side"
              part="shorts"
              className="h-[180px] sm:h-[205px] w-auto max-w-full select-none"
            />
          </div>
        </div>
      )}
    </div>
  );
}
