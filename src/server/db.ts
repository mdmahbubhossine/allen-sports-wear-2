import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import {
  UNIFORM_SIZES,
  calculateKitUnitPrice,
  calculateOrderTotals,
  canTransitionOrderStatus,
  validateRosterAndStock,
  type CustomOrder,
  type InventorySku,
  type ManufacturingType,
  type OrderLineItem,
  type OrderStatus,
  type QuoteRequest,
  type RosterPlayer,
  type SizeStockMap,
  type SportName,
  type UniformDesignConfig,
  type UniformSize,
} from '../lib/domain.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'allen_sportswear.db');

let dbInstance: DatabaseSync | null = null;

function ensureDb(): DatabaseSync {
  if (dbInstance) return dbInstance;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  initializeSchema(db);
  seedInitialData(db);
  dbInstance = db;
  return db;
}

function initializeSchema(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS inventory_skus (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sku TEXT NOT NULL UNIQUE,
      sport TEXT NOT NULL,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      description TEXT NOT NULL,
      fabric TEXT NOT NULL,
      manufacturing_options TEXT NOT NULL,
      base_price REAL NOT NULL,
      lead_time_days INTEGER NOT NULL,
      image_url TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      stock_ys INTEGER NOT NULL DEFAULT 0,
      stock_ym INTEGER NOT NULL DEFAULT 0,
      stock_yl INTEGER NOT NULL DEFAULT 0,
      stock_as INTEGER NOT NULL DEFAULT 0,
      stock_am INTEGER NOT NULL DEFAULT 0,
      stock_al INTEGER NOT NULL DEFAULT 0,
      stock_axl INTEGER NOT NULL DEFAULT 0,
      stock_a2xl INTEGER NOT NULL DEFAULT 0,
      reorder_threshold INTEGER NOT NULL DEFAULT 6,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT NOT NULL UNIQUE,
      coach_name TEXT NOT NULL,
      team_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      organization_type TEXT NOT NULL,
      tax_exempt INTEGER NOT NULL DEFAULT 0,
      shipping_address TEXT NOT NULL,
      status TEXT NOT NULL,
      is_sample_order INTEGER NOT NULL DEFAULT 0,
      subtotal REAL NOT NULL,
      discount_total REAL NOT NULL,
      tax_total REAL NOT NULL,
      shipping_total REAL NOT NULL,
      grand_total REAL NOT NULL,
      rep_name TEXT NOT NULL,
      sample_photo_note TEXT,
      sample_approved_at TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id INTEGER NOT NULL,
      sku_id INTEGER NOT NULL,
      sku_code TEXT NOT NULL,
      product_name TEXT NOT NULL,
      sport TEXT NOT NULL,
      manufacturing_type TEXT NOT NULL,
      design_json TEXT NOT NULL,
      roster_json TEXT NOT NULL,
      quantity INTEGER NOT NULL,
      unit_price REAL NOT NULL,
      line_total REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS quote_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quote_number TEXT NOT NULL UNIQUE,
      coach_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      team_name TEXT NOT NULL,
      sport TEXT NOT NULL,
      estimated_qty INTEGER NOT NULL,
      timeline TEXT NOT NULL,
      notes TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS admin_config (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
}

function mapSkuRow(row: Record<string, unknown>): InventorySku {
  return {
    id: Number(row.id),
    sku: String(row.sku),
    sport: String(row.sport) as SportName,
    name: String(row.name),
    subtitle: String(row.subtitle),
    description: String(row.description),
    fabric: String(row.fabric),
    manufacturingOptions: JSON.parse(String(row.manufacturing_options)) as ManufacturingType[],
    basePrice: Number(row.base_price),
    leadTimeDays: Number(row.lead_time_days),
    imageUrl: String(row.image_url),
    isActive: Number(row.is_active) === 1,
    stock: {
      YS: Number(row.stock_ys),
      YM: Number(row.stock_ym),
      YL: Number(row.stock_yl),
      AS: Number(row.stock_as),
      AM: Number(row.stock_am),
      AL: Number(row.stock_al),
      AXL: Number(row.stock_axl),
      A2XL: Number(row.stock_a2xl),
    },
    reorderThreshold: Number(row.reorder_threshold),
    updatedAt: String(row.updated_at),
  };
}

function seedInitialData(db: DatabaseSync): void {
  const countRow = db.prepare('SELECT COUNT(*) as cnt FROM inventory_skus').get() as { cnt: number };
  if (countRow.cnt > 0) return;

  const now = new Date().toISOString();
  const insertSku = db.prepare(`
    INSERT INTO inventory_skus (
      sku, sport, name, subtitle, description, fabric, manufacturing_options,
      base_price, lead_time_days, image_url, is_active,
      stock_ys, stock_ym, stock_yl, stock_as, stock_am, stock_al, stock_axl, stock_a2xl,
      reorder_threshold, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const seedSkus: Array<{
    sku: string;
    sport: SportName;
    name: string;
    subtitle: string;
    description: string;
    fabric: string;
    options: ManufacturingType[];
    price: number;
    lead: number;
    img: string;
    stock: SizeStockMap;
    threshold: number;
  }> = [
    {
      sku: 'AS-BB-REV01',
      sport: 'Basketball',
      name: 'Pro Reversible Game Jersey',
      subtitle: 'Reversibles, shooting shirts',
      description: 'Double-layer breathable pin-dot mesh with zero-fade sublimation or layered tackle twill lettering. Built for varsity, AAU, and rec seasons.',
      fabric: '220gsm Double-Layer Pin-Dot Mesh',
      options: ['Sublimation', 'Tackle Twill'],
      price: 54,
      lead: 21,
      img: '/src/assets/images/sport_basketball_uniform_1795717089692.jpg',
      stock: { YS: 24, YM: 32, YL: 28, AS: 36, AM: 48, AL: 42, AXL: 18, A2XL: 10 },
      threshold: 8,
    },
    {
      sku: 'AS-BB-SHOOT2',
      sport: 'Basketball',
      name: 'Court Warmup Shooting Shirt',
      subtitle: 'Pre-game team warmups',
      description: 'Relaxed-fit moisture-wicking interlock shooting tee with full-chest crest and sleeve numbering.',
      fabric: '185gsm Pro-Dri Interlock',
      options: ['Sublimation'],
      price: 34,
      lead: 18,
      img: '/src/assets/images/sport_basketball_uniform_1795717089692.jpg',
      stock: { YS: 16, YM: 20, YL: 22, AS: 30, AM: 34, AL: 28, AXL: 14, A2XL: 4 },
      threshold: 6,
    },
    {
      sku: 'AS-SC-PRO01',
      sport: 'Soccer',
      name: 'Apex Sublimated Match Kit',
      subtitle: 'Home, away, keeper',
      description: 'Featherweight 4-way stretch match jersey engineered for 90-minute airflow, unlimited geometric gradients, and crest printing.',
      fabric: '165gsm Aero-Knit Micro Poly',
      options: ['Sublimation'],
      price: 42,
      lead: 21,
      img: '/src/assets/images/sport_soccer_uniform_1795717090480.jpg',
      stock: { YS: 30, YM: 38, YL: 34, AS: 40, AM: 44, AL: 36, AXL: 16, A2XL: 8 },
      threshold: 8,
    },
    {
      sku: 'AS-FB-HVY01',
      sport: 'Football',
      name: 'Gridiron Heavy-Mesh Game Jersey',
      subtitle: 'Game, practice, fan gear',
      description: 'Reinforced cowl shoulder construction with 4-way stretch spandex side gussets and stitched tackle-twill or sublimated numerals.',
      fabric: '280gsm Heavy Stretch Dazzle & Lycra',
      options: ['Tackle Twill', 'Sublimation'],
      price: 68,
      lead: 24,
      img: '/src/assets/images/sport_football_uniform_1795717090052.jpg',
      stock: { YS: 14, YM: 18, YL: 20, AS: 26, AM: 32, AL: 34, AXL: 22, A2XL: 14 },
      threshold: 8,
    },
    {
      sku: 'AS-VB-FIT01',
      sport: 'Volleyball',
      name: 'Libero & Setter Pro Jersey',
      subtitle: 'Jersey, spandex',
      description: 'Contoured athletic cut with chafe-free flatlock seams and high-stretch fabric that moves cleanly on every dive.',
      fabric: '195gsm Compression Aero-Spandex',
      options: ['Sublimation'],
      price: 44,
      lead: 21,
      img: '/src/assets/images/sport_volleyball_uniform_1795717090849.jpg',
      stock: { YS: 18, YM: 22, YL: 24, AS: 32, AM: 36, AL: 24, AXL: 10, A2XL: 5 },
      threshold: 6,
    },
    {
      sku: 'AS-SB-FP01',
      sport: 'Softball',
      name: 'Fastpitch V-Neck Team Jersey',
      subtitle: 'Fastpitch, full kit',
      description: 'Stain-release diamond weave engineered for dirt slides with vibrant all-over sublimation or classic sewn twill.',
      fabric: '215gsm Diamond Cool-Mesh',
      options: ['Sublimation', 'Tackle Twill'],
      price: 46,
      lead: 21,
      img: '/src/assets/images/sample_baseball_jersey_1795717089391.jpg',
      stock: { YS: 20, YM: 24, YL: 20, AS: 28, AM: 30, AL: 22, AXL: 12, A2XL: 6 },
      threshold: 6,
    },
    {
      sku: 'AS-BA-PIN01',
      sport: 'Baseball',
      name: 'Diamond Full-Button Twill Jersey',
      subtitle: 'Full kit, pinstripe',
      description: 'Traditional full-button or 2-button placket baseball jersey with custom pinstripes, piping, and authentic tackle-twill chest script.',
      fabric: '235gsm Pro-Weight Pinhole Mesh',
      options: ['Tackle Twill', 'Sublimation'],
      price: 58,
      lead: 24,
      img: '/src/assets/images/sample_baseball_jersey_1795717089391.jpg',
      stock: { YS: 18, YM: 22, YL: 26, AS: 28, AM: 34, AL: 30, AXL: 16, A2XL: 9 },
      threshold: 8,
    },
    {
      sku: 'AS-CH-SHL01',
      sport: 'Cheerleading',
      name: 'Sideline Competition Shell & Skirt',
      subtitle: 'Shell, skirt',
      description: 'Heavyweight 4-way stretch double-knit cheer shell with metallic or tackle-twill chest lettering and pleated A-line skirt.',
      fabric: '270gsm Power-Stretch Double Knit',
      options: ['Tackle Twill', 'Sublimation'],
      price: 62,
      lead: 25,
      img: '/src/assets/images/sport_cheer_flag_uniform_1795717091666.jpg',
      stock: { YS: 16, YM: 20, YL: 18, AS: 24, AM: 26, AL: 18, AXL: 6, A2XL: 3 },
      threshold: 6,
    },
    {
      sku: 'AS-FF-SUB01',
      sport: 'Flag Football',
      name: 'Blitz Sublimated Flag Jersey',
      subtitle: 'Jersey, flags',
      description: 'Tuck-friendly extended hem flag football jersey with vibrant edge-to-edge sublimation and reinforced collar.',
      fabric: '190gsm Snag-Resistant Poly Mesh',
      options: ['Sublimation'],
      price: 38,
      lead: 18,
      img: '/src/assets/images/sport_cheer_flag_uniform_1795717091666.jpg',
      stock: { YS: 28, YM: 36, YL: 34, AS: 32, AM: 38, AL: 30, AXL: 18, A2XL: 10 },
      threshold: 8,
    },
  ];

  for (const s of seedSkus) {
    insertSku.run(
      s.sku,
      s.sport,
      s.name,
      s.subtitle,
      s.description,
      s.fabric,
      JSON.stringify(s.options),
      s.price,
      s.lead,
      s.img,
      s.stock.YS,
      s.stock.YM,
      s.stock.YL,
      s.stock.AS,
      s.stock.AM,
      s.stock.AL,
      s.stock.AXL,
      s.stock.A2XL,
      s.threshold,
      now
    );
  }

  // Seed 4 realistic orders so Track Order & Admin Portal work immediately
  const insertOrder = db.prepare(`
    INSERT INTO orders (
      order_number, coach_name, team_name, email, phone, organization_type,
      tax_exempt, shipping_address, status, is_sample_order,
      subtotal, discount_total, tax_total, shipping_total, grand_total,
      rep_name, sample_photo_note, sample_approved_at, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertOrderItem = db.prepare(`
    INSERT INTO order_items (
      order_id, sku_id, sku_code, product_name, sport, manufacturing_type,
      design_json, roster_json, quantity, unit_price, line_total
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const sampleRosterBasketball: RosterPlayer[] = [
    { id: 'r1', playerName: 'D. Carter', jerseyNumber: '3', size: 'AM', cut: "Men's" },
    { id: 'r2', playerName: 'J. Morales', jerseyNumber: '5', size: 'AM', cut: "Men's" },
    { id: 'r3', playerName: 'T. Brooks', jerseyNumber: '7', size: 'AL', cut: "Men's" },
    { id: 'r4', playerName: 'K. Jenkins', jerseyNumber: '8', size: 'AL', cut: "Men's" },
    { id: 'r5', playerName: 'M. Hayes', jerseyNumber: '10', size: 'AS', cut: "Men's" },
    { id: 'r6', playerName: 'L. Ramirez', jerseyNumber: '12', size: 'AM', cut: "Men's" },
    { id: 'r7', playerName: 'C. Bennett', jerseyNumber: '14', size: 'AXL', cut: "Men's" },
    { id: 'r8', playerName: 'R. Vance', jerseyNumber: '21', size: 'AL', cut: "Men's" },
  ];

  const o1Design: UniformDesignConfig = {
    primaryColor: '#111827',
    secondaryColor: '#DC1E28',
    accentColor: '#FFFFFF',
    pattern: 'Side Velocity',
    fontStyle: 'Block Athletic',
    teamText: 'NCCS HAWKS',
    includeShorts: true,
    notes: 'Include NCCS crest on left leg of shorts.',
  };

  const o1Res = insertOrder.run(
    'AS-2026-1001',
    'Coach Kyle Mercer',
    'NCCS Hawks Varsity',
    'kyle.mercer@nccsathletics.org',
    '(407) 555-0142',
    'High School',
    1,
    '420 Northwood Ave, Oviedo, FL 32765',
    'Sample Production',
    0,
    576,
    0,
    0,
    0,
    576,
    'Marco Allen',
    'Production sample stitched & photographed. Ready for coach sign-off before full 8-kit run.',
    null,
    '2026-11-18T14:22:00.000Z',
    '2026-11-23T09:15:00.000Z'
  );
  insertOrderItem.run(
    Number(o1Res.lastInsertRowid),
    1,
    'AS-BB-REV01',
    'Pro Reversible Game Jersey',
    'Basketball',
    'Sublimation',
    JSON.stringify(o1Design),
    JSON.stringify(sampleRosterBasketball),
    8,
    72,
    576
  );

  const o2Design: UniformDesignConfig = {
    primaryColor: '#FFFFFF',
    secondaryColor: '#B5161F',
    accentColor: '#111113',
    pattern: 'Pro Pinstripe',
    fontStyle: 'Condensed Varsity',
    teamText: 'REDHAWKS',
    includeShorts: false,
  };
  const o2Roster: RosterPlayer[] = Array.from({ length: 15 }, (_, idx) => ({
    id: `rh-${idx + 1}`,
    playerName: `Redhawk #${idx + 1}`,
    jerseyNumber: String(idx + 2),
    size: idx % 3 === 0 ? 'AL' : idx % 2 === 0 ? 'AM' : 'AS',
    cut: "Men's",
  }));
  const o2Res = insertOrder.run(
    'AS-2026-1002',
    'Coach Brian Delgado',
    'Roosevelt Redhawks Baseball',
    'delgado@roosevelthigh.edu',
    '(407) 555-0198',
    'High School',
    1,
    '1100 Stadium Blvd, Winter Park, FL 32789',
    'In Production',
    0,
    1050,
    84,
    0,
    0,
    966,
    'Marco Allen',
    'Coach approved 2-layer crimson tackle twill sample on Nov 19.',
    '2026-11-19T16:40:00.000Z',
    '2026-11-14T11:00:00.000Z',
    '2026-11-22T15:30:00.000Z'
  );
  insertOrderItem.run(
    Number(o2Res.lastInsertRowid),
    7,
    'AS-BA-PIN01',
    'Diamond Full-Button Twill Jersey',
    'Baseball',
    'Tackle Twill',
    JSON.stringify(o2Design),
    JSON.stringify(o2Roster),
    15,
    64.4,
    966
  );

  const o3Design: UniformDesignConfig = {
    primaryColor: '#1E3A8A',
    secondaryColor: '#F59E0B',
    accentColor: '#FFFFFF',
    pattern: 'Classic Trim',
    fontStyle: 'Block Athletic',
    teamText: 'KNIGHTS',
    includeShorts: false,
  };
  const o3Roster: RosterPlayer[] = Array.from({ length: 12 }, (_, idx) => ({
    id: `kn-${idx + 1}`,
    playerName: `Knight ${idx + 1}`,
    jerseyNumber: String(10 + idx * 5),
    size: idx < 4 ? 'YL' : idx < 8 ? 'AM' : 'AL',
    cut: "Men's",
  }));
  const o3Res = insertOrder.run(
    'AS-2026-1003',
    'Coach Marcus Reid',
    'Oviedo Knights Youth Football',
    'mreid@oviedoknights.com',
    '(321) 555-0174',
    'Rec League',
    0,
    '880 Lockwood Blvd, Oviedo, FL 32765',
    'Proof Pending',
    0,
    960,
    0,
    67.2,
    0,
    1027.2,
    'Elena Vance',
    null,
    null,
    '2026-11-25T08:45:00.000Z',
    '2026-11-25T08:45:00.000Z'
  );
  insertOrderItem.run(
    Number(o3Res.lastInsertRowid),
    4,
    'AS-FB-HVY01',
    'Gridiron Heavy-Mesh Game Jersey',
    'Football',
    'Tackle Twill',
    JSON.stringify(o3Design),
    JSON.stringify(o3Roster),
    12,
    80,
    960
  );

  const o4Design: UniformDesignConfig = {
    primaryColor: '#065F46',
    secondaryColor: '#18181B',
    accentColor: '#FFFFFF',
    pattern: 'Side Velocity',
    fontStyle: 'Modern Italic',
    teamText: 'STORM VBC',
    includeShorts: true,
  };
  const o4Roster: RosterPlayer[] = Array.from({ length: 10 }, (_, idx) => ({
    id: `st-${idx + 1}`,
    playerName: `Player ${idx + 1}`,
    jerseyNumber: String(idx + 1),
    size: idx % 2 === 0 ? 'AS' : 'AM',
    cut: "Women's",
  }));
  const o4Res = insertOrder.run(
    'AS-2026-1004',
    'Karin Georgeson',
    'Lake Mary Storm VBC',
    'karin@lakemarystorm.org',
    '(407) 555-0119',
    'AAU / Travel Club',
    1,
    '295 Crystal Bowl Cir, Lake Mary, FL 32746',
    'Shipped',
    0,
    620,
    0,
    0,
    0,
    620,
    'Marco Allen',
    'Shipped complete sorted team box via UPS Ground.',
    '2026-11-08T13:10:00.000Z',
    '2026-11-01T10:15:00.000Z',
    '2026-11-20T17:00:00.000Z'
  );
  insertOrderItem.run(
    Number(o4Res.lastInsertRowid),
    5,
    'AS-VB-FIT01',
    'Libero & Setter Pro Jersey',
    'Volleyball',
    'Sublimation',
    JSON.stringify(o4Design),
    JSON.stringify(o4Roster),
    10,
    62,
    620
  );

  // Seed quote requests
  const insertQuote = db.prepare(`
    INSERT INTO quote_requests (
      quote_number, coach_name, email, phone, team_name, sport,
      estimated_qty, timeline, notes, status, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertQuote.run(
    'QT-2026-401',
    'Coach Darryl Stephens',
    'dstephens@seminoleaau.org',
    '(407) 555-0221',
    'Seminole Select 16U',
    'Basketball',
    24,
    '3-4 weeks',
    'Looking for 24 reversible home/away kits + 24 shooting shirts. Need tax-exempt invoice.',
    'Proof Sent',
    '2026-11-24T13:00:00.000Z'
  );
  insertQuote.run(
    'QT-2026-402',
    'Teigan Blondin',
    'tblondin@centralflcheer.com',
    '(321) 555-0288',
    'Orlando All-Stars',
    'Cheerleading',
    18,
    '4 weeks',
    'Custom crimson and charcoal competition shells + pleated skirts with metallic lettering.',
    'New',
    '2026-11-25T16:20:00.000Z'
  );
}

export function listInventory(includeInactive = false): InventorySku[] {
  const db = ensureDb();
  const rows = includeInactive
    ? (db.prepare('SELECT * FROM inventory_skus ORDER BY id ASC').all() as Record<string, unknown>[])
    : (db.prepare('SELECT * FROM inventory_skus WHERE is_active = 1 ORDER BY id ASC').all() as Record<string, unknown>[]);
  return rows.map(mapSkuRow);
}

export function getSkuById(id: number): InventorySku | null {
  const db = ensureDb();
  const row = db.prepare('SELECT * FROM inventory_skus WHERE id = ?').get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? mapSkuRow(row) : null;
}

export function createInventorySku(input: {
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
  stock: SizeStockMap;
  reorderThreshold: number;
}): InventorySku {
  const db = ensureDb();
  const now = new Date().toISOString();
  const res = db
    .prepare(
      `INSERT INTO inventory_skus (
        sku, sport, name, subtitle, description, fabric, manufacturing_options,
        base_price, lead_time_days, image_url, is_active,
        stock_ys, stock_ym, stock_yl, stock_as, stock_am, stock_al, stock_axl, stock_a2xl,
        reorder_threshold, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.sku.trim().toUpperCase(),
      input.sport,
      input.name.trim(),
      input.subtitle.trim(),
      input.description.trim(),
      input.fabric.trim(),
      JSON.stringify(input.manufacturingOptions),
      input.basePrice,
      input.leadTimeDays,
      input.imageUrl,
      input.stock.YS,
      input.stock.YM,
      input.stock.YL,
      input.stock.AS,
      input.stock.AM,
      input.stock.AL,
      input.stock.AXL,
      input.stock.A2XL,
      input.reorderThreshold,
      now
    );
  const created = getSkuById(Number(res.lastInsertRowid));
  if (!created) throw new Error('Failed to load newly created SKU');
  return created;
}

export function updateInventorySku(
  id: number,
  updates: {
    basePrice?: number;
    leadTimeDays?: number;
    reorderThreshold?: number;
    isActive?: boolean;
    stock?: Partial<SizeStockMap>;
  }
): InventorySku | null {
  const db = ensureDb();
  const existing = getSkuById(id);
  if (!existing) return null;

  const mergedStock: SizeStockMap = {
    YS: Math.max(0, Math.floor(updates.stock?.YS ?? existing.stock.YS)),
    YM: Math.max(0, Math.floor(updates.stock?.YM ?? existing.stock.YM)),
    YL: Math.max(0, Math.floor(updates.stock?.YL ?? existing.stock.YL)),
    AS: Math.max(0, Math.floor(updates.stock?.AS ?? existing.stock.AS)),
    AM: Math.max(0, Math.floor(updates.stock?.AM ?? existing.stock.AM)),
    AL: Math.max(0, Math.floor(updates.stock?.AL ?? existing.stock.AL)),
    AXL: Math.max(0, Math.floor(updates.stock?.AXL ?? existing.stock.AXL)),
    A2XL: Math.max(0, Math.floor(updates.stock?.A2XL ?? existing.stock.A2XL)),
  };

  const now = new Date().toISOString();
  db.prepare(
    `UPDATE inventory_skus SET
      base_price = ?,
      lead_time_days = ?,
      reorder_threshold = ?,
      is_active = ?,
      stock_ys = ?,
      stock_ym = ?,
      stock_yl = ?,
      stock_as = ?,
      stock_am = ?,
      stock_al = ?,
      stock_axl = ?,
      stock_a2xl = ?,
      updated_at = ?
    WHERE id = ?`
  ).run(
    updates.basePrice ?? existing.basePrice,
    updates.leadTimeDays ?? existing.leadTimeDays,
    updates.reorderThreshold ?? existing.reorderThreshold,
    updates.isActive !== undefined ? (updates.isActive ? 1 : 0) : existing.isActive ? 1 : 0,
    mergedStock.YS,
    mergedStock.YM,
    mergedStock.YL,
    mergedStock.AS,
    mergedStock.AM,
    mergedStock.AL,
    mergedStock.AXL,
    mergedStock.A2XL,
    now,
    id
  );

  return getSkuById(id);
}

function hydrateOrder(db: DatabaseSync, orderRow: Record<string, unknown>): CustomOrder {
  const itemRows = db
    .prepare('SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC')
    .all(Number(orderRow.id)) as Record<string, unknown>[];

  const items: OrderLineItem[] = itemRows.map((item) => ({
    id: Number(item.id),
    skuId: Number(item.sku_id),
    skuCode: String(item.sku_code),
    productName: String(item.product_name),
    sport: String(item.sport) as SportName,
    manufacturingType: String(item.manufacturing_type) as ManufacturingType,
    design: JSON.parse(String(item.design_json)) as UniformDesignConfig,
    roster: JSON.parse(String(item.roster_json)) as RosterPlayer[],
    quantity: Number(item.quantity),
    unitPrice: Number(item.unit_price),
    lineTotal: Number(item.line_total),
  }));

  return {
    id: Number(orderRow.id),
    orderNumber: String(orderRow.order_number),
    coachName: String(orderRow.coach_name),
    teamName: String(orderRow.team_name),
    email: String(orderRow.email),
    phone: String(orderRow.phone),
    organizationType: String(orderRow.organization_type),
    taxExempt: Number(orderRow.tax_exempt) === 1,
    shippingAddress: String(orderRow.shipping_address),
    status: String(orderRow.status) as OrderStatus,
    isSampleOrder: Number(orderRow.is_sample_order) === 1,
    subtotal: Number(orderRow.subtotal),
    discountTotal: Number(orderRow.discount_total),
    taxTotal: Number(orderRow.tax_total),
    shippingTotal: Number(orderRow.shipping_total),
    grandTotal: Number(orderRow.grand_total),
    repName: String(orderRow.rep_name),
    samplePhotoNote: orderRow.sample_photo_note ? String(orderRow.sample_photo_note) : null,
    sampleApprovedAt: orderRow.sample_approved_at ? String(orderRow.sample_approved_at) : null,
    createdAt: String(orderRow.created_at),
    updatedAt: String(orderRow.updated_at),
    items,
  };
}

export function listOrders(statusFilter?: string): CustomOrder[] {
  const db = ensureDb();
  const rows =
    statusFilter && statusFilter !== 'All'
      ? (db
          .prepare('SELECT * FROM orders WHERE status = ? ORDER BY id DESC')
          .all(statusFilter) as Record<string, unknown>[])
      : (db.prepare('SELECT * FROM orders ORDER BY id DESC').all() as Record<string, unknown>[]);
  return rows.map((r) => hydrateOrder(db, r));
}

export function trackOrders(query: string): CustomOrder[] {
  const db = ensureDb();
  const clean = query.trim().toLowerCase();
  if (!clean) return [];
  const rows = db
    .prepare(
      `SELECT * FROM orders
       WHERE LOWER(order_number) = ? OR LOWER(email) = ?
       ORDER BY id DESC`
    )
    .all(clean, clean) as Record<string, unknown>[];
  return rows.map((r) => hydrateOrder(db, r));
}

export function createOrderTransaction(payload: {
  coachName: string;
  teamName: string;
  email: string;
  phone: string;
  organizationType: string;
  taxExempt: boolean;
  shippingAddress: string;
  items: Array<{
    skuId: number;
    manufacturingType: ManufacturingType;
    isSampleOrder: boolean;
    design: UniformDesignConfig;
    roster: RosterPlayer[];
  }>;
}): { order: CustomOrder } | { error: string; statusCode: number } {
  const db = ensureDb();
  if (!payload.items || payload.items.length === 0) {
    return { error: 'Your team bag has no configured uniforms.', statusCode: 400 };
  }

  const sizeColMap: Record<UniformSize, string> = {
    YS: 'stock_ys',
    YM: 'stock_ym',
    YL: 'stock_yl',
    AS: 'stock_as',
    AM: 'stock_am',
    AL: 'stock_al',
    AXL: 'stock_axl',
    A2XL: 'stock_a2xl',
  };

  db.exec('BEGIN IMMEDIATE;');
  try {
    const validatedItems: Array<{
      sku: InventorySku;
      manufacturingType: ManufacturingType;
      isSampleOrder: boolean;
      design: UniformDesignConfig;
      roster: RosterPlayer[];
      requestedBySize: SizeStockMap;
      quantity: number;
      unitPrice: number;
      lineTotal: number;
    }> = [];

    for (const item of payload.items) {
      const sku = getSkuById(item.skuId);
      if (!sku || !sku.isActive) {
        db.exec('ROLLBACK;');
        return { error: `Uniform SKU #${item.skuId} is unavailable.`, statusCode: 404 };
      }

      if (!sku.manufacturingOptions.includes(item.manufacturingType)) {
        db.exec('ROLLBACK;');
        return {
          error: `${sku.name} does not support ${item.manufacturingType}.`,
          statusCode: 400,
        };
      }

      const check = validateRosterAndStock(item.roster, sku.stock, item.isSampleOrder);
      if (!check.valid) {
        db.exec('ROLLBACK;');
        return { error: check.errors[0], statusCode: 409 };
      }

      // Deduct stock immediately inside transaction so multiple items sharing a SKU cannot oversell
      for (const size of UNIFORM_SIZES) {
        const qty = check.requestedBySize[size];
        if (qty > 0) {
          const col = sizeColMap[size];
          const upd = db
            .prepare(
              `UPDATE inventory_skus
               SET ${col} = ${col} - ?, updated_at = ?
               WHERE id = ? AND ${col} >= ?`
            )
            .run(qty, new Date().toISOString(), sku.id, qty);
          if (upd.changes === 0) {
            db.exec('ROLLBACK;');
            return {
              error: `Insufficient blank inventory for ${sku.name} (${size}).`,
              statusCode: 409,
            };
          }
        }
      }

      const pricing = calculateKitUnitPrice(
        sku.basePrice,
        item.manufacturingType,
        Boolean(item.design.includeShorts),
        check.totalUnits
      );

      validatedItems.push({
        sku,
        manufacturingType: item.manufacturingType,
        isSampleOrder: item.isSampleOrder,
        design: item.design,
        roster: item.roster,
        requestedBySize: check.requestedBySize,
        quantity: check.totalUnits,
        unitPrice: pricing.discountedUnitPrice,
        lineTotal: Math.round((pricing.discountedUnitPrice * check.totalUnits + Number.EPSILON) * 100) / 100,
      });
    }

    const totals = calculateOrderTotals(
      validatedItems.map((i) => ({
        basePrice: i.sku.basePrice,
        manufacturingType: i.manufacturingType,
        includeShorts: Boolean(i.design.includeShorts),
        quantity: i.quantity,
      })),
      payload.taxExempt
    );

    const maxRow = db.prepare('SELECT COALESCE(MAX(id), 0) as max_id FROM orders').get() as {
      max_id: number;
    };
    const nextSeq = 1001 + Number(maxRow.max_id);
    const orderNumber = `AS-2026-${nextSeq}`;
    const now = new Date().toISOString();
    const isAnySample = validatedItems.every((v) => v.isSampleOrder);
    const initialStatus: OrderStatus = isAnySample ? 'Sample Production' : 'Proof Pending';

    const orderInsert = db
      .prepare(
        `INSERT INTO orders (
          order_number, coach_name, team_name, email, phone, organization_type,
          tax_exempt, shipping_address, status, is_sample_order,
          subtotal, discount_total, tax_total, shipping_total, grand_total,
          rep_name, sample_photo_note, sample_approved_at, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        orderNumber,
        payload.coachName.trim(),
        payload.teamName.trim(),
        payload.email.trim(),
        payload.phone.trim(),
        payload.organizationType.trim(),
        payload.taxExempt ? 1 : 0,
        payload.shippingAddress.trim(),
        initialStatus,
        isAnySample ? 1 : 0,
        totals.subtotal,
        totals.discountTotal,
        totals.taxTotal,
        totals.shippingTotal,
        totals.grandTotal,
        'Marco Allen',
        null,
        null,
        now,
        now
      );

    const orderId = Number(orderInsert.lastInsertRowid);
    const insertLine = db.prepare(
      `INSERT INTO order_items (
        order_id, sku_id, sku_code, product_name, sport, manufacturing_type,
        design_json, roster_json, quantity, unit_price, line_total
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );

    for (const item of validatedItems) {
      insertLine.run(
        orderId,
        item.sku.id,
        item.sku.sku,
        item.sku.name,
        item.sku.sport,
        item.manufacturingType,
        JSON.stringify(item.design),
        JSON.stringify(item.roster),
        item.quantity,
        item.unitPrice,
        item.lineTotal
      );
    }

    db.exec('COMMIT;');
    const createdRow = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as Record<
      string,
      unknown
    >;
    return { order: hydrateOrder(db, createdRow) };
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

export function approveOrderSample(
  orderNumber: string,
  coachEmail: string
): { order: CustomOrder } | { error: string; statusCode: number } {
  const db = ensureDb();
  const row = db
    .prepare('SELECT * FROM orders WHERE LOWER(order_number) = ?')
    .get(orderNumber.trim().toLowerCase()) as Record<string, unknown> | undefined;

  if (!row) {
    return { error: 'Order not found.', statusCode: 404 };
  }
  if (String(row.email).toLowerCase() !== coachEmail.trim().toLowerCase()) {
    return { error: 'Coach email does not match this order record.', statusCode: 403 };
  }
  const currentStatus = String(row.status) as OrderStatus;
  if (currentStatus === 'Sample Approved' || currentStatus === 'In Production' || currentStatus === 'Shipped') {
    return { order: hydrateOrder(db, row) };
  }
  if (currentStatus === 'Cancelled') {
    return { error: 'Cancelled orders cannot be approved.', statusCode: 400 };
  }

  const now = new Date().toISOString();
  db.prepare(
    `UPDATE orders SET status = 'Sample Approved', sample_approved_at = ?, updated_at = ? WHERE id = ?`
  ).run(now, now, Number(row.id));

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(Number(row.id)) as Record<
    string,
    unknown
  >;
  return { order: hydrateOrder(db, updated) };
}

export function updateOrderStatus(
  orderId: number,
  nextStatus: OrderStatus,
  samplePhotoNote?: string
): { order: CustomOrder } | { error: string; statusCode: number } {
  const db = ensureDb();
  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as
    | Record<string, unknown>
    | undefined;
  if (!row) {
    return { error: 'Order not found.', statusCode: 404 };
  }
  const current = String(row.status) as OrderStatus;
  if (!canTransitionOrderStatus(current, nextStatus)) {
    return {
      error: `Cannot transition order from ${current} to ${nextStatus}.`,
      statusCode: 400,
    };
  }

  const sizeColMap: Record<UniformSize, string> = {
    YS: 'stock_ys',
    YM: 'stock_ym',
    YL: 'stock_yl',
    AS: 'stock_as',
    AM: 'stock_am',
    AL: 'stock_al',
    AXL: 'stock_axl',
    A2XL: 'stock_a2xl',
  };

  db.exec('BEGIN IMMEDIATE;');
  try {
    const now = new Date().toISOString();

    // If cancelling an active order, restore blank inventory stock
    if (nextStatus === 'Cancelled' && current !== 'Cancelled') {
      const hydrated = hydrateOrder(db, row);
      for (const item of hydrated.items) {
        for (const player of item.roster) {
          const col = sizeColMap[player.size];
          if (col) {
            db.prepare(
              `UPDATE inventory_skus SET ${col} = ${col} + 1, updated_at = ? WHERE id = ?`
            ).run(now, item.skuId);
          }
        }
      }
    }

    const existingApprovedAt = row.sample_approved_at ? String(row.sample_approved_at) : null;
    const approvedAt: string | null =
      nextStatus === 'Sample Approved' && !existingApprovedAt ? now : existingApprovedAt;
    const existingNote = row.sample_photo_note ? String(row.sample_photo_note) : null;
    const noteToStore: string | null =
      samplePhotoNote !== undefined ? samplePhotoNote.trim() || null : existingNote;

    db.prepare(
      `UPDATE orders
       SET status = ?, sample_photo_note = ?, sample_approved_at = ?, updated_at = ?
       WHERE id = ?`
    ).run(nextStatus, noteToStore, approvedAt, now, orderId);

    db.exec('COMMIT;');
    const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId) as Record<
      string,
      unknown
    >;
    return { order: hydrateOrder(db, updated) };
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

export function createQuoteRequest(input: {
  coachName: string;
  email: string;
  phone: string;
  teamName: string;
  sport: SportName;
  estimatedQty: number;
  timeline: string;
  notes: string;
}): QuoteRequest {
  const db = ensureDb();
  const maxRow = db.prepare('SELECT COALESCE(MAX(id), 0) as max_id FROM quote_requests').get() as {
    max_id: number;
  };
  const quoteNumber = `QT-2026-${401 + Number(maxRow.max_id)}`;
  const now = new Date().toISOString();
  const res = db
    .prepare(
      `INSERT INTO quote_requests (
        quote_number, coach_name, email, phone, team_name, sport,
        estimated_qty, timeline, notes, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?)`
    )
    .run(
      quoteNumber,
      input.coachName.trim(),
      input.email.trim(),
      input.phone.trim(),
      input.teamName.trim(),
      input.sport,
      Math.max(1, Math.floor(input.estimatedQty)),
      input.timeline.trim(),
      input.notes.trim(),
      now
    );

  return {
    id: Number(res.lastInsertRowid),
    quoteNumber,
    coachName: input.coachName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    teamName: input.teamName.trim(),
    sport: input.sport,
    estimatedQty: Math.max(1, Math.floor(input.estimatedQty)),
    timeline: input.timeline.trim(),
    notes: input.notes.trim(),
    status: 'New',
    createdAt: now,
  };
}

export function listQuoteRequests(): QuoteRequest[] {
  const db = ensureDb();
  const rows = db.prepare('SELECT * FROM quote_requests ORDER BY id DESC').all() as Record<
    string,
    unknown
  >[];
  return rows.map((r) => ({
    id: Number(r.id),
    quoteNumber: String(r.quote_number),
    coachName: String(r.coach_name),
    email: String(r.email),
    phone: String(r.phone),
    teamName: String(r.team_name),
    sport: String(r.sport) as SportName,
    estimatedQty: Number(r.estimated_qty),
    timeline: String(r.timeline),
    notes: String(r.notes),
    status: String(r.status) as QuoteRequest['status'],
    createdAt: String(r.created_at),
  }));
}

export function updateQuoteStatus(
  id: number,
  status: QuoteRequest['status']
): QuoteRequest | null {
  const db = ensureDb();
  db.prepare('UPDATE quote_requests SET status = ? WHERE id = ?').run(status, id);
  const row = db.prepare('SELECT * FROM quote_requests WHERE id = ?').get(id) as
    | Record<string, unknown>
    | undefined;
  if (!row) return null;
  return {
    id: Number(row.id),
    quoteNumber: String(row.quote_number),
    coachName: String(row.coach_name),
    email: String(row.email),
    phone: String(row.phone),
    teamName: String(row.team_name),
    sport: String(row.sport) as SportName,
    estimatedQty: Number(row.estimated_qty),
    timeline: String(row.timeline),
    notes: String(row.notes),
    status: String(row.status) as QuoteRequest['status'],
    createdAt: String(row.created_at),
  };
}

// Admin passcode storage helpers (scrypt salted hash in SQLite when ADMIN_PASSCODE env is unset)
export function hasClaimedAdminPasscode(): boolean {
  const db = ensureDb();
  const row = db
    .prepare("SELECT value FROM admin_config WHERE key = 'admin_passcode_hash'")
    .get() as { value: string } | undefined;
  return Boolean(row?.value);
}

export function claimAdminPasscode(passcode: string): boolean {
  const db = ensureDb();
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  const stored = `${salt}:${derived}`;
  db.exec('BEGIN IMMEDIATE;');
  try {
    const existing = db
      .prepare("SELECT value FROM admin_config WHERE key = 'admin_passcode_hash'")
      .get() as { value: string } | undefined;
    if (existing) {
      db.exec('ROLLBACK;');
      return false;
    }
    db.prepare(
      "INSERT INTO admin_config (key, value) VALUES ('admin_passcode_hash', ?)"
    ).run(stored);
    db.exec('COMMIT;');
    return true;
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

export function verifyClaimedAdminPasscode(passcode: string): boolean {
  const db = ensureDb();
  const row = db
    .prepare("SELECT value FROM admin_config WHERE key = 'admin_passcode_hash'")
    .get() as { value: string } | undefined;
  if (!row?.value) return false;
  const [salt, hashHex] = row.value.split(':');
  if (!salt || !hashHex) return false;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const storedBuf = Buffer.from(hashHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}
