import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  MANUFACTURING_TYPES,
  ORDER_STATUSES,
  SPORTS,
  UNIFORM_SIZES,
  type ManufacturingType,
  type OrderStatus,
  type SizeStockMap,
  type SportName,
} from './src/lib/domain.ts';
import {
  approveOrderSample,
  claimAdminPasscode,
  createInventorySku,
  createOrderTransaction,
  createQuoteRequest,
  hasClaimedAdminPasscode,
  listInventory,
  listOrders,
  listQuoteRequests,
  trackOrders,
  updateInventorySku,
  updateOrderStatus,
  updateQuoteStatus,
  verifyClaimedAdminPasscode,
} from './src/server/db.ts';

const PORT = Number(process.env.PORT) || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

function signAdminToken(): string {
  const exp = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  if (!payload || !sig) return false;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE || '').trim();
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token || !verifyAdminToken(token)) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  next();
}

function isNonEmptyString(val: unknown, maxLen = 300): val is string {
  return typeof val === 'string' && val.trim().length > 0 && val.trim().length <= maxLen;
}

function isValidEmail(val: unknown): val is string {
  return typeof val === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'allen-sportswear-api' });
  });

  // Public storefront & customizer inventory feed
  app.get('/api/inventory', (_req, res) => {
    try {
      const skus = listInventory(false);
      res.json({ skus });
    } catch {
      res.status(500).json({ error: 'Failed to load uniform inventory.' });
    }
  });

  // Public order placement with atomic stock deduction
  app.post('/api/orders', (req, res) => {
    try {
      const body = req.body as Record<string, unknown>;
      if (
        !isNonEmptyString(body.coachName, 120) ||
        !isNonEmptyString(body.teamName, 120) ||
        !isValidEmail(body.email) ||
        !isNonEmptyString(body.phone, 40) ||
        !isNonEmptyString(body.organizationType, 60) ||
        !isNonEmptyString(body.shippingAddress, 300)
      ) {
        res.status(400).json({ error: 'Please complete all required coach and shipping fields.' });
        return;
      }

      if (!Array.isArray(body.items) || body.items.length === 0) {
        res.status(400).json({ error: 'Your team bag is empty.' });
        return;
      }

      const parsedItems = body.items.map((raw) => {
        const item = raw as Record<string, unknown>;
        return {
          skuId: Number(item.skuId),
          manufacturingType: String(item.manufacturingType) as ManufacturingType,
          isSampleOrder: Boolean(item.isSampleOrder),
          design: item.design as Parameters<typeof createOrderTransaction>[0]['items'][0]['design'],
          roster: Array.isArray(item.roster)
            ? (item.roster as Parameters<typeof createOrderTransaction>[0]['items'][0]['roster'])
            : [],
        };
      });

      const result = createOrderTransaction({
        coachName: body.coachName,
        teamName: body.teamName,
        email: body.email,
        phone: body.phone,
        organizationType: body.organizationType,
        taxExempt: Boolean(body.taxExempt),
        shippingAddress: body.shippingAddress,
        items: parsedItems,
      });

      if ('error' in result) {
        res.status(result.statusCode).json({ error: result.error });
        return;
      }

      res.status(201).json({ order: result.order });
    } catch {
      res.status(500).json({ error: 'Unable to submit uniform order.' });
    }
  });

  // Public order lookup by order number or coach email
  app.get('/api/orders/track', (req, res) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q : '';
      if (!q.trim()) {
        res.status(400).json({ error: 'Enter an order number or email address.' });
        return;
      }
      const orders = trackOrders(q);
      res.json({ orders });
    } catch {
      res.status(500).json({ error: 'Order lookup failed.' });
    }
  });

  // Public coach sample approval (verified by matching email on order)
  app.patch('/api/orders/:orderNumber/approve-sample', (req, res) => {
    try {
      const orderNumber = req.params.orderNumber || '';
      const body = req.body as Record<string, unknown>;
      if (!isValidEmail(body.email)) {
        res.status(400).json({ error: 'Enter the coach email on the order to confirm approval.' });
        return;
      }
      const result = approveOrderSample(orderNumber, body.email);
      if ('error' in result) {
        res.status(result.statusCode).json({ error: result.error });
        return;
      }
      res.json({ order: result.order });
    } catch {
      res.status(500).json({ error: 'Unable to approve production sample.' });
    }
  });

  // Public quote request intake
  app.post('/api/quotes', (req, res) => {
    try {
      const body = req.body as Record<string, unknown>;
      if (
        !isNonEmptyString(body.coachName, 120) ||
        !isValidEmail(body.email) ||
        !isNonEmptyString(body.phone, 40) ||
        !isNonEmptyString(body.teamName, 120) ||
        !SPORTS.includes(body.sport as SportName)
      ) {
        res.status(400).json({ error: 'Please complete all required quote fields.' });
        return;
      }
      const qty = Number(body.estimatedQty);
      if (!Number.isFinite(qty) || qty < 1) {
        res.status(400).json({ error: 'Estimated uniform quantity must be at least 1.' });
        return;
      }

      const quote = createQuoteRequest({
        coachName: body.coachName,
        email: body.email,
        phone: body.phone,
        teamName: body.teamName,
        sport: body.sport as SportName,
        estimatedQty: qty,
        timeline: isNonEmptyString(body.timeline, 80) ? body.timeline : '3-4 weeks',
        notes: typeof body.notes === 'string' ? body.notes.slice(0, 1000) : '',
      });

      res.status(201).json({ quote });
    } catch {
      res.status(500).json({ error: 'Failed to submit quote request.' });
    }
  });

  // Admin auth status & login / first-run claim
  app.get('/api/admin/auth-status', (_req, res) => {
    const envCode = getEnvPasscode();
    const configured = Boolean(envCode) || hasClaimedAdminPasscode();
    res.json({ configured, usingEnv: Boolean(envCode) });
  });

  app.post('/api/admin/claim', (req, res) => {
    const envCode = getEnvPasscode();
    if (envCode) {
      res.status(409).json({ error: 'Admin passcode is already configured via environment secret.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (passcode.length < 6 || passcode.length > 100) {
      res.status(400).json({ error: 'Passcode must be between 6 and 100 characters.' });
      return;
    }
    const claimed = claimAdminPasscode(passcode);
    if (!claimed) {
      res.status(409).json({ error: 'Admin passcode has already been claimed. Sign in instead.' });
      return;
    }
    res.status(201).json({ token: signAdminToken() });
  });

  app.post('/api/admin/login', (req, res) => {
    const body = req.body as Record<string, unknown>;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Passcode is required.' });
      return;
    }
    const envCode = getEnvPasscode();
    let valid = false;
    if (envCode) {
      const a = Buffer.from(passcode);
      const b = Buffer.from(envCode);
      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else {
      valid = verifyClaimedAdminPasscode(passcode);
    }

    if (!valid) {
      res.status(401).json({ error: 'Invalid admin passcode.' });
      return;
    }
    res.json({ token: signAdminToken() });
  });

  // Protected Admin Inventory & Orders API
  app.get('/api/admin/inventory', requireAdmin, (_req, res) => {
    res.json({ skus: listInventory(true) });
  });

  app.post('/api/admin/inventory', requireAdmin, (req, res) => {
    try {
      const body = req.body as Record<string, unknown>;
      if (
        !isNonEmptyString(body.sku, 40) ||
        !SPORTS.includes(body.sport as SportName) ||
        !isNonEmptyString(body.name, 120) ||
        !isNonEmptyString(body.fabric, 120)
      ) {
        res.status(400).json({ error: 'SKU code, sport, name, and fabric are required.' });
        return;
      }

      const basePrice = Number(body.basePrice);
      const leadTimeDays = Number(body.leadTimeDays || 21);
      const reorderThreshold = Number(body.reorderThreshold ?? 6);
      if (!Number.isFinite(basePrice) || basePrice <= 0) {
        res.status(400).json({ error: 'Base price must be greater than 0.' });
        return;
      }

      const rawOptions = Array.isArray(body.manufacturingOptions)
        ? body.manufacturingOptions.filter((m): m is ManufacturingType =>
            MANUFACTURING_TYPES.includes(m as ManufacturingType)
          )
        : (['Sublimation'] as ManufacturingType[]);
      if (rawOptions.length === 0) {
        res.status(400).json({ error: 'Select at least one manufacturing option.' });
        return;
      }

      const rawStock = (body.stock || {}) as Record<string, unknown>;
      const stock: SizeStockMap = {
        YS: Math.max(0, Math.floor(Number(rawStock.YS ?? 15))),
        YM: Math.max(0, Math.floor(Number(rawStock.YM ?? 15))),
        YL: Math.max(0, Math.floor(Number(rawStock.YL ?? 15))),
        AS: Math.max(0, Math.floor(Number(rawStock.AS ?? 20))),
        AM: Math.max(0, Math.floor(Number(rawStock.AM ?? 20))),
        AL: Math.max(0, Math.floor(Number(rawStock.AL ?? 20))),
        AXL: Math.max(0, Math.floor(Number(rawStock.AXL ?? 10))),
        A2XL: Math.max(0, Math.floor(Number(rawStock.A2XL ?? 8))),
      };

      const imageMap: Record<SportName, string> = {
        Basketball: '/src/assets/images/sport_basketball_uniform_1795717089692.jpg',
        Soccer: '/src/assets/images/sport_soccer_uniform_1795717090480.jpg',
        Football: '/src/assets/images/sport_football_uniform_1795717090052.jpg',
        Volleyball: '/src/assets/images/sport_volleyball_uniform_1795717090849.jpg',
        Softball: '/src/assets/images/sample_baseball_jersey_1795717089391.jpg',
        Baseball: '/src/assets/images/sample_baseball_jersey_1795717089391.jpg',
        Cheerleading: '/src/assets/images/sport_cheer_flag_uniform_1795717091666.jpg',
        'Flag Football': '/src/assets/images/sport_cheer_flag_uniform_1795717091666.jpg',
      };

      const created = createInventorySku({
        sku: body.sku,
        sport: body.sport as SportName,
        name: body.name,
        subtitle: isNonEmptyString(body.subtitle, 100) ? body.subtitle : 'Custom team uniform',
        description: isNonEmptyString(body.description, 400)
          ? body.description
          : 'Custom manufactured athletic uniform.',
        fabric: body.fabric,
        manufacturingOptions: rawOptions,
        basePrice,
        leadTimeDays: Math.max(7, Math.floor(leadTimeDays)),
        imageUrl: imageMap[body.sport as SportName],
        stock,
        reorderThreshold: Math.max(0, Math.floor(reorderThreshold)),
      });
      res.status(201).json({ sku: created });
    } catch (err) {
      const msg = err instanceof Error && err.message.includes('UNIQUE')
        ? 'That SKU code already exists.'
        : 'Failed to create inventory SKU.';
      res.status(400).json({ error: msg });
    }
  });

  app.patch('/api/admin/inventory/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid SKU id.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const stockUpdates: Partial<SizeStockMap> = {};
    if (body.stock && typeof body.stock === 'object') {
      const raw = body.stock as Record<string, unknown>;
      for (const size of UNIFORM_SIZES) {
        if (raw[size] !== undefined) {
          const val = Number(raw[size]);
          if (!Number.isFinite(val) || val < 0) {
            res.status(400).json({ error: `Stock for ${size} must be 0 or greater.` });
            return;
          }
          stockUpdates[size] = Math.floor(val);
        }
      }
    }

    const updated = updateInventorySku(id, {
      basePrice: body.basePrice !== undefined ? Number(body.basePrice) : undefined,
      leadTimeDays: body.leadTimeDays !== undefined ? Number(body.leadTimeDays) : undefined,
      reorderThreshold:
        body.reorderThreshold !== undefined ? Number(body.reorderThreshold) : undefined,
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : undefined,
      stock: stockUpdates,
    });
    if (!updated) {
      res.status(404).json({ error: 'SKU not found.' });
      return;
    }
    res.json({ sku: updated });
  });

  app.get('/api/admin/orders', requireAdmin, (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : 'All';
    res.json({ orders: listOrders(status) });
  });

  app.patch('/api/admin/orders/:id/status', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid order id.' });
      return;
    }
    const body = req.body as Record<string, unknown>;
    const nextStatus = String(body.status) as OrderStatus;
    if (!ORDER_STATUSES.includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid order status.' });
      return;
    }
    const note = typeof body.samplePhotoNote === 'string' ? body.samplePhotoNote : undefined;
    const result = updateOrderStatus(id, nextStatus, note);
    if ('error' in result) {
      res.status(result.statusCode).json({ error: result.error });
      return;
    }
    res.json({ order: result.order });
  });

  app.get('/api/admin/quotes', requireAdmin, (_req, res) => {
    res.json({ quotes: listQuoteRequests() });
  });

  app.patch('/api/admin/quotes/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    const body = req.body as Record<string, unknown>;
    const status = String(body.status);
    if (!['New', 'Proof Sent', 'Converted', 'Archived'].includes(status)) {
      res.status(400).json({ error: 'Invalid quote status.' });
      return;
    }
    const updated = updateQuoteStatus(id, status as 'New' | 'Proof Sent' | 'Converted' | 'Archived');
    if (!updated) {
      res.status(404).json({ error: 'Quote request not found.' });
      return;
    }
    res.json({ quote: updated });
  });

  // Serve authentic uniform SVG templates locally from src/assets/option_svg (with remote cache fallback)
  const optionSvgDir = path.resolve(process.cwd(), 'src/assets/option_svg');
  const optionSvgMemCache = new Map<string, string>();
  app.get('/api/option-svg/:filename', async (req, res) => {
    try {
      const rawName = String(req.params.filename || '').trim();
      const safeName = path.basename(rawName);
      if (
        !safeName ||
        safeName !== rawName ||
        safeName.includes('..') ||
        !/^[A-Za-z0-9 ._()-]+\.svg$/i.test(safeName)
      ) {
        res.status(400).send('Invalid SVG filename.');
        return;
      }

      const memHit = optionSvgMemCache.get(safeName);
      if (memHit) {
        res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(memHit);
        return;
      }

      const localPath = path.join(optionSvgDir, safeName);
      if (fs.existsSync(localPath)) {
        const content = fs.readFileSync(localPath, 'utf8');
        optionSvgMemCache.set(safeName, content);
        res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.send(content);
        return;
      }

      const remoteUrl = `https://www.allensportswear.com/wp-content/uploads/option_svg/${encodeURIComponent(safeName)}`;
      const upstream = await fetch(remoteUrl);
      if (!upstream.ok) {
        res.status(404).send('Uniform SVG template not found.');
        return;
      }
      const svgText = await upstream.text();
      if (!svgText.includes('<svg')) {
        res.status(502).send('Upstream response was not valid SVG.');
        return;
      }

      optionSvgMemCache.set(safeName, svgText);
      try {
        fs.mkdirSync(optionSvgDir, { recursive: true });
        fs.writeFileSync(localPath, svgText, 'utf8');
      } catch {
        // Non-fatal if filesystem cache write fails in read-only mode
      }
      res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.send(svgText);
    } catch {
      res.status(500).send('Failed to load uniform SVG template.');
    }
  });

  // Frontend Vite middleware (dev) or static bundle (prod)
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Allen Sportswear server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});
