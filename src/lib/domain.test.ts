import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aggregateRosterBySize,
  calculateKitUnitPrice,
  calculateOrderTotals,
  canTransitionOrderStatus,
  validateRosterAndStock,
  type RosterPlayer,
  type SizeStockMap,
} from './domain';

const sampleStock: SizeStockMap = {
  YS: 12,
  YM: 14,
  YL: 10,
  AS: 20,
  AM: 25,
  AL: 18,
  AXL: 8,
  A2XL: 4,
};

function makeRoster(count: number, size: RosterPlayer['size'] = 'AM'): RosterPlayer[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `p-${idx + 1}`,
    playerName: `Player ${idx + 1}`,
    jerseyNumber: String(idx + 1),
    size,
    cut: "Men's",
  }));
}

test('calculateKitUnitPrice applies surcharges and volume discount tiers', () => {
  const tier1 = calculateKitUnitPrice(48, 'Sublimation', false, 8);
  assert.equal(tier1.listUnitPrice, 48);
  assert.equal(tier1.discountRate, 0);
  assert.equal(tier1.discountedUnitPrice, 48);

  const tier2 = calculateKitUnitPrice(48, 'Tackle Twill', true, 16);
  // 48 + 12 (twill) + 18 (shorts) = 78; 8% off = 71.76
  assert.equal(tier2.listUnitPrice, 78);
  assert.equal(tier2.discountRate, 0.08);
  assert.equal(tier2.discountedUnitPrice, 71.76);

  const tier3 = calculateKitUnitPrice(40, 'Sublimation', false, 30);
  // 15% off 40 = 34
  assert.equal(tier3.discountedUnitPrice, 34);
});

test('calculateOrderTotals handles tax-exempt schools and free shipping threshold', () => {
  const taxableSmall = calculateOrderTotals(
    [{ basePrice: 45, manufacturingType: 'Sublimation', includeShorts: false, quantity: 8 }],
    false
  );
  // 8 * 45 = 360; tax 7% = 25.20; shipping 25 (< 500) -> 410.20
  assert.equal(taxableSmall.subtotal, 360);
  assert.equal(taxableSmall.taxTotal, 25.2);
  assert.equal(taxableSmall.shippingTotal, 25);
  assert.equal(taxableSmall.grandTotal, 410.2);

  const exemptLarge = calculateOrderTotals(
    [{ basePrice: 45, manufacturingType: 'Sublimation', includeShorts: true, quantity: 15 }],
    true
  );
  // list: (45+18)*15 = 945; 8% discount -> 57.96 * 15 = 869.40; discount = 75.60; tax = 0; shipping = 0
  assert.equal(exemptLarge.subtotal, 945);
  assert.equal(exemptLarge.discountTotal, 75.6);
  assert.equal(exemptLarge.taxTotal, 0);
  assert.equal(exemptLarge.shippingTotal, 0);
  assert.equal(exemptLarge.grandTotal, 869.4);
});

test('validateRosterAndStock enforces MOQ 8, sample exemption, and per-size blank stock', () => {
  const tooSmall = validateRosterAndStock(makeRoster(5, 'AM'), sampleStock, false);
  assert.equal(tooSmall.valid, false);
  assert.match(tooSmall.errors[0], /at least 8 uniforms/);

  const validTeam = validateRosterAndStock(makeRoster(8, 'AM'), sampleStock, false);
  assert.equal(validTeam.valid, true);
  assert.equal(validTeam.totalUnits, 8);

  const sampleSingle = validateRosterAndStock(makeRoster(1, 'A2XL'), sampleStock, true);
  assert.equal(sampleSingle.valid, true);

  const outOfStockSize = validateRosterAndStock(makeRoster(8, 'A2XL'), sampleStock, false);
  assert.equal(outOfStockSize.valid, false);
  assert.match(outOfStockSize.errors[0], /Insufficient blank inventory for size A2XL/);
});

test('aggregateRosterBySize sums counts accurately', () => {
  const roster: RosterPlayer[] = [
    { id: '1', playerName: 'A', jerseyNumber: '4', size: 'AS', cut: "Men's" },
    { id: '2', playerName: 'B', jerseyNumber: '12', size: 'AS', cut: "Men's" },
    { id: '3', playerName: 'C', jerseyNumber: '23', size: 'AL', cut: "Men's" },
  ];
  const counts = aggregateRosterBySize(roster);
  assert.equal(counts.AS, 2);
  assert.equal(counts.AL, 1);
  assert.equal(counts.AM, 0);
});

test('canTransitionOrderStatus validates production lifecycle', () => {
  assert.equal(canTransitionOrderStatus('Proof Pending', 'Sample Production'), true);
  assert.equal(canTransitionOrderStatus('Sample Production', 'Sample Approved'), true);
  assert.equal(canTransitionOrderStatus('Shipped', 'Proof Pending'), false);
  assert.equal(canTransitionOrderStatus('Cancelled', 'In Production'), false);
});
