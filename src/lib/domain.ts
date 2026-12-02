export const SPORTS = [
  'Basketball',
  'Soccer',
  'Football',
  'Volleyball',
  'Softball',
  'Baseball',
  'Cheerleading',
  'Flag Football',
] as const;

export type SportName = (typeof SPORTS)[number];

export const UNIFORM_SIZES = ['YS', 'YM', 'YL', 'AS', 'AM', 'AL', 'AXL', 'A2XL'] as const;
export type UniformSize = (typeof UNIFORM_SIZES)[number];

export const MANUFACTURING_TYPES = ['Sublimation', 'Tackle Twill'] as const;
export type ManufacturingType = (typeof MANUFACTURING_TYPES)[number];

export const ORDER_STATUSES = [
  'Proof Pending',
  'Sample Production',
  'Sample Approved',
  'In Production',
  'Shipped',
  'Cancelled',
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const DESIGN_PATTERNS = [
  'Classic Trim',
  'Side Velocity',
  'Pro Pinstripe',
  'Gradient Fade',
] as const;
export type DesignPattern = (typeof DESIGN_PATTERNS)[number] | (string & {});

export const LETTERING_FONTS = [
  'Block Athletic',
  'Condensed Varsity',
  'Modern Italic',
] as const;
export type LetteringFont = (typeof LETTERING_FONTS)[number] | (string & {});

export const PLAYER_CUTS = ['Men\'s', 'Women\'s', 'Youth'] as const;
export type PlayerCut = (typeof PLAYER_CUTS)[number];

export type SizeStockMap = Record<UniformSize, number>;

export interface InventorySku {
  id: number;
  sku: string;
  sport: SportName;
  name: string;
  subtitle: string;
  description: string;
  fabric: string;
  manufacturingOptions: ManufacturingType[];
  basePrice: number;
  leadTimeDays: number;
  imageUrl: string;
  isActive: boolean;
  stock: SizeStockMap;
  reorderThreshold: number;
  updatedAt: string;
}

export interface UniformDesignConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  pattern: DesignPattern;
  fontStyle: LetteringFont;
  teamText: string;
  includeShorts: boolean;
  notes?: string;
  designTemplateId?: string;
  designTemplateName?: string;
  patternOverlay?: string;
  gradientEnabled?: boolean;
  gradientColor?: string;
  textFillColor?: string;
  textOutlineColor?: string;
  numberFillColor?: string;
  numberOutlineColor?: string;
  numberFontStyle?: string;
  textLayout?: 'Arc' | 'Straight' | 'Wave';
  showPlayerName?: boolean;
  logoId?: string;
  logoPlacement?: 'Left Chest' | 'Center Chest' | 'Shorts Hip' | 'Back Collar';
  logoDataUrl?: string;
  ghostMascotId?: string;
}

export interface RosterPlayer {
  id: string;
  playerName: string;
  jerseyNumber: string;
  size: UniformSize;
  cut: PlayerCut;
}

export interface CartUniformItem {
  localId: string;
  skuId: number;
  skuCode: string;
  productName: string;
  sport: SportName;
  manufacturingType: ManufacturingType;
  isSampleOrder: boolean;
  design: UniformDesignConfig;
  roster: RosterPlayer[];
  basePrice: number;
}

export interface OrderLineItem {
  id: number;
  skuId: number;
  skuCode: string;
  productName: string;
  sport: SportName;
  manufacturingType: ManufacturingType;
  design: UniformDesignConfig;
  roster: RosterPlayer[];
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface CustomOrder {
  id: number;
  orderNumber: string;
  coachName: string;
  teamName: string;
  email: string;
  phone: string;
  organizationType: string;
  taxExempt: boolean;
  shippingAddress: string;
  status: OrderStatus;
  isSampleOrder: boolean;
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  shippingTotal: number;
  grandTotal: number;
  repName: string;
  samplePhotoNote: string | null;
  sampleApprovedAt: string | null;
  createdAt: string;
  updatedAt: string;
  items: OrderLineItem[];
}

export interface QuoteRequest {
  id: number;
  quoteNumber: string;
  coachName: string;
  email: string;
  phone: string;
  teamName: string;
  sport: SportName;
  estimatedQty: number;
  timeline: string;
  notes: string;
  status: 'New' | 'Proof Sent' | 'Converted' | 'Archived';
  createdAt: string;
}

export const MINIMUM_TEAM_ORDER_QTY = 8;
export const TACKLE_TWILL_SURCHARGE = 12;
export const SHORTS_KIT_SURCHARGE = 18;
export const FLORIDA_TAX_RATE = 0.07;
export const FREE_SHIPPING_THRESHOLD = 500;
export const FLAT_SHIPPING_FEE = 25;

export function getVolumeDiscountRate(quantity: number): number {
  if (quantity >= 30) return 0.15;
  if (quantity >= 15) return 0.08;
  return 0;
}

export function calculateKitUnitPrice(
  basePrice: number,
  manufacturingType: ManufacturingType,
  includeShorts: boolean,
  quantity: number
): { listUnitPrice: number; discountedUnitPrice: number; discountRate: number } {
  const twillAdd = manufacturingType === 'Tackle Twill' ? TACKLE_TWILL_SURCHARGE : 0;
  const shortsAdd = includeShorts ? SHORTS_KIT_SURCHARGE : 0;
  const listUnitPrice = roundCurrency(basePrice + twillAdd + shortsAdd);
  const discountRate = getVolumeDiscountRate(quantity);
  const discountedUnitPrice = roundCurrency(listUnitPrice * (1 - discountRate));
  return { listUnitPrice, discountedUnitPrice, discountRate };
}

export function calculateOrderTotals(
  items: Array<{
    basePrice: number;
    manufacturingType: ManufacturingType;
    includeShorts: boolean;
    quantity: number;
  }>,
  taxExempt: boolean
): {
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  shippingTotal: number;
  grandTotal: number;
} {
  let listSubtotal = 0;
  let discountedSubtotal = 0;

  for (const item of items) {
    const qty = Math.max(0, Math.floor(item.quantity));
    const pricing = calculateKitUnitPrice(
      item.basePrice,
      item.manufacturingType,
      item.includeShorts,
      qty
    );
    listSubtotal += pricing.listUnitPrice * qty;
    discountedSubtotal += pricing.discountedUnitPrice * qty;
  }

  const subtotal = roundCurrency(listSubtotal);
  const discountTotal = roundCurrency(Math.max(0, listSubtotal - discountedSubtotal));
  const taxableBase = roundCurrency(discountedSubtotal);
  const taxTotal = taxExempt ? 0 : roundCurrency(taxableBase * FLORIDA_TAX_RATE);
  const shippingTotal =
    taxableBase === 0 || taxableBase >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const grandTotal = roundCurrency(taxableBase + taxTotal + shippingTotal);

  return { subtotal, discountTotal, taxTotal, shippingTotal, grandTotal };
}

export function aggregateRosterBySize(roster: RosterPlayer[]): SizeStockMap {
  const counts: SizeStockMap = {
    YS: 0,
    YM: 0,
    YL: 0,
    AS: 0,
    AM: 0,
    AL: 0,
    AXL: 0,
    A2XL: 0,
  };
  for (const player of roster) {
    if (UNIFORM_SIZES.includes(player.size)) {
      counts[player.size] += 1;
    }
  }
  return counts;
}

export function getTotalSkuStock(stock: SizeStockMap): number {
  return UNIFORM_SIZES.reduce((sum, size) => sum + Math.max(0, stock[size] ?? 0), 0);
}

export function getLowStockSizes(stock: SizeStockMap, threshold: number): UniformSize[] {
  return UNIFORM_SIZES.filter((size) => (stock[size] ?? 0) <= threshold);
}

export function validateRosterAndStock(
  roster: RosterPlayer[],
  availableStock: SizeStockMap,
  isSampleOrder: boolean
): {
  valid: boolean;
  errors: string[];
  requestedBySize: SizeStockMap;
  totalUnits: number;
} {
  const errors: string[] = [];
  const totalUnits = roster.length;
  const requestedBySize = aggregateRosterBySize(roster);

  if (totalUnits === 0) {
    errors.push('Add at least one player to the uniform roster.');
  } else if (!isSampleOrder && totalUnits < MINIMUM_TEAM_ORDER_QTY) {
    errors.push(
      `Custom team runs require at least ${MINIMUM_TEAM_ORDER_QTY} uniforms (currently ${totalUnits}). Toggle Single Production Sample if ordering 1 evaluation piece.`
    );
  } else if (isSampleOrder && totalUnits > 2) {
    errors.push('Production sample orders are limited to 1–2 evaluation pieces.');
  }

  for (let i = 0; i < roster.length; i += 1) {
    const p = roster[i];
    if (!p.jerseyNumber.trim()) {
      errors.push(`Roster row #${i + 1} is missing a jersey number.`);
    }
    if (!UNIFORM_SIZES.includes(p.size)) {
      errors.push(`Roster row #${i + 1} has an invalid size.`);
    }
  }

  for (const size of UNIFORM_SIZES) {
    const need = requestedBySize[size];
    const have = availableStock[size] ?? 0;
    if (need > have) {
      errors.push(
        `Insufficient blank inventory for size ${size}: requested ${need}, available ${have}.`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    requestedBySize,
    totalUnits,
  };
}

const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  'Proof Pending': ['Sample Production', 'In Production', 'Cancelled'],
  'Sample Production': ['Sample Approved', 'In Production', 'Cancelled'],
  'Sample Approved': ['In Production', 'Shipped', 'Cancelled'],
  'In Production': ['Shipped', 'Cancelled'],
  Shipped: [],
  Cancelled: [],
};

export function canTransitionOrderStatus(current: OrderStatus, next: OrderStatus): boolean {
  if (current === next) return true;
  return VALID_TRANSITIONS[current]?.includes(next) ?? false;
}

export function roundCurrency(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}
