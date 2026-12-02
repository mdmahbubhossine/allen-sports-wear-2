import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DESIGN_TEMPLATES } from './builderCatalog';
import {
  ALLEN_VIEWBOXES,
  buildAllenGradientDef,
  buildAllenPatternDef,
  getAutoOutline,
  getContrastingInk,
  processAllenUniformSvg,
  resolveTemplateFiles,
  type AllenPatternKey,
} from './allenSvgProcessor';
import type { UniformDesignConfig } from './domain';

const OPTION_SVG_DIR = path.resolve(process.cwd(), 'src/assets/option_svg');

const BASE_DESIGN: UniformDesignConfig = {
  designTemplateId: 'bsk-burnt-ember',
  designTemplateName: 'Burnt Ember',
  primaryColor: '#EC1C2D',
  secondaryColor: '#D1D3D4',
  accentColor: '#000000',
  pattern: 'Shoulder Arc',
  patternOverlay: 'None',
  gradientEnabled: false,
  gradientColor: '#000000',
  fontStyle: 'BLOCK',
  numberFontStyle: 'BLOCK',
  teamText: 'ALLEN',
  textFillColor: '#D1D3D4',
  textOutlineColor: '#000000',
  numberFillColor: '#D1D3D4',
  numberOutlineColor: '#000000',
  textLayout: 'Arc',
  showPlayerName: false,
  includeShorts: true,
};

test('every DesignTemplate upperSvgFile and lowerSvgFile exists on disk in src/assets/option_svg', () => {
  for (const tpl of DESIGN_TEMPLATES) {
    const upperPath = path.join(OPTION_SVG_DIR, tpl.upperSvgFile);
    assert.ok(fs.existsSync(upperPath), `Missing upperSvgFile for ${tpl.id}: ${tpl.upperSvgFile}`);
    if (tpl.lowerSvgFile) {
      const lowerPath = path.join(OPTION_SVG_DIR, tpl.lowerSvgFile);
      assert.ok(fs.existsSync(lowerPath), `Missing lowerSvgFile for ${tpl.id}: ${tpl.lowerSvgFile}`);
    }
  }
});

test('resolveTemplateFiles returns Burnt Ember files by default and falls back by sport', () => {
  const bsk = resolveTemplateFiles('Basketball', 'bsk-burnt-ember');
  assert.equal(bsk.upperSvgFile, 'Basketball-PRO-242upper.svg');
  assert.equal(bsk.lowerSvgFile, 'Basketball-PRO-242-lower.svg');
  assert.equal(bsk.panelKey, 'basketball');

  const fb = resolveTemplateFiles('Football');
  assert.equal(fb.panelKey, 'football');
  assert.equal(fb.upperSvgFile, 'Football-PRO-213-Upper.svg');
});

test('luminance helpers return expected ink and auto-outline colors', () => {
  assert.equal(getContrastingInk('#FFFFFF'), '#16130f');
  assert.equal(getContrastingInk('#000000'), '#FFFFFF');
  assert.equal(getAutoOutline('#000000', '#111111'), '#FFFFFF');
  assert.equal(getAutoOutline('#FFFFFF', '#EFEFEF'), '#16130f');
  assert.equal(getAutoOutline('#FFFFFF', '#000000'), null);
});

test('buildAllenGradientDef and all 15 buildAllenPatternDef render valid SVG defs', () => {
  const grad = buildAllenGradientDef('body_color', '#EC1C2D', '#000000', 'c1', {
    x: 5,
    y: 24,
    w: 410,
    h: 412,
  });
  assert.match(grad, /<linearGradient id="zc-g-body-color-c1"/);

  const keys: AllenPatternKey[] = [
    'diamond',
    'stripe',
    'hex',
    'crosshatch',
    'grid',
    'vertical',
    'horizontal',
    'dots',
    'chevron',
    'weave',
    'prism',
    'rope',
    'scratched',
    'swerve',
    'memphis',
  ];
  for (const key of keys) {
    const def = buildAllenPatternDef('body_color', key, 'cell');
    assert.match(def, /^<pattern id="zc-p-body-color-cell"/);
    assert.match(def, /<\/pattern>$/);
  }
});

test('processAllenUniformSvg processes Basketball-PRO-242upper cleanly with Arc text, pattern, logo, and ghost mascot', () => {
  const rawUpper = fs.readFileSync(path.join(OPTION_SVG_DIR, 'Basketball-PRO-242upper.svg'), 'utf8');

  const frontRes = processAllenUniformSvg(rawUpper, {
    sport: 'Basketball',
    panelKey: 'basketball',
    isLower: false,
    angle: 0,
    cellKey: 'frontA',
    design: {
      ...BASE_DESIGN,
      primaryColor: '#20374B',
      teamText: 'PANTHERS',
      patternOverlay: 'Diamond',
      logoId: 'aviation-1',
      logoPlacement: 'Left Chest',
    },
    playerNumber: '10',
    playerName: 'SMITH',
  });

  assert.equal(frontRes.viewBox, ALLEN_VIEWBOXES.basketball.upper[0]);
  assert.equal(frontRes.cssVars['--zc-body_color'], '#20374B');
  assert.ok(!frontRes.svgMarkup.includes('tansparent'));
  assert.ok(frontRes.svgMarkup.includes('id="zc-p-body-color-frontA"'));
  assert.ok(frontRes.svgMarkup.includes('data-allen-slot="TNT"'));
  assert.ok(frontRes.svgMarkup.includes('>PANTHERS</textPath>'));
  assert.ok(frontRes.svgMarkup.includes('data-allen-slot="PNFT"'));
  assert.ok(frontRes.svgMarkup.includes('>10</text>'));
  assert.ok(frontRes.svgMarkup.includes('data-allen-logo="TFLR"'));
  assert.ok(frontRes.svgMarkup.includes('SVGID_top_2___frontA'));

  const backRes = processAllenUniformSvg(rawUpper, {
    sport: 'Basketball',
    panelKey: 'basketball',
    isLower: false,
    angle: 1,
    cellKey: 'backA',
    design: {
      ...BASE_DESIGN,
      primaryColor: '#20374B',
      showPlayerName: true,
      ghostMascotId: 'bears-1',
    },
    playerNumber: '10',
    playerName: 'SMITH',
  });

  assert.equal(backRes.viewBox, ALLEN_VIEWBOXES.basketball.upper[1]);
  assert.ok(backRes.svgMarkup.includes('data-allen-slot="PNBT"'));
  assert.ok(backRes.svgMarkup.includes('data-allen-slot="BPNT"'));
  assert.ok(backRes.svgMarkup.includes('>SMITH</text>'));
  assert.ok(backRes.svgMarkup.includes('data-allen-logo="ghost"'));
  assert.ok(backRes.svgMarkup.includes('opacity="0.22"'));
  assert.ok(backRes.svgMarkup.includes('<g id="MSCB"><svg data-allen-logo="ghost"'));
  assert.ok(backRes.svgMarkup.includes('text:not([data-allen-slot]){display:none !important;}'));
});

test('processAllenUniformSvg switches Straight and Wave text layouts cleanly and slices lower viewBox', () => {
  const rawUpper = fs.readFileSync(path.join(OPTION_SVG_DIR, 'Basketball-PRO-242upper.svg'), 'utf8');
  const rawLower = fs.readFileSync(path.join(OPTION_SVG_DIR, 'Basketball-PRO-242-lower.svg'), 'utf8');

  const straight = processAllenUniformSvg(rawUpper, {
    sport: 'Basketball',
    panelKey: 'basketball',
    isLower: false,
    angle: 0,
    cellKey: 'str',
    design: { ...BASE_DESIGN, textLayout: 'Straight', teamText: 'HAWKS' },
    playerNumber: '7',
    playerName: 'DOE',
  });
  assert.ok(straight.svgMarkup.includes('data-allen-slot="TNT"'));
  assert.ok(straight.svgMarkup.includes('>HAWKS</text>'));
  assert.ok(!straight.svgMarkup.includes('>HAWKS</textPath>'));

  const wave = processAllenUniformSvg(rawUpper, {
    sport: 'Basketball',
    panelKey: 'basketball',
    isLower: false,
    angle: 0,
    cellKey: 'wav',
    design: { ...BASE_DESIGN, textLayout: 'Wave', teamText: 'HAWKS' },
    playerNumber: '7',
    playerName: 'DOE',
  });
  assert.ok(wave.svgMarkup.includes('href="#wave-text-wav"'));

  const shortsSide = processAllenUniformSvg(rawLower, {
    sport: 'Basketball',
    panelKey: 'basketball',
    isLower: true,
    angle: 2,
    cellKey: 'sh2',
    design: BASE_DESIGN,
    playerNumber: '7',
    playerName: 'DOE',
  });
  assert.equal(shortsSide.viewBox, ALLEN_VIEWBOXES.basketball.lower[2]);
});
