import type { AllenPanelKey } from './builderCatalog';
import { DESIGN_TEMPLATES, BUILDER_FONTS } from './builderCatalog';
import type { SportName, UniformDesignConfig } from './domain';
import { LEGACY_MASCOT_MAP, LIVE_MASCOTS } from './liveMascots';

export const ALLEN_VIEWBOXES: Record<
  AllenPanelKey,
  { upper: [string, string, string]; lower: [string, string, string] }
> = {
  basketball: {
    upper: ['5 24 410 412', '415 24 410 412', '838 24 200 412'],
    lower: ['5 72 410 366', '415 72 410 366', '838 72 200 366'],
  },
  football: {
    upper: ['5 0 410 460', '415 0 410 460', '838 0 200 460'],
    lower: ['5 30 410 440', '415 30 410 440', '838 30 200 440'],
  },
  baseball: {
    upper: ['5 30 406 435', '419 30 406 435', '838 30 200 435'],
    lower: ['5 10 406 480', '419 10 406 480', '838 10 200 480'],
  },
  soccer: {
    upper: ['0 0 401 490', '401 0 408 490', '815 0 237 490'],
    lower: ['0 0 407 500', '407 0 390 500', '827 0 229 500'],
  },
  cheerleading: {
    upper: ['0 0 426 490', '434 0 376 490', '810 0 212 490'],
    lower: ['0 0 426 500', '434 0 364 500', '780 0 264 500'],
  },
  'cheer-dance': {
    upper: ['0 0 398 490', '398 0 403 490', '1048 0 252 490'],
    lower: ['0 0 401 500', '401 0 399 500', '1044 0 256 500'],
  },
  'flag-football': {
    upper: ['0 0 398 490', '398 0 397 490', '797 0 252 490'],
    lower: ['0 0 390 500', '390 0 394 500', '794 0 254 500'],
  },
  softball: {
    upper: ['0 0 396 490', '396 0 407 490', '809 0 240 490'],
    lower: ['0 0 396 500', '396 0 395 500', '805 0 245 500'],
  },
};

export type AllenPatternKey =
  | 'diamond'
  | 'stripe'
  | 'hex'
  | 'crosshatch'
  | 'grid'
  | 'vertical'
  | 'horizontal'
  | 'dots'
  | 'chevron'
  | 'weave'
  | 'prism'
  | 'rope'
  | 'scratched'
  | 'swerve'
  | 'memphis';

const PATTERN_UI_TO_KEY: Record<string, AllenPatternKey | null> = {
  None: null,
  Diamond: 'diamond',
  Stripe: 'stripe',
  Hex: 'hex',
  Cross: 'crosshatch',
  Grid: 'grid',
  Vertical: 'vertical',
  Horizontal: 'horizontal',
  Dots: 'dots',
  Chevron: 'chevron',
  Weave: 'weave',
  Prism: 'prism',
  Rope: 'rope',
  Lines: 'scratched',
  Swerve: 'swerve',
  Memphis: 'memphis',
};

const HIDE_ARTWORK_IDS = [
  'curved-inner',
  'graphic_TNT',
  'textforcurved',
  'graphic_PNFT',
  'front_number',
  'graphic_PNBT',
  'back_number',
  'graphic_BPNT',
  'player_name',
  'NSD',
  'NSD_text',
  'NST',
  'NST_text',
] as const;

const PLACEMENT_RECT_MAP: Record<string, string[]> = {
  'Left Chest': ['TFLR'],
  'Center Chest': ['TFLC'],
  'Back Collar': ['TBLT'],
  'Shorts Hip': ['BLFR', 'BLFL'],
};

const FALLBACK_SLOT_RECTS: Record<string, { x: number; y: number; w: number; h: number }> = {
  TNT: { x: 126, y: 163, w: 148, h: 44 },
  PNFT: { x: 130, y: 221, w: 137, h: 110 },
  PNBT: { x: 547, y: 161, w: 147, h: 148 },
  BPNT: { x: 521, y: 110, w: 137, h: 43 },
};

export function resolvePanelKey(sport: SportName, designTemplateId?: string): AllenPanelKey {
  if (designTemplateId) {
    const tpl = DESIGN_TEMPLATES.find((t) => t.id === designTemplateId);
    if (tpl?.panelKey) return tpl.panelKey;
  }
  switch (sport) {
    case 'Football':
      return 'football';
    case 'Baseball':
      return 'baseball';
    case 'Softball':
      return 'softball';
    case 'Soccer':
      return 'soccer';
    case 'Cheerleading':
      return 'cheerleading';
    case 'Volleyball':
      return 'cheer-dance';
    case 'Flag Football':
      return 'flag-football';
    default:
      return 'basketball';
  }
}

export function resolveTemplateFiles(
  sport: SportName,
  designTemplateId?: string
): { upperSvgFile: string; lowerSvgFile?: string; panelKey: AllenPanelKey } {
  const byId = designTemplateId
    ? DESIGN_TEMPLATES.find((t) => t.id === designTemplateId)
    : undefined;
  const bySport = DESIGN_TEMPLATES.find((t) => t.sport === sport);
  const tpl = byId || bySport || DESIGN_TEMPLATES[0];
  return {
    upperSvgFile: tpl.upperSvgFile,
    lowerSvgFile: tpl.lowerSvgFile,
    panelKey: tpl.panelKey || resolvePanelKey(sport, tpl.id),
  };
}

export function getLuminance(color: string): number | null {
  if (!color) return null;
  let norm = color.trim().toLowerCase();
  if (norm === 'none' || norm === 'transparent' || norm === 'currentcolor') return null;
  if (norm === 'white') norm = '#ffffff';
  else if (norm === 'black') norm = '#000000';

  let r: number;
  let g: number;
  let b: number;
  const hex6 = /^#([0-9a-f]{6})$/.exec(norm);
  const hex3 = /^#([0-9a-f]{3})$/.exec(norm);
  const rgb = /^rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/.exec(norm);
  if (hex6) {
    const n = parseInt(hex6[1], 16);
    r = (n >> 16) & 255;
    g = (n >> 8) & 255;
    b = n & 255;
  } else if (hex3) {
    r = parseInt(hex3[1][0] + hex3[1][0], 16);
    g = parseInt(hex3[1][1] + hex3[1][1], 16);
    b = parseInt(hex3[1][2] + hex3[1][2], 16);
  } else if (rgb) {
    r = Number(rgb[1]);
    g = Number(rgb[2]);
    b = Number(rgb[3]);
  } else {
    return null;
  }
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

export function getContrastingInk(color: string): string {
  const lum = getLuminance(color);
  return lum !== null && lum > 0.6 ? '#16130f' : '#FFFFFF';
}

export function getAutoOutline(fillColor: string, garmentColor: string): string | null {
  const fLum = getLuminance(fillColor);
  const gLum = getLuminance(garmentColor);
  if (fLum === null || gLum === null || Math.abs(fLum - gLum) >= 0.4) return null;
  return fLum > 0.5 ? '#16130f' : '#FFFFFF';
}

function escapeXml(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function zoneCssVar(zone: string): string {
  return `--zc-${zone.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
}

function zoneInkCssVar(zone: string): string {
  return `--zc-ink-${zone.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
}

function gradientDefId(zone: string, cellKey: string): string {
  return `zc-g-${zone.replace(/[^a-z0-9]/g, '-')}-${cellKey}`;
}

function patternDefId(zone: string, cellKey: string): string {
  return `zc-p-${zone.replace(/[^a-z0-9]/g, '-')}-${cellKey}`;
}

export function buildAllenGradientDef(
  zone: string,
  colorA: string,
  colorB: string,
  cellKey: string,
  rect?: { x: number; y: number; w: number; h: number }
): string {
  const id = gradientDefId(zone, cellKey);
  if (rect) {
    const cx = rect.x + rect.w / 2;
    return `<linearGradient id="${id}" x1="${cx}" y1="${rect.y}" x2="${cx}" y2="${rect.y + rect.h}" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${colorA}"/><stop offset="100%" stop-color="${colorB}"/></linearGradient>`;
  }
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop offset="0%" stop-color="${colorA}"/><stop offset="100%" stop-color="${colorB}"/></linearGradient>`;
}

export function buildAllenPatternDef(
  zone: string,
  patternKey: AllenPatternKey,
  cellKey: string,
  opacity = 0.28,
  scale = 1
): string {
  const id = patternDefId(zone, cellKey);
  const bg = `var(${zoneCssVar(zone)})`;
  const ink = `var(${zoneInkCssVar(zone)})`;
  const op = Math.min(1, Math.max(0, opacity));

  switch (patternKey) {
    case 'diamond':
      return `<pattern id="${id}" viewBox="0 0 12 12" width="${12 * scale}" height="${12 * scale}" patternUnits="userSpaceOnUse"><rect width="12" height="12" style="fill:${bg}"/><polygon points="6,1 11,6 6,11 1,6" fill="none" stroke="${ink}" stroke-opacity="${op}" stroke-width="1.4"/></pattern>`;
    case 'stripe':
      return `<pattern id="${id}" viewBox="0 0 8 8" width="${8 * scale}" height="${8 * scale}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" style="fill:${bg}"/><rect width="4" height="8" fill="${ink}" fill-opacity="${op}"/></pattern>`;
    case 'hex':
      return `<pattern id="${id}" viewBox="0 0 20 17.3" width="${20 * scale}" height="${17.3 * scale}" patternUnits="userSpaceOnUse"><rect width="20" height="17.3" style="fill:${bg}"/><polygon points="10,1 19,5.5 19,11.8 10,16.3 1,11.8 1,5.5" fill="none" stroke="${ink}" stroke-opacity="${op}" stroke-width="1.2"/></pattern>`;
    case 'crosshatch':
      return `<pattern id="${id}" viewBox="0 0 10 10" width="${10 * scale}" height="${10 * scale}" patternUnits="userSpaceOnUse"><rect width="10" height="10" style="fill:${bg}"/><path d="M0,0 L10,10 M0,10 L10,0" fill="none" stroke="${ink}" stroke-opacity="${op}" stroke-width="0.9"/></pattern>`;
    case 'grid':
      return `<pattern id="${id}" viewBox="0 0 12 12" width="${12 * scale}" height="${12 * scale}" patternUnits="userSpaceOnUse"><rect width="12" height="12" style="fill:${bg}"/><path d="M0,0 H12 M0,0 V12" fill="none" stroke="${ink}" stroke-opacity="${op}" stroke-width="0.9"/></pattern>`;
    case 'vertical':
      return `<pattern id="${id}" viewBox="0 0 8 8" width="${8 * scale}" height="${8 * scale}" patternUnits="userSpaceOnUse"><rect width="8" height="8" style="fill:${bg}"/><rect width="2.4" height="8" fill="${ink}" fill-opacity="${op}"/></pattern>`;
    case 'horizontal':
      return `<pattern id="${id}" viewBox="0 0 8 8" width="${8 * scale}" height="${8 * scale}" patternUnits="userSpaceOnUse"><rect width="8" height="8" style="fill:${bg}"/><rect width="8" height="2.4" fill="${ink}" fill-opacity="${op}"/></pattern>`;
    case 'dots':
      return `<pattern id="${id}" viewBox="0 0 12 12" width="${12 * scale}" height="${12 * scale}" patternUnits="userSpaceOnUse"><rect width="12" height="12" style="fill:${bg}"/><circle cx="6" cy="6" r="2.1" fill="${ink}" fill-opacity="${op}"/></pattern>`;
    case 'chevron':
      return `<pattern id="${id}" viewBox="0 0 12 10" width="${12 * scale}" height="${10 * scale}" patternUnits="userSpaceOnUse"><rect width="12" height="10" style="fill:${bg}"/><path d="M0,8 L6,2 L12,8" fill="none" stroke="${ink}" stroke-opacity="${op}" stroke-width="1.2"/></pattern>`;
    case 'weave':
      return `<pattern id="${id}" viewBox="0 0 12 12" width="${12 * scale}" height="${12 * scale}" patternUnits="userSpaceOnUse"><rect width="12" height="12" style="fill:${bg}"/><rect x="0" y="1" width="5" height="3" fill="${ink}" fill-opacity="${op}"/><rect x="7" y="7" width="5" height="3" fill="${ink}" fill-opacity="${op}"/><rect x="7" y="1" width="3" height="5" fill="${ink}" fill-opacity="${op}"/><rect x="1" y="7" width="3" height="5" fill="${ink}" fill-opacity="${op}"/></pattern>`;
    case 'prism':
      return `<pattern id="${id}" viewBox="0 0 10 10" width="${10 * scale}" height="${10 * scale}" patternUnits="userSpaceOnUse" patternTransform="rotate(60)"><rect width="10" height="10" style="fill:${bg}"/><rect width="3.5" height="10" fill="${ink}" fill-opacity="${op}"/></pattern>`;
    case 'rope': {
      const half = +(op * 0.5).toFixed(3);
      return `<pattern id="${id}" viewBox="0 0 16 16" width="${16 * scale}" height="${16 * scale}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="16" height="16" style="fill:${bg}"/><rect width="5" height="16" fill="${ink}" fill-opacity="${op}"/><rect x="9" width="1.5" height="16" fill="${ink}" fill-opacity="${half}"/></pattern>`;
    }
    case 'scratched':
      return `<pattern id="${id}" viewBox="0 0 7 4" width="${7 * scale}" height="${4 * scale}" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><rect width="7" height="4" style="fill:${bg}"/><rect width="0.9" height="4" fill="${ink}" fill-opacity="${op}"/></pattern>`;
    case 'swerve':
      return `<pattern id="${id}" viewBox="0 0 12 12" width="${12 * scale}" height="${12 * scale}" patternUnits="userSpaceOnUse" patternTransform="rotate(75)"><rect width="12" height="12" style="fill:${bg}"/><rect width="3" height="12" fill="${ink}" fill-opacity="${op}"/></pattern>`;
    case 'memphis': {
      const mid = +(op * 0.6).toFixed(3);
      return `<pattern id="${id}" viewBox="0 0 18 18" width="${18 * scale}" height="${18 * scale}" patternUnits="userSpaceOnUse"><rect width="18" height="18" style="fill:${bg}"/><circle cx="4" cy="4" r="1.8" fill="${ink}" fill-opacity="${op}"/><circle cx="13" cy="13" r="1.8" fill="${ink}" fill-opacity="${op}"/><line x1="9" y1="0" x2="18" y2="9" stroke="${ink}" stroke-opacity="${mid}" stroke-width="1.3"/><line x1="0" y1="9" x2="9" y2="18" stroke="${ink}" stroke-opacity="${mid}" stroke-width="1.3"/></pattern>`;
    }
  }
}

export function mascotToSvgString(logoId: string): string | null {
  const resolvedId = LEGACY_MASCOT_MAP[logoId] || logoId;
  const mascot = LIVE_MASCOTS.find((m) => m.id === resolvedId);
  if (!mascot) return null;
  const inner = mascot.shapes
    .map((s) => {
      const clsAttr = s.colorClass ? ` class="${s.colorClass}"` : '';
      const ruleAttr = s.fillRule ? ` fill-rule="${s.fillRule}" clip-rule="${s.fillRule}"` : '';
      if (s.tag === 'polygon' && s.points) {
        return `<polygon${clsAttr} points="${s.points}" fill="${s.fill}"/>`;
      }
      return `<path${clsAttr} d="${s.d || ''}" fill="${s.fill}"${ruleAttr}/>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${mascot.viewBox}">${inner}</svg>`;
}

function getSlotRect(svg: string, slotId: string): { x: number; y: number; w: number; h: number } | null {
  const rectMatch = svg.match(new RegExp(`<rect[^>]*id="${slotId}"[^>]*/?>`, 'i'))?.[0];
  if (!rectMatch) return null;
  const readNum = (attr: string) =>
    parseFloat((rectMatch.match(new RegExp(`\\b${attr}="([^"]+)"`, 'i')) ?? [])[1] ?? 'NaN');
  const x = readNum('x');
  const y = readNum('y');
  const w = readNum('width');
  const h = readNum('height');
  if ([x, y, w, h].some((n) => Number.isNaN(n))) return null;
  return { x, y, w, h };
}

function inspectPathDirection(d: string): { startX: number; endX: number; isCubicOnly: boolean } {
  const tokens = d.match(/[MmCcSsLlHhVv]|-?\d*\.?\d+/g) ?? [];
  let x = 0;
  let startX = 0;
  let endX = 0;
  let isCubicOnly = true;
  let firstMove = true;
  let i = 0;
  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (!/[MmCcSsLlHhVv]/.test(cmd)) continue;
    if (cmd === 'M' || cmd === 'm') {
      const nx = parseFloat(tokens[i++] ?? '0');
      i++; // skip y
      x = cmd === 'M' ? nx : x + nx;
      if (firstMove) {
        startX = x;
        endX = x;
        firstMove = false;
      }
    } else if (cmd === 'C') {
      while (i < tokens.length && !/[MmCcSsLlHhVv]/.test(tokens[i]) && !(i + 5 >= tokens.length)) {
        i += 4;
        x = parseFloat(tokens[i++]);
        i++;
        endX = x;
      }
    } else if (cmd === 'c') {
      while (i < tokens.length && !/[MmCcSsLlHhVv]/.test(tokens[i]) && !(i + 5 >= tokens.length)) {
        i += 4;
        x += parseFloat(tokens[i++]);
        i++;
        endX = x;
      }
    } else if (cmd === 'S') {
      while (i < tokens.length && !/[MmCcSsLlHhVv]/.test(tokens[i]) && !(i + 3 >= tokens.length)) {
        i += 2;
        x = parseFloat(tokens[i++]);
        i++;
        endX = x;
      }
    } else if (cmd === 's') {
      while (i < tokens.length && !/[MmCcSsLlHhVv]/.test(tokens[i]) && !(i + 3 >= tokens.length)) {
        i += 2;
        x += parseFloat(tokens[i++]);
        i++;
        endX = x;
      }
    } else if (cmd === 'L') {
      isCubicOnly = false;
      while (i < tokens.length && !/[MmCcSsLlHhVv]/.test(tokens[i]) && !(i + 1 >= tokens.length)) {
        x = parseFloat(tokens[i++]);
        i++;
        endX = x;
      }
    } else if (cmd === 'l') {
      isCubicOnly = false;
      while (i < tokens.length && !/[MmCcSsLlHhVv]/.test(tokens[i]) && !(i + 1 >= tokens.length)) {
        x += parseFloat(tokens[i++]);
        i++;
        endX = x;
      }
    } else if (cmd === 'H' || cmd === 'h') {
      isCubicOnly = false;
      while (i < tokens.length && !/[MmCcSsLlHhVv]/.test(tokens[i])) {
        const dx = parseFloat(tokens[i++]);
        x = cmd === 'H' ? dx : x + dx;
        endX = x;
      }
    } else if (cmd === 'V' || cmd === 'v') {
      isCubicOnly = false;
      i++;
    }
  }
  return { startX, endX, isCubicOnly };
}

function estimatePathLength(d: string): number {
  const tokens = d.match(/[MmCcSsLlHhVvZz]|-?\d*\.?\d+/g) ?? [];
  let x = 0;
  let y = 0;
  let total = 0;
  let prevCtrl: { x: number; y: number } | null = null;
  let i = 0;
  const next = () => parseFloat(tokens[i++] ?? '0');

  const cubicLen = (
    p0: { x: number; y: number },
    p1: { x: number; y: number },
    p2: { x: number; y: number },
    p3: { x: number; y: number }
  ) => {
    let len = 0;
    let lx = p0.x;
    let ly = p0.y;
    for (let step = 1; step <= 16; step++) {
      const t = step / 16;
      const u = 1 - t;
      const px = u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x;
      const py = u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y;
      len += Math.hypot(px - lx, py - ly);
      lx = px;
      ly = py;
    }
    return len;
  };

  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (!/[MmCcSsLlHhVvZz]/.test(cmd)) continue;
    if (cmd === 'M' || cmd === 'm') {
      const nx = next();
      const ny = next();
      x = cmd === 'M' ? nx : x + nx;
      y = cmd === 'M' ? ny : y + ny;
      prevCtrl = null;
    } else if (cmd === 'C' || cmd === 'c') {
      while (i < tokens.length && !/[A-Za-z]/.test(tokens[i]) && !(i + 5 >= tokens.length)) {
        const rel = cmd === 'c';
        const p0 = { x, y };
        const p1 = { x: (rel ? x : 0) + next(), y: (rel ? y : 0) + next() };
        const p2 = { x: (rel ? x : 0) + next(), y: (rel ? y : 0) + next() };
        const p3 = { x: (rel ? x : 0) + next(), y: (rel ? y : 0) + next() };
        total += cubicLen(p0, p1, p2, p3);
        x = p3.x;
        y = p3.y;
        prevCtrl = p2;
      }
    } else if (cmd === 'S' || cmd === 's') {
      while (i < tokens.length && !/[A-Za-z]/.test(tokens[i]) && !(i + 3 >= tokens.length)) {
        const rel = cmd === 's';
        const p0 = { x, y };
        const p1 = prevCtrl ? { x: 2 * x - prevCtrl.x, y: 2 * y - prevCtrl.y } : p0;
        const p2 = { x: (rel ? x : 0) + next(), y: (rel ? y : 0) + next() };
        const p3 = { x: (rel ? x : 0) + next(), y: (rel ? y : 0) + next() };
        total += cubicLen(p0, p1, p2, p3);
        x = p3.x;
        y = p3.y;
        prevCtrl = p2;
      }
    } else if (cmd === 'L' || cmd === 'l') {
      while (i < tokens.length && !/[A-Za-z]/.test(tokens[i]) && !(i + 1 >= tokens.length)) {
        const rel = cmd === 'l';
        const nx = (rel ? x : 0) + next();
        const ny = (rel ? y : 0) + next();
        total += Math.hypot(nx - x, ny - y);
        x = nx;
        y = ny;
        prevCtrl = null;
      }
    } else if (cmd === 'H' || cmd === 'h') {
      while (i < tokens.length && !/[A-Za-z]/.test(tokens[i])) {
        const nx = (cmd === 'h' ? x : 0) + next();
        total += Math.abs(nx - x);
        x = nx;
        prevCtrl = null;
      }
    } else if (cmd === 'V' || cmd === 'v') {
      while (i < tokens.length && !/[A-Za-z]/.test(tokens[i])) {
        const ny = (cmd === 'v' ? y : 0) + next();
        total += Math.abs(ny - y);
        y = ny;
        prevCtrl = null;
      }
    }
  }
  return total;
}

function reverseCubicPath(d: string): string | null {
  const tokens = d.match(/[MmCcSs]|-?\d*\.?\d+/g) ?? [];
  const segs: Array<{
    p0: { x: number; y: number };
    p1: { x: number; y: number };
    p2: { x: number; y: number };
    p3: { x: number; y: number };
  }> = [];
  let x = 0;
  let y = 0;
  let prevCtrl: { x: number; y: number } | null = null;
  let i = 0;
  while (i < tokens.length) {
    const cmd = tokens[i];
    if (!/[MmCcSs]/.test(cmd)) return null;
    i++;
    if (cmd === 'M' || cmd === 'm') {
      if (i + 1 >= tokens.length) return null;
      const nx = parseFloat(tokens[i++]);
      const ny = parseFloat(tokens[i++]);
      x = cmd === 'M' ? nx : x + nx;
      y = cmd === 'M' ? ny : y + ny;
      prevCtrl = null;
    } else if (cmd === 'C' || cmd === 'c') {
      const rel = cmd === 'c';
      while (i < tokens.length && !/[MmCcSs]/.test(tokens[i]) && !(i + 5 >= tokens.length)) {
        const p0 = { x, y };
        const p1 = { x: (rel ? x : 0) + parseFloat(tokens[i++]), y: (rel ? y : 0) + parseFloat(tokens[i++]) };
        const p2 = { x: (rel ? x : 0) + parseFloat(tokens[i++]), y: (rel ? y : 0) + parseFloat(tokens[i++]) };
        const p3 = { x: (rel ? x : 0) + parseFloat(tokens[i++]), y: (rel ? y : 0) + parseFloat(tokens[i++]) };
        segs.push({ p0, p1, p2, p3 });
        x = p3.x;
        y = p3.y;
        prevCtrl = p2;
      }
    } else if (cmd === 'S' || cmd === 's') {
      const rel = cmd === 's';
      while (i < tokens.length && !/[MmCcSs]/.test(tokens[i]) && !(i + 3 >= tokens.length)) {
        const p0 = { x, y };
        const p1 = prevCtrl ? { x: 2 * x - prevCtrl.x, y: 2 * y - prevCtrl.y } : p0;
        const p2 = { x: (rel ? x : 0) + parseFloat(tokens[i++]), y: (rel ? y : 0) + parseFloat(tokens[i++]) };
        const p3 = { x: (rel ? x : 0) + parseFloat(tokens[i++]), y: (rel ? y : 0) + parseFloat(tokens[i++]) };
        segs.push({ p0, p1, p2, p3 });
        x = p3.x;
        y = p3.y;
        prevCtrl = p2;
      }
    }
  }
  if (!segs.length) return null;
  const fmt = (n: number) => n.toFixed(3);
  const last = segs[segs.length - 1];
  const out = [`M${fmt(last.p3.x)},${fmt(last.p3.y)}`];
  for (let idx = segs.length - 1; idx >= 0; idx--) {
    const { p0, p1, p2 } = segs[idx];
    out.push(`C${fmt(p2.x)},${fmt(p2.y)} ${fmt(p1.x)},${fmt(p1.y)} ${fmt(p0.x)},${fmt(p0.y)}`);
  }
  return out.join(' ');
}

function getFontSpec(fontId?: string) {
  const match = BUILDER_FONTS.find(
    (f) => f.id === fontId || f.label.toLowerCase() === (fontId || '').toLowerCase()
  );
  if (match) return match;
  return BUILDER_FONTS[0];
}

export interface ProcessAllenSvgOptions {
  sport: SportName;
  panelKey?: AllenPanelKey;
  isLower: boolean;
  angle: 0 | 1 | 2;
  cellKey: string;
  design: UniformDesignConfig;
  playerNumber: string;
  playerName: string;
}

export function processAllenUniformSvg(
  rawSvg: string,
  opts: ProcessAllenSvgOptions
): { svgMarkup: string; cssVars: Record<string, string>; viewBox: string } {
  const { sport, panelKey: explicitPanelKey, isLower, angle, cellKey, design, playerNumber, playerName } = opts;
  const resolvedPanel = explicitPanelKey || resolvePanelKey(sport, design.designTemplateId);
  const viewBoxes = ALLEN_VIEWBOXES[resolvedPanel] || ALLEN_VIEWBOXES.basketball;
  const viewBox = (isLower ? viewBoxes.lower : viewBoxes.upper)[angle] || viewBoxes.upper[0];
  const [vx, vy, vw, vh] = viewBox.split(' ').map(Number);

  // Clean XML declaration / DOCTYPE so DOMParser + React stay crisp
  let svg = rawSvg.replace(/<\?xml[\s\S]*?\?>/gi, '').replace(/<!DOCTYPE[\s\S]*?>/gi, '').trim();

  const safeCellKey = cellKey.replace(/[^a-zA-Z0-9_-]/g, '');

  // Scope internal Illustrator def IDs (e.g. SVGID_top_2_, ghostclip, masks, gradients) per cell
  // so multiple SVG cells & Choose-a-Design modal thumbnails never cross-clip each other.
  const referencedIds = new Set<string>();
  for (const m of svg.matchAll(/url\(\s*#([^)\s"']+)\s*\)/gi)) {
    if (m[1]) referencedIds.add(m[1]);
  }
  for (const m of svg.matchAll(/\b(?:xlink:)?href\s*=\s*["']#([^"']+)["']/gi)) {
    if (m[1]) referencedIds.add(m[1]);
  }
  const slotOrHideIds = new Set<string>([
    'curved-text',
    'TNT',
    'PNFT',
    'PNBT',
    'BPNT',
    'TFLR',
    'TFLC',
    'TBLT',
    'BLFR',
    'BLFL',
    'MSCB',
    ...HIDE_ARTWORK_IDS,
  ]);
  for (const refId of referencedIds) {
    if (slotOrHideIds.has(refId)) continue;
    const escaped = refId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const scopedId = `${refId}__${safeCellKey}`;
    svg = svg
      .replace(new RegExp(`\\bid="${escaped}"`, 'g'), `id="${scopedId}"`)
      .replace(new RegExp(`url\\(\\s*#${escaped}\\s*\\)`, 'g'), `url(#${scopedId})`)
      .replace(new RegExp(`(\\b(?:xlink:)?href\\s*=\\s*["'])#${escaped}(["'])`, 'g'), `$1#${scopedId}$2`);
  }

  // Scope curved-text IDs uniquely per cell so multiple views never collide
  const curvedPathId = `curved-text-${safeCellKey}`;
  const curvedRevId = `curved-text-rev-${safeCellKey}`;
  const wavePathId = `wave-text-${safeCellKey}`;
  svg = svg.replace(/\bid="curved-text"/g, `id="${curvedPathId}"`);

  // Build CSS variables & zone class rules
  const main = design.primaryColor || '#EC1C2D';
  const accent1 = design.secondaryColor || '#D1D3D4';
  const accent2 = design.accentColor || '#000000';

  const cssVars: Record<string, string> = {
    '--zc-body_color': main,
    '--zc-ink-body_color': getContrastingInk(main),
    '--zc-accent_color_1': accent1,
    '--zc-ink-accent_color_1': getContrastingInk(accent1),
    '--zc-accent_color_2': accent2,
    '--zc-ink-accent_color_2': getContrastingInk(accent2),
  };

  // Detect any additional Illustrator zone classes in the raw SVG
  const zoneRules: string[] = [];
  const defsList: string[] = [];
  const scopeClass = `awc-${safeCellKey}`;
  const scopeSel = `.${scopeClass} `;

  const patternKey = design.patternOverlay ? PATTERN_UI_TO_KEY[design.patternOverlay] : null;
  if (design.gradientEnabled) {
    defsList.push(
      buildAllenGradientDef('body_color', main, design.gradientColor || accent2, safeCellKey, {
        x: vx,
        y: vy,
        w: vw,
        h: vh,
      })
    );
    zoneRules.push(`${scopeSel}.body_color:not([fill="none"]){fill:url(#${gradientDefId('body_color', safeCellKey)}) !important;}`);
  } else if (patternKey) {
    defsList.push(buildAllenPatternDef('body_color', patternKey, safeCellKey));
    zoneRules.push(`${scopeSel}.body_color:not([fill="none"]){fill:url(#${patternDefId('body_color', safeCellKey)}) !important;}`);
  } else {
    zoneRules.push(`${scopeSel}.body_color:not([fill^="url"]):not([fill="none"]){fill:var(--zc-body_color) !important;}`);
  }
  zoneRules.push(
    `${scopeSel}[fill="none"].body_color,${scopeSel}[fill="none"] .body_color{fill:none !important;stroke:var(--zc-body_color) !important;}`
  );

  // Map accent_color_1 and secondary trim classes to Accent 1, and accent_color_2/outline trim classes to Accent 2
  const accent1Classes = ['accent_color_1', 'accent_color_3', 'subcolor_1', 'neck_color'];
  for (const cls of accent1Classes) {
    if (svg.includes(cls)) {
      zoneRules.push(`${scopeSel}.${cls}:not([fill^="url"]){fill:var(--zc-accent_color_1) !important;}`);
      zoneRules.push(`${scopeSel}[fill="none"].${cls},${scopeSel}[fill="none"] .${cls}{fill:none !important;stroke:var(--zc-accent_color_1) !important;}`);
    }
  }
  const accent2Classes = ['accent_color_2', 'neck_color_accent', 'arm_neck_color', 'arm_hole_color', 'line_color', 'subcolor_2'];
  for (const cls of accent2Classes) {
    if (svg.includes(cls)) {
      zoneRules.push(`${scopeSel}.${cls}:not([fill^="url"]){fill:var(--zc-accent_color_2) !important;}`);
      zoneRules.push(`${scopeSel}[fill="none"].${cls},${scopeSel}[fill="none"] .${cls}{fill:none !important;stroke:var(--zc-accent_color_2) !important;}`);
    }
  }

  // Hide static authored placeholder graphics matching Allen's engine
  const hideSel = HIDE_ARTWORK_IDS.map((id) => `${scopeSel}#${id}`).join(',');
  zoneRules.push(`${hideSel},${scopeSel}text:not([data-allen-slot]){display:none !important;}`);
  zoneRules.push(`${scopeSel}[data-allen-slot-rect]{fill:none !important;stroke:none !important;}`);

  // Remove accidental typo stroke="tansparent" on slot rects and mark them clean
  svg = svg.replace(/stroke="tansparent"/gi, 'stroke="none"');

  // Inject Front/Back Team Name, Numbers, and Player Name on upper jerseys for Front (0) & Back (1)
  if (!isLower && angle < 2) {
    const teamText = (design.teamText || 'ALLEN').trim().toUpperCase() || 'ALLEN';
    const numText = (playerNumber || '23').trim().slice(0, 3) || '23';
    const playerLabel = (playerName || 'JOHNSON').trim().toUpperCase() || 'PLAYER';

    const nameSpec = getFontSpec(design.fontStyle);
    const numSpec = getFontSpec(design.numberFontStyle || design.fontStyle);

    const rawTextFill = design.textFillColor || accent1 || '#FFFFFF';
    const rawTextOutline = design.textOutlineColor !== undefined ? design.textOutlineColor : accent2;
    const rawNumFill = design.numberFillColor || rawTextFill;
    const rawNumOutline = design.numberOutlineColor !== undefined ? design.numberOutlineColor : rawTextOutline;

    const layoutMode: 'arc' | 'straight' | 'wave' =
      design.textLayout === 'Straight'
        ? 'straight'
        : design.textLayout === 'Wave'
        ? 'wave'
        : 'arc';

    const slots: Array<{
      slotId: string;
      text: string;
      layout?: 'arc' | 'straight' | 'wave';
      fill: string;
      outline: string;
      fontFamily: string;
      fontWeight: string;
      fontStyle: string;
      letterSpacing: string;
    }> = [];

    if (angle === 0) {
      // Only show team name unless Center Chest logo is placed over TNT slot
      const centerChestOccupied =
        design.logoPlacement === 'Center Chest' && Boolean(design.logoId || design.logoDataUrl);
      if (!centerChestOccupied) {
        slots.push({
          slotId: 'TNT',
          text: teamText,
          layout: layoutMode,
          fill: rawTextFill,
          outline: rawTextOutline,
          fontFamily: nameSpec.fontFamily,
          fontWeight: String(nameSpec.fontWeight),
          fontStyle: nameSpec.fontStyle || 'normal',
          letterSpacing: nameSpec.letterSpacing,
        });
      }
      slots.push({
        slotId: 'PNFT',
        text: numText,
        fill: rawNumFill,
        outline: rawNumOutline,
        fontFamily: numSpec.fontFamily,
        fontWeight: String(numSpec.fontWeight),
        fontStyle: numSpec.fontStyle || 'normal',
        letterSpacing: numSpec.letterSpacing,
      });
    } else if (angle === 1) {
      slots.push({
        slotId: 'PNBT',
        text: numText,
        fill: rawNumFill,
        outline: rawNumOutline,
        fontFamily: numSpec.fontFamily,
        fontWeight: String(numSpec.fontWeight),
        fontStyle: numSpec.fontStyle || 'normal',
        letterSpacing: numSpec.letterSpacing,
      });
      if (design.showPlayerName) {
        slots.push({
          slotId: 'BPNT',
          text: playerLabel,
          fill: rawTextFill,
          outline: rawTextOutline,
          fontFamily: nameSpec.fontFamily,
          fontWeight: String(nameSpec.fontWeight),
          fontStyle: nameSpec.fontStyle || 'normal',
          letterSpacing: nameSpec.letterSpacing,
        });
      }
    }

    for (const slot of slots) {
      const rect = getSlotRect(svg, slot.slotId) || FALLBACK_SLOT_RECTS[slot.slotId];
      if (!rect) continue;

      const heightFactor = slot.slotId === 'PNBT' ? 1.05 : slot.slotId === 'TNT' ? 0.92 : 0.78;
      const baseSize = Math.max(12, Math.round(rect.h * heightFactor));
      const widthFactor = slot.slotId === 'PNBT' ? 1.15 : slot.slotId === 'TNT' ? 1.0 : 0.88;
      const fitSize = Math.floor((rect.w * widthFactor) / Math.max(1, slot.text.length * 0.65));
      const fontSize = Math.min(baseSize, Math.max(12, fitSize));

      let stroke = slot.outline || 'none';
      let strokeWidth = slot.outline ? Math.min(4, Math.max(2, Math.round(fontSize * 0.055))) : 0;
      if ((stroke === 'none' || !stroke) && main) {
        const auto = getAutoOutline(slot.fill, main);
        if (auto) {
          stroke = auto;
          strokeWidth = Math.min(4, Math.max(2, fontSize * 0.06));
        }
      }

      if (slot.slotId === 'TNT' && slot.layout === 'arc' && svg.includes(`id="${curvedPathId}"`)) {
        const pathD = svg.match(new RegExp(`<path[^>]*id="${curvedPathId}"[^>]*>`))?.[0]?.match(/\bd="([^"]+)"/)?.[1];
        let targetHref = `#${curvedPathId}`;
        if (pathD) {
          const dir = inspectPathDirection(pathD);
          if (dir.endX < dir.startX - 5 && dir.isCubicOnly) {
            const rev = reverseCubicPath(pathD);
            if (rev && !svg.includes(`id="${curvedRevId}"`)) {
              svg = svg.replace(
                new RegExp(`(<path[^>]*id="${curvedPathId}"[^>]*/>)`),
                `$1\n<path id="${curvedRevId}" fill="none" stroke="none" d="${rev}"/>`
              );
              targetHref = `#${curvedRevId}`;
            }
          }
          const arcLen = estimatePathLength(pathD);
          let arcFontSize = fontSize;
          if (arcLen > 0 && slot.text.length > 2) {
            const fitArc = Math.floor(arcLen / (0.81 * (slot.text.length - 1.2)));
            arcFontSize = Math.max(10, Math.min(fontSize, fitArc));
          }
          const el = `<text data-allen-slot="TNT" font-family="${escapeXml(slot.fontFamily)}" font-weight="${slot.fontWeight}" font-size="${arcFontSize}" font-style="${slot.fontStyle}" letter-spacing="${slot.letterSpacing}" fill="${slot.fill}" stroke="${stroke}" stroke-width="${strokeWidth}" paint-order="stroke"><textPath href="${targetHref}" startOffset="50%" text-anchor="middle">${escapeXml(slot.text)}</textPath></text>`;
          if (svg.includes(`id="TNT"`)) {
            svg = svg.replace(new RegExp(`(<rect[^>]*id="TNT"[^>]*/?>)`), `$1\n${el}`);
          } else {
            svg = svg.replace(/<\/svg>\s*$/, `${el}\n</svg>`);
          }
          continue;
        }
      }

      if (slot.slotId === 'TNT' && slot.layout === 'wave') {
        const midY = rect.y + rect.h * 0.62;
        const x0 = rect.x - 4;
        const w = rect.w + 8;
        const waveD = `M${x0.toFixed(1)},${midY.toFixed(1)} Q${(x0 + w * 0.25).toFixed(1)},${(midY - 9).toFixed(1)} ${(x0 + w * 0.5).toFixed(1)},${midY.toFixed(1)} T${(x0 + w).toFixed(1)},${midY.toFixed(1)}`;
        defsList.push(`<path id="${wavePathId}" d="${waveD}" fill="none"/>`);
        const el = `<text data-allen-slot="TNT" font-family="${escapeXml(slot.fontFamily)}" font-weight="${slot.fontWeight}" font-size="${fontSize}" font-style="${slot.fontStyle}" letter-spacing="${slot.letterSpacing}" fill="${slot.fill}" stroke="${stroke}" stroke-width="${strokeWidth}" paint-order="stroke"><textPath href="#${wavePathId}" startOffset="50%" text-anchor="middle">${escapeXml(slot.text)}</textPath></text>`;
        if (svg.includes(`id="TNT"`)) {
          svg = svg.replace(new RegExp(`(<rect[^>]*id="TNT"[^>]*/?>)`), `$1\n${el}`);
        } else {
          svg = svg.replace(/<\/svg>\s*$/, `${el}\n</svg>`);
        }
        continue;
      }

      const cx = rect.x + rect.w / 2;
      const cy = rect.y + rect.h / 2 + fontSize * 0.36;
      const el = `<text data-allen-slot="${slot.slotId}" x="${cx.toFixed(2)}" y="${cy.toFixed(2)}" text-anchor="middle" font-family="${escapeXml(slot.fontFamily)}" font-weight="${slot.fontWeight}" font-size="${fontSize}" font-style="${slot.fontStyle}" letter-spacing="${slot.letterSpacing}" fill="${slot.fill}" stroke="${stroke}" stroke-width="${strokeWidth}" paint-order="stroke">${escapeXml(slot.text)}</text>`;

      if (svg.includes(`id="${slot.slotId}"`)) {
        svg = svg.replace(new RegExp(`(<rect[^>]*id="${slot.slotId}"[^>]*/?>)`), `$1\n${el}`);
      } else {
        svg = svg.replace(/<\/svg>\s*$/, `${el}\n</svg>`);
      }
    }
  }

  // Inject Ghosted Mascot Watermark on Back Jersey (upper, angle === 1)
  if (!isLower && angle === 1 && design.ghostMascotId) {
    const mascot = LIVE_MASCOTS.find(
      (m) => m.id === (LEGACY_MASCOT_MAP[design.ghostMascotId!] || design.ghostMascotId)
    );
    if (mascot) {
      const ghostInner = mascot.shapes
        .map((s) => {
          const isDark =
            s.colorClass === 'color_1' ||
            s.fill.toLowerCase() === '#000000' ||
            s.fill.toLowerCase() === '#001821' ||
            s.fill.toLowerCase() === '#16130f';
          const fill = isDark ? '#000000' : '#FFFFFF';
          const ruleAttr = s.fillRule ? ` fill-rule="${s.fillRule}" clip-rule="${s.fillRule}"` : '';
          if (s.tag === 'polygon' && s.points) {
            return `<polygon points="${s.points}" fill="${fill}"/>`;
          }
          return `<path d="${s.d || ''}" fill="${fill}"${ruleAttr}/>`;
        })
        .join('');

      // Center watermark cleanly in back body zone (matching #PNBT / #MSCB center)
      const backRect = getSlotRect(svg, 'PNBT') || FALLBACK_SLOT_RECTS.PNBT;
      const ghostSize = Math.round(Math.min(vw * 0.56, vh * 0.54));
      const ghostX = Math.round(backRect.x + backRect.w / 2 - ghostSize / 2);
      const ghostY = Math.round(backRect.y + backRect.h / 2 - ghostSize * 0.36);

      const ghostTag = `<svg data-allen-logo="ghost" x="${ghostX}" y="${ghostY}" width="${ghostSize}" height="${ghostSize}" viewBox="${mascot.viewBox}" preserveAspectRatio="xMidYMid meet" opacity="0.22">${ghostInner}</svg>`;

      if (/<g\b[^>]*\bid="MSCB"[^>]*>\s*<\/g>/i.test(svg)) {
        svg = svg.replace(/(<g\b[^>]*\bid="MSCB"[^>]*>)\s*<\/g>/i, `$1${ghostTag}</g>`);
      } else if (/<g\b[^>]*\bid="MSCB"[^>]*\/>/i.test(svg)) {
        svg = svg.replace(/<g\b([^>]*\bid="MSCB"[^>]*)\/>/i, `<g$1>${ghostTag}</g>`);
      } else {
        const bodyShapes = (svg.match(/<(?:path|polygon|rect)\b[^>]*\bbody_color\b[^>]*?\/?>/gi) || [])
          .filter((shape) => !/\bfill\s*=\s*["']none["']/i.test(shape))
          .map((shape) => shape.replace(/ (?:id|class|style|fill|stroke)="[^"]*"/gi, ''))
          .join('');
        const clipId = `allen-ghost-clip-${safeCellKey}`;
        if (bodyShapes) {
          defsList.push(`<clipPath id="${clipId}" clipPathUnits="userSpaceOnUse">${bodyShapes}</clipPath>`);
        }
        const wrapped = bodyShapes ? `<g clip-path="url(#${clipId})">${ghostTag}</g>` : ghostTag;
        const pnbtRe = /(<rect\b[^>]*\bid="PNBT"\b[^>]*\/?>)/;
        if (pnbtRe.test(svg)) {
          svg = svg.replace(pnbtRe, `${wrapped}\n$1`);
        } else {
          svg = svg.replace(/<\/svg>\s*$/, `${wrapped}\n</svg>`);
        }
      }
    }
  }

  // Inject Team Logo (built-in mascot vector OR uploaded data URL) into placement rect
  if (angle < 2 && (design.logoId || design.logoDataUrl)) {
    const placement = design.logoPlacement || 'Left Chest';
    const rectIds = PLACEMENT_RECT_MAP[placement] || [];
    for (const rid of rectIds) {
      const rect = getSlotRect(svg, rid);
      if (!rect) continue;

      let injected = '';
      if (design.logoDataUrl) {
        injected = `<image href="${escapeXml(design.logoDataUrl)}" x="${rect.x.toFixed(2)}" y="${rect.y.toFixed(2)}" width="${rect.w}" height="${rect.h}" preserveAspectRatio="xMidYMid meet"/>`;
      } else if (design.logoId) {
        const mascotSvg = mascotToSvgString(design.logoId);
        if (mascotSvg) {
          const mOpen = mascotSvg.match(/<svg\b[^>]*>/);
          if (mOpen) {
            const vb = mOpen[0].match(/viewBox="([^"]*)"/i)?.[1] ?? '0 0 360 360';
            const inner = mascotSvg.slice(mOpen.index! + mOpen[0].length, mascotSvg.lastIndexOf('</svg>'));
            injected = `<svg data-allen-logo="${rid}" x="${rect.x.toFixed(2)}" y="${rect.y.toFixed(2)}" width="${rect.w}" height="${rect.h}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
          }
        }
      }

      if (injected) {
        svg = svg.replace(new RegExp(`(<rect[^>]*\\bid="${rid}"[^>]*/?>)`), `$1\n${injected}`);
      }
    }
  }

  // Prepend <defs> & <style data-allen-recolor> inside root <svg> and update root attributes
  const defsBlock = defsList.length > 0 ? `<defs>\n${defsList.join('\n')}\n</defs>\n` : '';
  const styleBlock = `<style data-allen-recolor="true">\n${zoneRules.join('\n')}\n</style>`;

  svg = svg.replace(/<svg\b([^>]*)>/, (_full, attrs: string) => {
    let nextAttrs = attrs;
    const setAttr = (name: string, val: string) => {
      const re = new RegExp(`\\b${name}="[^"]*"`, 'i');
      nextAttrs = re.test(nextAttrs)
        ? nextAttrs.replace(re, `${name}="${val}"`)
        : `${nextAttrs} ${name}="${val}"`;
    };
    if (/\bclass="([^"]*)"/.test(nextAttrs)) {
      nextAttrs = nextAttrs.replace(/\bclass="([^"]*)"/, `class="$1 ${scopeClass}"`);
    } else {
      nextAttrs = `${nextAttrs} class="${scopeClass}"`;
    }
    setAttr('viewBox', viewBox);
    setAttr('width', '100%');
    setAttr('height', '100%');
    setAttr('overflow', 'hidden');
    setAttr('preserveAspectRatio', 'xMidYMid meet');
    return `<svg${nextAttrs}>\n${defsBlock}${styleBlock}`;
  });

  return { svgMarkup: svg, cssVars, viewBox };
}
