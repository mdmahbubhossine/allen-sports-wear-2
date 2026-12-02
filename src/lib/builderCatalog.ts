import type { SportName } from './domain';

export interface BuilderColor {
  name: string;
  hex: string;
}

export const PRIMARY_BUILDER_COLORS: BuilderColor[] = [
  { name: 'Baby Blue', hex: '#83C7E5' },
  { name: 'Black', hex: '#000000' },
  { name: 'Blue', hex: '#0C78BD' },
  { name: 'Brown', hex: '#3D261F' },
  { name: 'Canary Yellow', hex: '#FFEC00' },
  { name: 'Columbia Blue', hex: '#3B8ACC' },
  { name: 'Forest Green', hex: '#025F52' },
  { name: 'Gold', hex: '#FFD700' },
  { name: 'Gray', hex: '#808080' },
  { name: 'Hot Pink', hex: '#E4128E' },
  { name: 'Kelly Green', hex: '#00A859' },
  { name: 'Maroon', hex: '#66002A' },
  { name: 'Navy Blue', hex: '#20374B' },
  { name: 'Neon Green', hex: '#C8FF00' },
  { name: 'Orange', hex: '#FF5500' },
  { name: 'Pink', hex: '#F794E0' },
  { name: 'Purple', hex: '#5B138F' },
  { name: 'Red', hex: '#C90000' },
  { name: 'Royal Blue', hex: '#006EAC' },
  { name: 'Silver', hex: '#BFBFBF' },
  { name: 'Teal', hex: '#0DA896' },
  { name: 'White', hex: '#FFFFFF' },
];

export const EXTENDED_BUILDER_COLORS: BuilderColor[] = [
  { name: 'Athletic Orange', hex: '#F05323' },
  { name: 'Athletic Red', hex: '#EC1C2D' },
  { name: 'Beige', hex: '#DFB795' },
  { name: 'Brick', hex: '#974B2D' },
  { name: 'Camo Brown', hex: '#7D6957' },
  { name: 'Camo Green', hex: '#5D6335' },
  { name: 'Camo Wheat', hex: '#CDC592' },
  { name: 'Dark Cardinal', hex: '#7A222F' },
  { name: 'Dark Grey', hex: '#414042' },
  { name: 'Dark Purple', hex: '#3D1951' },
  { name: 'Light Gray', hex: '#D1D3D4' },
  { name: 'Mine Shaft', hex: '#373435' },
  { name: 'Neon Pink', hex: '#EE4C9B' },
  { name: 'Neon Yellow', hex: '#E3E52C' },
  { name: 'Old Gold', hex: '#A58E31' },
  { name: 'Aqua', hex: '#009CA0' },
  { name: 'Athletic Gold', hex: '#FFAA00' },
  { name: 'Cardinal Red', hex: '#890000' },
  { name: 'Fuschia', hex: '#BA2497' },
  { name: 'Lime Green', hex: '#32CD32' },
  { name: 'Orange Red', hex: '#FF4400' },
  { name: 'Texas Orange', hex: '#AA5509' },
  { name: 'Vegas Gold', hex: '#CCB966' },
];

export const ALL_BUILDER_COLORS: BuilderColor[] = [
  ...PRIMARY_BUILDER_COLORS,
  ...EXTENDED_BUILDER_COLORS,
];

export function findColorName(hex: string): string {
  const norm = hex.trim().toUpperCase();
  const match = ALL_BUILDER_COLORS.find((c) => c.hex.toUpperCase() === norm);
  return match ? match.name : norm;
}

export const BUILDER_PATTERN_OVERLAYS = [
  'None',
  'Diamond',
  'Stripe',
  'Hex',
  'Cross',
  'Grid',
  'Vertical',
  'Horizontal',
  'Dots',
  'Chevron',
  'Weave',
  'Prism',
  'Rope',
  'Lines',
  'Swerve',
  'Memphis',
] as const;

export type BuilderPatternOverlay = (typeof BUILDER_PATTERN_OVERLAYS)[number];

export interface BuilderFontDef {
  id: string;
  label: string;
  fontFamily: string;
  fontWeight: number;
  fontStyle?: 'normal' | 'italic';
  letterSpacing: string;
  extended?: boolean;
}

export const BUILDER_FONTS: BuilderFontDef[] = [
  { id: 'BLOCK', label: 'BLOCK', fontFamily: '"Archivo Black", Impact, sans-serif', fontWeight: 900, letterSpacing: '0.04em' },
  { id: 'ATHLETIC', label: 'ATHLETIC', fontFamily: '"Archivo Black", sans-serif', fontWeight: 900, letterSpacing: '0.08em' },
  { id: 'AARDVARK', label: 'AARDVARK', fontFamily: 'Impact, "Archivo Black", sans-serif', fontWeight: 900, letterSpacing: '0.02em' },
  { id: 'JAGUAR', label: 'JAGUAR', fontFamily: '"Archivo", sans-serif', fontWeight: 700, letterSpacing: '0.14em' },
  { id: 'SERPENTINE', label: 'SERPENTINE', fontFamily: '"Archivo Black", sans-serif', fontWeight: 900, fontStyle: 'italic', letterSpacing: '0.06em' },
  { id: 'BEBAS', label: 'BEBAS', fontFamily: 'Impact, "Arial Narrow", sans-serif', fontWeight: 800, letterSpacing: '0.09em' },
  { id: 'ALDO', label: 'ALDO', fontFamily: '"Archivo", sans-serif', fontWeight: 800, letterSpacing: '0.06em' },
  { id: 'AIR', label: 'AIR', fontFamily: '"Archivo", sans-serif', fontWeight: 600, fontStyle: 'italic', letterSpacing: '0.12em' },
  { id: 'SPIKE', label: 'SPIKE', fontFamily: '"Archivo Black", sans-serif', fontWeight: 900, letterSpacing: '0.05em' },
  { id: 'COLLEGIATE', label: 'COLLEGIATE', fontFamily: 'Georgia, serif', fontWeight: 900, letterSpacing: '0.06em' },
  { id: 'BOSOX', label: 'BOSOX', fontFamily: 'Georgia, serif', fontWeight: 800, letterSpacing: '0.04em' },
  { id: 'VARSITY', label: 'VARSITY', fontFamily: '"Archivo Black", serif', fontWeight: 900, letterSpacing: '0.05em', extended: true },
  { id: 'SCRIPT', label: 'SCRIPT', fontFamily: '"Newsreader", Georgia, serif', fontWeight: 600, fontStyle: 'italic', letterSpacing: '0.02em', extended: true },
  { id: 'OUTLAW', label: 'OUTLAW', fontFamily: 'Impact, sans-serif', fontWeight: 900, fontStyle: 'italic', letterSpacing: '0.08em', extended: true },
  { id: 'TITAN', label: 'TITAN', fontFamily: '"Archivo Black", sans-serif', fontWeight: 900, letterSpacing: '0.1em', extended: true },
];

export type CutLayoutStyle =
  | 'side-velocity'
  | 'shoulder-arc'
  | 'classic-trim'
  | 'pinstripe'
  | 'split-chest'
  | 'chevron-bolt'
  | 'hoops-stripe';

export type AllenPanelKey =
  | 'basketball'
  | 'football'
  | 'baseball'
  | 'softball'
  | 'soccer'
  | 'cheerleading'
  | 'cheer-dance'
  | 'flag-football';

export interface DesignTemplate {
  id: string;
  name: string;
  sport: SportName;
  cutStyle: CutLayoutStyle;
  mainColor: string;
  accent1Color: string;
  accent2Color: string;
  sampleNumber: string;
  patternOverlay?: BuilderPatternOverlay;
  upperSvgFile: string;
  lowerSvgFile?: string;
  panelKey?: AllenPanelKey;
}

export const DESIGN_TEMPLATES: DesignTemplate[] = [
  // Basketball (Default Burnt Ember first — BSK-242)
  { id: 'bsk-burnt-ember', name: 'Burnt Ember', sport: 'Basketball', cutStyle: 'shoulder-arc', mainColor: '#EC1C2D', accent1Color: '#D1D3D4', accent2Color: '#000000', sampleNumber: '23', upperSvgFile: 'Basketball-PRO-242upper.svg', lowerSvgFile: 'Basketball-PRO-242-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-desert-mirage', name: 'Desert Mirage', sport: 'Basketball', cutStyle: 'classic-trim', mainColor: '#DFD9C9', accent1Color: '#3B8ACC', accent2Color: '#20374B', sampleNumber: '23', upperSvgFile: 'basketball-uniform-pro-207-Upper-1.svg', lowerSvgFile: 'basketball-uniform-pro-207-Bottom.svg', panelKey: 'basketball' },
  { id: 'bsk-solar-beam', name: 'Solar Beam', sport: 'Basketball', cutStyle: 'shoulder-arc', mainColor: '#FFFFFF', accent1Color: '#FFD700', accent2Color: '#000000', sampleNumber: '24', upperSvgFile: 'Basketball-PRO-225 Upper.svg', lowerSvgFile: 'Basketball-PRO-225 Lower.svg', panelKey: 'basketball' },
  { id: 'bsk-fast-break', name: 'Fast Break', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#66002A', accent1Color: '#FFFFFF', accent2Color: '#D1D3D4', sampleNumber: '8', upperSvgFile: 'Basketball-PRO-226-02-upper.svg', lowerSvgFile: 'Basketball-PRO-226-03-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-skybreak', name: 'Skybreak', sport: 'Basketball', cutStyle: 'classic-trim', mainColor: '#00AEEF', accent1Color: '#FFFFFF', accent2Color: '#000000', sampleNumber: '8', upperSvgFile: 'Basketball-Uniform-PRO-227-02.svg', lowerSvgFile: 'Basketball-Uniform-PRO-227-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-glacier-edge', name: 'Glacier Edge', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#5B138F', accent1Color: '#FFFFFF', accent2Color: '#83C7E5', sampleNumber: '24', upperSvgFile: 'Basketball-PRO-228-Upper.svg', lowerSvgFile: 'Basketball-PRO-228-Lower.svg', panelKey: 'basketball' },
  { id: 'bsk-solar-flare', name: 'Solar Flare', sport: 'Basketball', cutStyle: 'shoulder-arc', mainColor: '#FFAA00', accent1Color: '#000000', accent2Color: '#FFFFFF', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-230-upper.svg', lowerSvgFile: 'basketball-uniform-pro-230-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-forest-fury', name: 'Forest Fury', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#025F52', accent1Color: '#FFFFFF', accent2Color: '#00A859', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-231-upper.svg', lowerSvgFile: 'basketball-uniform-pro-231-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-amber-rush', name: 'Amber Rush', sport: 'Basketball', cutStyle: 'chevron-bolt', mainColor: '#F05323', accent1Color: '#FFFFFF', accent2Color: '#D1D3D4', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-232-upper.svg', lowerSvgFile: 'basketball-uniform-pro-232-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-flame-burst', name: 'Flame Burst', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#FF5500', accent1Color: '#000000', accent2Color: '#FFFFFF', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-233-upper.svg', lowerSvgFile: 'basketball-uniform-pro-233-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-maroon-mist', name: 'Maroon Mist', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#FFFFFF', accent1Color: '#66002A', accent2Color: '#000000', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-235-upper.svg', lowerSvgFile: 'basketball-uniform-pro-235-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-everguard', name: 'Everguard', sport: 'Basketball', cutStyle: 'shoulder-arc', mainColor: '#025F52', accent1Color: '#CCB966', accent2Color: '#FFFFFF', sampleNumber: '24', upperSvgFile: 'BSKU-PRO-236-02.svg', lowerSvgFile: 'Basketball-PRO-236- Lower.svg', panelKey: 'basketball' },
  { id: 'bsk-icy-onyx', name: 'Icy Onyx', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#000000', accent1Color: '#83C7E5', accent2Color: '#FFFFFF', sampleNumber: '24', upperSvgFile: 'Basketball-PRO-237-Upper.svg', lowerSvgFile: 'Basketball-PRO-237-Lower.svg', panelKey: 'basketball' },
  { id: 'bsk-onyx', name: 'Onyx', sport: 'Basketball', cutStyle: 'classic-trim', mainColor: '#1B1D1C', accent1Color: '#808080', accent2Color: '#FFFFFF', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-238-upper.svg', lowerSvgFile: 'basketball-uniform-pro-238-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-azure-bolt', name: 'Azure Bolt', sport: 'Basketball', cutStyle: 'chevron-bolt', mainColor: '#0C78BD', accent1Color: '#FFFFFF', accent2Color: '#20374B', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-239-upper-1.svg', lowerSvgFile: 'basketball-uniform-pro-239-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-crimson-tide', name: 'Crimson Tide', sport: 'Basketball', cutStyle: 'split-chest', mainColor: '#66002A', accent1Color: '#808080', accent2Color: '#FFFFFF', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-240-upper.svg', lowerSvgFile: 'basketball-uniform-pro-240-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-midnight-blaze', name: 'Midnight Blaze', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#006EAC', accent1Color: '#FF5500', accent2Color: '#FFFFFF', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-241-upper.svg', lowerSvgFile: 'basketball-uniform-pro-241-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-shadow-split', name: 'Shadow Split', sport: 'Basketball', cutStyle: 'split-chest', mainColor: '#FFFFFF', accent1Color: '#20374B', accent2Color: '#000000', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-243-upper.svg', lowerSvgFile: 'basketball-uniform-pro-243-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-arctic-eclipse', name: 'Arctic Eclipse', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#FFFFFF', accent1Color: '#5B138F', accent2Color: '#000000', sampleNumber: '24', upperSvgFile: 'Basketball-PRO-244-Upper.svg', lowerSvgFile: 'Basketball-PRO-244-Lower.svg', panelKey: 'basketball' },
  { id: 'bsk-emerald-surge', name: 'Emerald Surge', sport: 'Basketball', cutStyle: 'shoulder-arc', mainColor: '#FFFFFF', accent1Color: '#32CD32', accent2Color: '#000000', sampleNumber: '8', upperSvgFile: 'basketball-uniform-pro-245-upper.svg', lowerSvgFile: 'basketball-uniform-pro-245-lower.svg', panelKey: 'basketball' },
  { id: 'bsk-ember-arc', name: 'Ember Arc', sport: 'Basketball', cutStyle: 'shoulder-arc', mainColor: '#FF5500', accent1Color: '#FFFFFF', accent2Color: '#000000', sampleNumber: '23', upperSvgFile: 'Basketball-EL-515 template Upper.svg', lowerSvgFile: 'Basketball-EL-515 template Lower.svg', panelKey: 'basketball' },
  { id: 'bsk-navy-ember', name: 'Navy Ember', sport: 'Basketball', cutStyle: 'side-velocity', mainColor: '#20374B', accent1Color: '#EC1C2D', accent2Color: '#FFFFFF', sampleNumber: '23', upperSvgFile: 'Basketball-EL-513 Upper.svg', lowerSvgFile: 'Basketball-EL-513 Lower Sample.svg', panelKey: 'basketball' },
  { id: 'bsk-thunderline', name: 'Thunderline', sport: 'Basketball', cutStyle: 'chevron-bolt', mainColor: '#000000', accent1Color: '#FFEC00', accent2Color: '#FFFFFF', sampleNumber: '23', upperSvgFile: 'Basketball-PRO-251-Upper.svg', lowerSvgFile: 'Basketball-PRO-251-Lower.svg', panelKey: 'basketball' },
  // Football
  { id: 'fb-ironstrike', name: 'Ironstrike', sport: 'Football', cutStyle: 'shoulder-arc', mainColor: '#414042', accent1Color: '#CCB966', accent2Color: '#000000', sampleNumber: '52', upperSvgFile: 'Football-PRO-213-Upper.svg', lowerSvgFile: 'Football-PRO-213-Lower.svg', panelKey: 'football' },
  { id: 'fb-midnight', name: 'Midnight', sport: 'Football', cutStyle: 'side-velocity', mainColor: '#000000', accent1Color: '#0C78BD', accent2Color: '#FFFFFF', sampleNumber: '12', upperSvgFile: 'Football-PRO-209-upper.svg', lowerSvgFile: 'Football-PRO-209-Lower.svg', panelKey: 'football' },
  { id: 'fb-maroon-blitz', name: 'Maroon Blitz', sport: 'Football', cutStyle: 'chevron-bolt', mainColor: '#66002A', accent1Color: '#FFFFFF', accent2Color: '#CCB966', sampleNumber: '7', upperSvgFile: 'FBLU-PRO-210-Upper.svg', lowerSvgFile: 'FBLU-PRO-210-Bottom-1.svg', panelKey: 'football' },
  { id: 'fb-sandstorm', name: 'Sandstorm', sport: 'Football', cutStyle: 'classic-trim', mainColor: '#DFB795', accent1Color: '#3D261F', accent2Color: '#FFFFFF', sampleNumber: '21', upperSvgFile: 'Football-Uniform-PRO-218-02.svg', lowerSvgFile: 'Football-PRO-213-Lower.svg', panelKey: 'football' },
  { id: 'fb-ironclad', name: 'Ironclad Gold', sport: 'Football', cutStyle: 'shoulder-arc', mainColor: '#000000', accent1Color: '#CCB966', accent2Color: '#FFFFFF', sampleNumber: '88', upperSvgFile: 'Football-PRO-212-upper.svg', lowerSvgFile: 'Football-PRO-212-lower.svg', panelKey: 'football' },
  { id: 'fb-redzone', name: 'Redzone Blitz', sport: 'Football', cutStyle: 'chevron-bolt', mainColor: '#C90000', accent1Color: '#FFFFFF', accent2Color: '#000000', sampleNumber: '12', upperSvgFile: 'Football-Pro-207-Upper - 1.svg', lowerSvgFile: 'Football-Pro-207-Bottom.svg', panelKey: 'football' },
  // Baseball
  { id: 'bsb-emerald-edge', name: 'Emerald Edge', sport: 'Baseball', cutStyle: 'shoulder-arc', mainColor: '#FFFFFF', accent1Color: '#025F52', accent2Color: '#CCB966', sampleNumber: '14', upperSvgFile: 'baseball-uniform-pro-211-upper.svg', lowerSvgFile: 'baseball-uniform-pro-211-lower.svg', panelKey: 'baseball' },
  { id: 'bsb-onyx-fury', name: 'Onyx Fury', sport: 'Baseball', cutStyle: 'side-velocity', mainColor: '#1B1D1C', accent1Color: '#EC1C2D', accent2Color: '#FFFFFF', sampleNumber: '24', upperSvgFile: 'Baseball-PRO-214-Upper.svg', lowerSvgFile: 'Baseball-PRO-214-Lower.svg', panelKey: 'baseball' },
  { id: 'bsb-sapphire-storm', name: 'Sapphire Storm', sport: 'Baseball', cutStyle: 'classic-trim', mainColor: '#006EAC', accent1Color: '#FFFFFF', accent2Color: '#83C7E5', sampleNumber: '9', upperSvgFile: 'Baseball-PRO-221-Upper.svg', lowerSvgFile: 'Baseball-PRO-221-Lower.svg', panelKey: 'baseball' },
  { id: 'bsb-azure-force', name: 'Azure Force', sport: 'Baseball', cutStyle: 'split-chest', mainColor: '#FFFFFF', accent1Color: '#0C78BD', accent2Color: '#20374B', sampleNumber: '11', upperSvgFile: 'Baseball-Uniform-PRO-225-upper.svg', lowerSvgFile: 'Baseball-Uniform-PRO-225-lower.svg', panelKey: 'baseball' },
  { id: 'bsb-pinstripe', name: 'Scarlet Blaze', sport: 'Baseball', cutStyle: 'pinstripe', mainColor: '#FFFFFF', accent1Color: '#20374B', accent2Color: '#C90000', sampleNumber: '14', upperSvgFile: 'Baseball-PRO-204-02-upper.svg', lowerSvgFile: 'Baseball-PRO-204-03-lower.svg', panelKey: 'baseball' },
  // Softball
  { id: 'sft-fastpitch', name: 'Fastpitch Ember', sport: 'Softball', cutStyle: 'side-velocity', mainColor: '#000000', accent1Color: '#FF5500', accent2Color: '#FFFFFF', sampleNumber: '11', upperSvgFile: 'Softball-PRO-217-Upper.svg', lowerSvgFile: 'Softball-PRO-217-Lower.svg', panelKey: 'softball' },
  { id: 'sft-neon-strike', name: 'Neon Strike', sport: 'Softball', cutStyle: 'chevron-bolt', mainColor: '#20374B', accent1Color: '#C8FF00', accent2Color: '#FFFFFF', sampleNumber: '4', upperSvgFile: 'Softball-PRO-222-Upper.svg', lowerSvgFile: 'Softball-PRO-222-lower.svg', panelKey: 'softball' },
  { id: 'sft-vortex', name: 'Vortex', sport: 'Softball', cutStyle: 'shoulder-arc', mainColor: '#5B138F', accent1Color: '#FFFFFF', accent2Color: '#F794E0', sampleNumber: '18', upperSvgFile: 'Softball-Uniform-PRO-223-Upper.svg', lowerSvgFile: 'Softball-Uniform-PRO-223-Lower.svg', panelKey: 'softball' },
  { id: 'sft-violet-wave', name: 'Violet Wave', sport: 'Softball', cutStyle: 'classic-trim', mainColor: '#FFFFFF', accent1Color: '#5B138F', accent2Color: '#000000', sampleNumber: '22', upperSvgFile: 'Softball-Uniform-PRO-224-Upper.svg', lowerSvgFile: 'Softball-Uniform-PRO-224-Lower.svg', panelKey: 'softball' },
  // Soccer
  { id: 'soc-bluewave', name: 'Bluewave', sport: 'Soccer', cutStyle: 'hoops-stripe', mainColor: '#0C78BD', accent1Color: '#FFFFFF', accent2Color: '#20374B', sampleNumber: '10', upperSvgFile: 'Soccer-Uniform-009-01a.svg', lowerSvgFile: 'Soccer-Uniform-009-02d.svg', panelKey: 'soccer' },
  { id: 'soc-crimson-maze', name: 'Crimson Maze', sport: 'Soccer', cutStyle: 'chevron-bolt', mainColor: '#C90000', accent1Color: '#FFFFFF', accent2Color: '#000000', sampleNumber: '19', upperSvgFile: 'Soccer-Uniform-005-01b.svg', lowerSvgFile: 'Soccer-Uniform-005-02c.svg', panelKey: 'soccer' },
  { id: 'soc-eclipse', name: 'Eclipse', sport: 'Soccer', cutStyle: 'split-chest', mainColor: '#1B1D1C', accent1Color: '#FFAA00', accent2Color: '#FFFFFF', sampleNumber: '7', upperSvgFile: 'Soccer-Uniform-006-01g.svg', lowerSvgFile: 'Soccer-Uniform-006-02a.svg', panelKey: 'soccer' },
  { id: 'soc-patriot', name: 'Patriot', sport: 'Soccer', cutStyle: 'side-velocity', mainColor: '#FFFFFF', accent1Color: '#20374B', accent2Color: '#C90000', sampleNumber: '9', upperSvgFile: 'Soccer-Uniform-001-01g.svg', lowerSvgFile: 'Soccer-Uniform-001-shorts-a.svg', panelKey: 'soccer' },
  // Volleyball
  { id: 'vb-storm-blue', name: 'Court Storm', sport: 'Volleyball', cutStyle: 'side-velocity', mainColor: '#006EAC', accent1Color: '#FFFFFF', accent2Color: '#000000', sampleNumber: '7', upperSvgFile: 'Volleyball-Uniform-007-top.svg', lowerSvgFile: 'Volleyball-Uniform-007-bot-02a.svg', panelKey: 'cheer-dance' },
  { id: 'vb-pink-ace', name: 'Ace Magenta', sport: 'Volleyball', cutStyle: 'chevron-bolt', mainColor: '#414042', accent1Color: '#E4128E', accent2Color: '#FFFFFF', sampleNumber: '24', upperSvgFile: 'Volleyball-Uniform-008.svg', lowerSvgFile: 'Volleyball-Uniform-007-bot-02a.svg', panelKey: 'cheer-dance' },
  { id: 'vb-skystrike', name: 'Skystrike', sport: 'Volleyball', cutStyle: 'shoulder-arc', mainColor: '#83C7E5', accent1Color: '#20374B', accent2Color: '#FFFFFF', sampleNumber: '12', upperSvgFile: 'Volleyball-Uniform-009 - c.svg', lowerSvgFile: 'Volleyball-Uniform-007-bot-02a.svg', panelKey: 'cheer-dance' },
  // Cheerleading
  { id: 'chr-bears', name: 'Bears', sport: 'Cheerleading', cutStyle: 'chevron-bolt', mainColor: '#20374B', accent1Color: '#FF5500', accent2Color: '#FFFFFF', sampleNumber: '1', upperSvgFile: 'Bears-top.svg', lowerSvgFile: 'Bears-skirt.svg', panelKey: 'cheerleading' },
  { id: 'chr-bucs', name: 'Bucs', sport: 'Cheerleading', cutStyle: 'classic-trim', mainColor: '#C90000', accent1Color: '#FFFFFF', accent2Color: '#000000', sampleNumber: '1', upperSvgFile: 'Bucs-top.svg', lowerSvgFile: 'Bucs-skirt.svg', panelKey: 'cheerleading' },
  { id: 'chr-sharks', name: 'Sharks', sport: 'Cheerleading', cutStyle: 'side-velocity', mainColor: '#0DA896', accent1Color: '#FFFFFF', accent2Color: '#000000', sampleNumber: '1', upperSvgFile: 'Sharks-01-Jersey.svg', lowerSvgFile: 'Sharks-02-Shorts.svg', panelKey: 'cheerleading' },
  { id: 'chr-rays', name: 'Rays', sport: 'Cheerleading', cutStyle: 'split-chest', mainColor: '#FFFFFF', accent1Color: '#006EAC', accent2Color: '#83C7E5', sampleNumber: '1', upperSvgFile: 'cheer rays turnaround-02-upper.svg', lowerSvgFile: 'cheer-rays turnaround-03-lower.svg', panelKey: 'cheerleading' },
  // Flag Football
  { id: 'flg-copper-blaze', name: 'Copper Blaze', sport: 'Flag Football', cutStyle: 'shoulder-arc', mainColor: '#3D261F', accent1Color: '#F05323', accent2Color: '#FFFFFF', sampleNumber: '8', upperSvgFile: 'Flagfootball-PRO-512-upper.svg', lowerSvgFile: 'Flagfootball-PRO-512-lower.svg', panelKey: 'flag-football' },
  { id: 'flg-glacier-edge', name: 'Glacier Edge', sport: 'Flag Football', cutStyle: 'side-velocity', mainColor: '#FFFFFF', accent1Color: '#3B8ACC', accent2Color: '#20374B', sampleNumber: '15', upperSvgFile: 'FlagFootBall-Uniform-PRO-510-Upper.svg', lowerSvgFile: 'FlagFootBall-Uniform-PRO-510-Lower.svg', panelKey: 'flag-football' },
  { id: 'flg-aqua-force', name: 'Aqua Force', sport: 'Flag Football', cutStyle: 'chevron-bolt', mainColor: '#009CA0', accent1Color: '#FFFFFF', accent2Color: '#000000', sampleNumber: '4', upperSvgFile: 'FlagFootBall-Uniform-PRO-505-02.svg', lowerSvgFile: 'FlagFootBall-Uniform-PRO-505-03.svg', panelKey: 'flag-football' },
  { id: 'flg-midnight-volt', name: 'Midnight Volt', sport: 'Flag Football', cutStyle: 'side-velocity', mainColor: '#000000', accent1Color: '#C8FF00', accent2Color: '#FFFFFF', sampleNumber: '5', upperSvgFile: 'Flag-Football-PRO-211-02-upper.svg', lowerSvgFile: 'Flag-Football-PRO-211-03-lower.svg', panelKey: 'flag-football' },
];

export interface MascotLogoDef {
  id: string;
  name: string;
}

export const MASCOT_LOGOS: MascotLogoDef[] = [
  { id: 'aviation-1', name: 'Aviation 1' },
  { id: 'bears-1', name: 'Bears 1' },
  { id: 'bears-2', name: 'Bears 2' },
  { id: 'bears-3', name: 'Bears 3' },
  { id: 'bobcats-1', name: 'Bobcats 1' },
  { id: 'eagles-1', name: 'Eagles 1' },
  { id: 'fighters-1', name: 'Fighters 1' },
  { id: 'fighters-2', name: 'Fighters 2' },
  { id: 'jaguars', name: 'Jaguars' },
  { id: 'knights-1', name: 'Knights 1' },
  { id: 'knights-soldiers-1', name: 'Knights Soldiers 1' },
  { id: 'knights-soldiers-2', name: 'Knights Soldiers 2' },
];

