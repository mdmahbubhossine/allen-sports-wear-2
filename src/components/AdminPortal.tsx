import {
  AlertTriangle,
  Boxes,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Lock,
  LogOut,
  MessageSquareText,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { Fragment, useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  formatCurrency,
  getLowStockSizes,
  getTotalSkuStock,
  MANUFACTURING_TYPES,
  ORDER_STATUSES,
  SPORTS,
  UNIFORM_SIZES,
  type CustomOrder,
  type InventorySku,
  type ManufacturingType,
  type OrderStatus,
  type QuoteRequest,
  type SizeStockMap,
  type SportName,
  type UniformSize,
} from '../lib/domain';

interface AdminPortalProps {
  onInventoryUpdated: () => void;
}

type AdminTab = 'orders' | 'inventory' | 'quotes';

export function AdminPortal({ onInventoryUpdated }: AdminPortalProps) {
  const [authStatus, setAuthStatus] = useState<{
    loading: boolean;
    configured: boolean;
    usingEnv: boolean;
  }>({ loading: true, configured: true, usingEnv: false });
  const [token, setToken] = useState<string | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('orders');
  const [orders, setOrders] = useState<CustomOrder[]>([]);
  const [skus, setSkus] = useState<InventorySku[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [orderSearch, setOrderSearch] = useState('');
  const [expandedOrderId, setExpandedOrderId] = useState<number | null>(null);
  const [sampleNoteDrafts, setSampleNoteDrafts] = useState<Record<number, string>>({});
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  // Add new SKU form state
  const [showAddSku, setShowAddSku] = useState(false);
  const [newSkuCode, setNewSkuCode] = useState('');
  const [newSkuSport, setNewSkuSport] = useState<SportName>('Basketball');
  const [newSkuName, setNewSkuName] = useState('');
  const [newSkuFabric, setNewSkuFabric] = useState('210gsm Pro-Dry Mesh');
  const [newSkuPrice, setNewSkuPrice] = useState('48');
  const [newSkuLead, setNewSkuLead] = useState('21');
  const [newSkuOptions, setNewSkuOptions] = useState<ManufacturingType[]>(['Sublimation']);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch('/api/admin/auth-status');
        const data = (await res.json()) as { configured: boolean; usingEnv: boolean };
        setAuthStatus({
          loading: false,
          configured: Boolean(data.configured),
          usingEnv: Boolean(data.usingEnv),
        });
      } catch {
        setAuthStatus({ loading: false, configured: true, usingEnv: false });
      }
    })();
  }, []);

  const loadAdminData = useCallback(async (authToken: string) => {
    setLoadingData(true);
    try {
      const headers = { Authorization: `Bearer ${authToken}` };
      const [ordRes, invRes, qtRes] = await Promise.all([
        fetch('/api/admin/orders', { headers }),
        fetch('/api/admin/inventory', { headers }),
        fetch('/api/admin/quotes', { headers }),
      ]);

      if (ordRes.status === 401 || invRes.status === 401) {
        setToken(null);
        return;
      }

      const ordData = (await ordRes.json()) as { orders?: CustomOrder[] };
      const invData = (await invRes.json()) as { skus?: InventorySku[] };
      const qtData = (await qtRes.json()) as { quotes?: QuoteRequest[] };

      setOrders(ordData.orders || []);
      setSkus(invData.skus || []);
      setQuotes(qtData.quotes || []);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (token) {
      void loadAdminData(token);
    }
  }, [token, loadAdminData]);

  const handleClaimPasscode = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcodeInput.trim().length < 6) {
      setAuthError('Passcode must be at least 6 characters.');
      return;
    }
    if (passcodeInput !== confirmPasscodeInput) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not set admin passcode.');
      } else {
        setToken(data.token);
        setAuthStatus((prev) => ({ ...prev, configured: true }));
        setPasscodeInput('');
        setConfirmPasscodeInput('');
      }
    } catch {
      setAuthError('Network error claiming admin passcode.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Invalid passcode.');
      } else {
        setToken(data.token);
        setPasscodeInput('');
      }
    } catch {
      setAuthError('Network error signing in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId: number, status: OrderStatus) => {
    if (!token) return;
    setActionFeedback(null);
    const note = sampleNoteDrafts[orderId];
    const res = await fetch(`/api/admin/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status, samplePhotoNote: note }),
    });
    const data = (await res.json()) as { order?: CustomOrder; error?: string };
    if (!res.ok || !data.order) {
      setActionFeedback(data.error || 'Failed to update order status.');
      return;
    }
    setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order! : o)));
    if (status === 'Cancelled') {
      void loadAdminData(token);
      onInventoryUpdated();
    }
    setActionFeedback(`Order ${data.order.orderNumber} updated to ${status}.`);
  };

  const handleAdjustSizeStock = async (
    skuId: number,
    size: UniformSize,
    newVal: number
  ) => {
    if (!token) return;
    const cleanVal = Math.max(0, Math.floor(newVal));
    const res = await fetch(`/api/admin/inventory/${skuId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ stock: { [size]: cleanVal } }),
    });
    const data = (await res.json()) as { sku?: InventorySku; error?: string };
    if (res.ok && data.sku) {
      setSkus((prev) => prev.map((s) => (s.id === skuId ? data.sku! : s)));
      onInventoryUpdated();
      setActionFeedback(`Updated ${data.sku.sku} size ${size} blank stock to ${cleanVal}.`);
    }
  };

  const handleRestockSkuRow = async (sku: InventorySku, delta = 10) => {
    if (!token) return;
    const nextStock: Partial<SizeStockMap> = {};
    for (const size of UNIFORM_SIZES) {
      nextStock[size] = sku.stock[size] + delta;
    }
    const res = await fetch(`/api/admin/inventory/${sku.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ stock: nextStock }),
    });
    const data = (await res.json()) as { sku?: InventorySku };
    if (res.ok && data.sku) {
      setSkus((prev) => prev.map((s) => (s.id === sku.id ? data.sku! : s)));
      onInventoryUpdated();
      setActionFeedback(`Added +${delta} blanks across all sizes for ${sku.sku}.`);
    }
  };

  const handleCreateSku = async (e: FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setActionFeedback(null);
    const res = await fetch('/api/admin/inventory', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        sku: newSkuCode,
        sport: newSkuSport,
        name: newSkuName,
        fabric: newSkuFabric,
        basePrice: Number(newSkuPrice),
        leadTimeDays: Number(newSkuLead),
        manufacturingOptions: newSkuOptions,
      }),
    });
    const data = (await res.json()) as { sku?: InventorySku; error?: string };
    if (!res.ok || !data.sku) {
      setActionFeedback(data.error || 'Could not create SKU.');
      return;
    }
    setSkus((prev) => [...prev, data.sku!]);
    onInventoryUpdated();
    setShowAddSku(false);
    setNewSkuCode('');
    setNewSkuName('');
    setActionFeedback(`Created new SKU ${data.sku.sku}.`);
  };

  const handleUpdateQuoteStatus = async (
    quoteId: number,
    status: QuoteRequest['status']
  ) => {
    if (!token) return;
    const res = await fetch(`/api/admin/quotes/${quoteId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    const data = (await res.json()) as { quote?: QuoteRequest };
    if (res.ok && data.quote) {
      setQuotes((prev) => prev.map((q) => (q.id === quoteId ? data.quote! : q)));
    }
  };

  if (authStatus.loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center text-sm text-zinc-500">
        Checking operations console session...
      </div>
    );
  }

  if (!token) {
    return (
      <div className="bg-[#F8F8F7] min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="bg-white border border-zinc-200 rounded-xl p-8 max-w-md w-full space-y-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-zinc-950 text-white flex items-center justify-center">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl text-zinc-950">
              {authStatus.configured
                ? 'OPERATIONS PORTAL SIGN IN'
                : 'SET UP OPERATIONS PASSCODE'}
            </h1>
            <p className="text-xs text-zinc-600 leading-relaxed">
              {authStatus.configured
                ? 'Sign in with your Allen Sportswear admin passcode to manage custom uniform orders, production proofs, and blank inventory.'
                : 'First-time setup: claim an admin passcode to lock and access your Oviedo shop order & inventory backend.'}
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="p-3 bg-red-50 border border-red-200 rounded text-xs font-medium text-red-800"
            >
              {authError}
            </div>
          )}

          {!authStatus.configured ? (
            <form onSubmit={handleClaimPasscode} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-claim-pass"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Create Admin Passcode (min 6 chars)
                </label>
                <input
                  id="admin-claim-pass"
                  type="password"
                  required
                  minLength={6}
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                />
              </div>
              <div>
                <label
                  htmlFor="admin-claim-confirm"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Confirm Passcode
                </label>
                <input
                  id="admin-claim-confirm"
                  type="password"
                  required
                  minLength={6}
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                />
              </div>
              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 bg-[#DC1E28] hover:bg-[#B5161F] text-white text-sm font-semibold rounded cursor-pointer"
              >
                {authSubmitting ? 'Saving...' : 'Claim Admin Access'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="admin-login-pass"
                  className="block text-xs font-semibold text-zinc-700 mb-1"
                >
                  Admin Passcode
                </label>
                <input
                  id="admin-login-pass"
                  type="password"
                  required
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-zinc-300 rounded focus:outline-none focus:border-zinc-900"
                />
              </div>
              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-3 bg-zinc-950 hover:bg-[#DC1E28] text-white text-sm font-semibold rounded transition-colors cursor-pointer"
              >
                {authSubmitting ? 'Verifying...' : 'Sign In to Operations'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // Dashboard metrics
  const activeOrders = orders.filter(
    (o) => o.status !== 'Shipped' && o.status !== 'Cancelled'
  );
  const totalRevenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.grandTotal, 0);
  const totalBlankUnits = skus.reduce((sum, s) => sum + getTotalSkuStock(s.stock), 0);
  const lowStockAlertsCount = skus.reduce(
    (sum, s) => sum + getLowStockSizes(s.stock, s.reorderThreshold).length,
    0
  );

  const visibleOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    const q = orderSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      o.orderNumber.toLowerCase().includes(q) ||
      o.teamName.toLowerCase().includes(q) ||
      o.coachName.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="bg-[#F8F8F7] min-h-screen py-10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#DC1E28]">
              Oviedo Shop Backend
            </p>
            <h1 className="font-display text-3xl text-zinc-950">
              ORDERS &amp; INVENTORY CONSOLE
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadAdminData(token)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-zinc-300 hover:border-zinc-500 rounded text-xs font-semibold text-zinc-800 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => setToken(null)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-zinc-900 hover:bg-zinc-800 rounded text-xs font-semibold text-white cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* 4-Column KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-zinc-200 rounded-lg p-5 space-y-1">
            <div className="text-xs font-medium text-zinc-500">Active Production Orders</div>
            <div className="font-mono tabular-nums text-2xl font-bold text-zinc-950">
              {activeOrders.length}
            </div>
            <div className="text-xs text-zinc-500">{orders.length} total recorded</div>
          </div>
          <div className="bg-white border border-zinc-200 rounded-lg p-5 space-y-1">
            <div className="text-xs font-medium text-zinc-500">Booked Uniform Revenue</div>
            <div className="font-mono tabular-nums text-2xl font-bold text-zinc-950">
              {formatCurrency(totalRevenue)}
            </div>
            <div className="text-xs text-zinc-500">Excludes cancelled runs</div>
          </div>
          <div className="bg-white border border-zinc-200 rounded-lg p-5 space-y-1">
            <div className="text-xs font-medium text-zinc-500">Warehouse Blank Stock</div>
            <div className="font-mono tabular-nums text-2xl font-bold text-zinc-950">
              {totalBlankUnits}
            </div>
            <div className="text-xs text-zinc-500">Across {skus.length} active SKUs</div>
          </div>
          <div className="bg-white border border-zinc-200 rounded-lg p-5 space-y-1">
            <div className="text-xs font-medium text-zinc-500">Low-Stock Size Alerts</div>
            <div
              className={`font-mono tabular-nums text-2xl font-bold ${
                lowStockAlertsCount > 0 ? 'text-amber-700' : 'text-emerald-700'
              }`}
            >
              {lowStockAlertsCount}
            </div>
            <div className="text-xs text-zinc-500">
              {lowStockAlertsCount > 0 ? 'Warning: Restock needed' : 'Healthy across all sizes'}
            </div>
          </div>
        </div>

        {actionFeedback && (
          <div
            role="status"
            className="p-3.5 bg-zinc-900 text-white rounded-lg text-xs font-medium flex items-center justify-between"
          >
            <span>{actionFeedback}</span>
            <button
              type="button"
              onClick={() => setActionFeedback(null)}
              className="text-zinc-400 hover:text-white cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="inline-flex p-1 bg-white border border-zinc-200 rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orders'}
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
              activeTab === 'orders'
                ? 'bg-zinc-950 text-white'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>Custom Orders ({orders.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'inventory'}
            onClick={() => setActiveTab('inventory')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
              activeTab === 'inventory'
                ? 'bg-zinc-950 text-white'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <Boxes className="w-4 h-4" />
            <span>Blank Inventory ({skus.length})</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'quotes'}
            onClick={() => setActiveTab('quotes')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
              activeTab === 'quotes'
                ? 'bg-zinc-950 text-white'
                : 'text-zinc-600 hover:text-zinc-950'
            }`}
          >
            <MessageSquareText className="w-4 h-4" />
            <span>Quote Requests ({quotes.length})</span>
          </button>
        </div>

        {/* TAB 1: ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {['All', ...ORDER_STATUSES].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded border cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#DC1E28] text-white border-[#DC1E28]'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <input
                type="search"
                aria-label="Filter orders"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Search order # or team..."
                className="px-3 py-2 text-xs bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-900 w-full sm:w-64"
              />
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                      <th className="py-3 px-4 font-semibold">Order #</th>
                      <th className="py-3 px-4 font-semibold">Team &amp; Coach</th>
                      <th className="py-3 px-4 font-semibold">Sport / Kits</th>
                      <th className="py-3 px-4 font-semibold">Status</th>
                      <th className="py-3 px-4 font-semibold text-right">Total</th>
                      <th className="py-3 px-4 font-semibold text-right">Manage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {visibleOrders.map((order) => {
                      const isExpanded = expandedOrderId === order.id;
                      const unitCount = order.items.reduce((s, i) => s + i.quantity, 0);
                      return (
                        <Fragment key={order.id}>
                          <tr className="hover:bg-zinc-50">
                            <td className="py-3 px-4 font-mono font-semibold text-zinc-950">
                              {order.orderNumber}
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-semibold text-zinc-900">{order.teamName}</div>
                              <div className="text-zinc-500">
                                {order.coachName} · {order.email}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <div className="font-medium text-zinc-900">
                                {order.items[0]?.sport || 'Custom'}
                              </div>
                              <div className="font-mono tabular-nums text-zinc-500">
                                {unitCount} uniforms · {order.items[0]?.manufacturingType}
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`font-semibold ${
                                  order.status === 'Shipped' || order.status === 'Sample Approved'
                                    ? 'text-emerald-700'
                                    : order.status === 'Cancelled'
                                    ? 'text-red-700'
                                    : 'text-amber-700'
                                }`}
                              >
                                {order.status}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-zinc-950">
                              {formatCurrency(order.grandTotal)}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedOrderId(isExpanded ? null : order.id)
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-zinc-300 rounded text-zinc-800 hover:bg-zinc-100 font-semibold cursor-pointer"
                              >
                                <span>{isExpanded ? 'Hide' : 'Details'}</span>
                                {isExpanded ? (
                                  <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </td>
                          </tr>

                          {isExpanded && (
                            <tr key={`${order.id}-detail`} className="bg-zinc-50">
                              <td colSpan={6} className="p-5 space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-1 text-xs">
                                    <div className="font-bold text-zinc-950">
                                      Shipping &amp; Billing
                                    </div>
                                    <p className="text-zinc-700">{order.shippingAddress}</p>
                                    <p className="text-zinc-600">
                                      {order.organizationType} ·{' '}
                                      {order.taxExempt ? 'Tax-Exempt' : 'Taxable'} · Phone:{' '}
                                      {order.phone}
                                    </p>
                                  </div>

                                  <div className="space-y-2">
                                    <label
                                      htmlFor={`note-${order.id}`}
                                      className="block text-xs font-bold text-zinc-950"
                                    >
                                      Production / Sample Photo Note
                                    </label>
                                    <input
                                      id={`note-${order.id}`}
                                      type="text"
                                      value={
                                        sampleNoteDrafts[order.id] ?? order.samplePhotoNote ?? ''
                                      }
                                      onChange={(e) =>
                                        setSampleNoteDrafts((prev) => ({
                                          ...prev,
                                          [order.id]: e.target.value,
                                        }))
                                      }
                                      placeholder="e.g. Sample sewn and photo emailed to coach"
                                      className="w-full px-3 py-1.5 text-xs bg-white border border-zinc-300 rounded"
                                    />
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                      {ORDER_STATUSES.map((st) => (
                                        <button
                                          key={st}
                                          type="button"
                                          disabled={order.status === st}
                                          onClick={() => void handleUpdateOrderStatus(order.id, st)}
                                          className={`px-2.5 py-1 text-[11px] font-semibold rounded border cursor-pointer disabled:opacity-40 ${
                                            order.status === st
                                              ? 'bg-zinc-950 text-white border-zinc-950'
                                              : 'bg-white text-zinc-800 border-zinc-300 hover:border-zinc-900'
                                          }`}
                                        >
                                          Set {st}
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                </div>

                                {order.items.map((item) => (
                                  <div
                                    key={item.id}
                                    className="bg-white border border-zinc-200 rounded-lg p-3 space-y-2"
                                  >
                                    <div className="flex flex-wrap justify-between text-xs font-semibold text-zinc-900">
                                      <span>
                                        {item.skuCode} — {item.productName} ({item.manufacturingType})
                                      </span>
                                      <span>
                                        Team Text: “{item.design.teamText}” · Pattern:{' '}
                                        {item.design.pattern}
                                      </span>
                                    </div>
                                    <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                                      {item.roster.map((p) => (
                                        <span
                                          key={p.id}
                                          className="px-2 py-1 bg-zinc-100 rounded text-zinc-800"
                                        >
                                          #{p.jerseyNumber} {p.playerName} ({p.size})
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INVENTORY */}
        {activeTab === 'inventory' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-zinc-600">
                Adjust blank garment counts per size directly. Orders deduct stock atomically at
                checkout; cancelling an order restores stock.
              </p>
              <button
                type="button"
                onClick={() => setShowAddSku((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#DC1E28] hover:bg-[#B5161F] text-white text-xs font-semibold rounded cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{showAddSku ? 'Close New SKU Form' : 'Add Uniform SKU'}</span>
              </button>
            </div>

            {showAddSku && (
              <form
                onSubmit={handleCreateSku}
                className="bg-white border border-zinc-200 rounded-xl p-6 space-y-4"
              >
                <h3 className="font-display text-base text-zinc-950">ADD NEW UNIFORM SKU</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="new-sku-code" className="block text-xs font-semibold text-zinc-700 mb-1">
                      SKU Code
                    </label>
                    <input
                      id="new-sku-code"
                      type="text"
                      required
                      value={newSkuCode}
                      onChange={(e) => setNewSkuCode(e.target.value)}
                      placeholder="AS-BB-ELITE9"
                      className="w-full px-3 py-2 text-xs font-mono uppercase border border-zinc-300 rounded"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-sku-sport" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Sport
                    </label>
                    <select
                      id="new-sku-sport"
                      value={newSkuSport}
                      onChange={(e) => setNewSkuSport(e.target.value as SportName)}
                      className="w-full px-3 py-2 text-xs border border-zinc-300 rounded bg-white"
                    >
                      {SPORTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="new-sku-name" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Garment Name
                    </label>
                    <input
                      id="new-sku-name"
                      type="text"
                      required
                      value={newSkuName}
                      onChange={(e) => setNewSkuName(e.target.value)}
                      placeholder="Elite Pro Game Jersey"
                      className="w-full px-3 py-2 text-xs border border-zinc-300 rounded"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="new-sku-fabric" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Fabric Spec
                    </label>
                    <input
                      id="new-sku-fabric"
                      type="text"
                      required
                      value={newSkuFabric}
                      onChange={(e) => setNewSkuFabric(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-zinc-300 rounded"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-sku-price" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Base Price ($)
                    </label>
                    <input
                      id="new-sku-price"
                      type="number"
                      min={10}
                      required
                      value={newSkuPrice}
                      onChange={(e) => setNewSkuPrice(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono border border-zinc-300 rounded"
                    />
                  </div>
                  <div>
                    <label htmlFor="new-sku-lead" className="block text-xs font-semibold text-zinc-700 mb-1">
                      Lead Time (Days)
                    </label>
                    <input
                      id="new-sku-lead"
                      type="number"
                      min={7}
                      required
                      value={newSkuLead}
                      onChange={(e) => setNewSkuLead(e.target.value)}
                      className="w-full px-3 py-2 text-xs font-mono border border-zinc-300 rounded"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-xs">
                    <span className="font-semibold text-zinc-700">Construction:</span>
                    {MANUFACTURING_TYPES.map((m) => (
                      <label key={m} className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={newSkuOptions.includes(m)}
                          onChange={(e) => {
                            setNewSkuOptions((prev) =>
                              e.target.checked
                                ? [...prev, m]
                                : prev.filter((item) => item !== m)
                            );
                          }}
                          className="accent-[#DC1E28]"
                        />
                        <span>{m}</span>
                      </label>
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-zinc-950 text-white text-xs font-semibold rounded cursor-pointer"
                  >
                    Create SKU
                  </button>
                </div>
              </form>
            )}

            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                      <th className="py-3 px-4 font-semibold">SKU / Garment</th>
                      <th className="py-3 px-3 font-semibold text-right">Base</th>
                      {UNIFORM_SIZES.map((s) => (
                        <th key={s} className="py-3 px-2 font-semibold text-center w-16">
                          {s}
                        </th>
                      ))}
                      <th className="py-3 px-3 font-semibold text-right">Total</th>
                      <th className="py-3 px-4 font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {skus.map((sku) => {
                      const lowSizes = getLowStockSizes(sku.stock, sku.reorderThreshold);
                      return (
                        <tr key={sku.id} className="hover:bg-zinc-50/70">
                          <td className="py-3 px-4">
                            <div className="font-mono text-[11px] text-zinc-500">
                              {sku.sku} · {sku.sport}
                            </div>
                            <div className="font-semibold text-zinc-950">{sku.name}</div>
                            {lowSizes.length > 0 && (
                              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 mt-0.5">
                                <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                                <span>Low: {lowSizes.join(', ')}</span>
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold">
                            {formatCurrency(sku.basePrice)}
                          </td>
                          {UNIFORM_SIZES.map((size) => {
                            const val = sku.stock[size];
                            const isLow = val <= sku.reorderThreshold;
                            return (
                              <td key={size} className="py-3 px-1.5 text-center">
                                <input
                                  type="number"
                                  min={0}
                                  aria-label={`${sku.sku} size ${size} stock`}
                                  value={val}
                                  onChange={(e) =>
                                    void handleAdjustSizeStock(
                                      sku.id,
                                      size,
                                      Number(e.target.value)
                                    )
                                  }
                                  className={`w-14 px-1.5 py-1 text-center font-mono tabular-nums border rounded ${
                                    isLow
                                      ? 'border-amber-400 bg-amber-50 text-amber-950 font-semibold'
                                      : 'border-zinc-200 bg-white text-zinc-900'
                                  }`}
                                />
                              </td>
                            );
                          })}
                          <td className="py-3 px-3 text-right font-mono tabular-nums font-bold text-zinc-950">
                            {getTotalSkuStock(sku.stock)}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => void handleRestockSkuRow(sku, 10)}
                              className="px-2.5 py-1.5 bg-zinc-900 hover:bg-[#DC1E28] text-white text-[11px] font-semibold rounded cursor-pointer whitespace-nowrap"
                            >
                              +10 All Sizes
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: QUOTES */}
        {activeTab === 'quotes' && (
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-600">
                    <th className="py-3 px-4 font-semibold">Quote #</th>
                    <th className="py-3 px-4 font-semibold">Team &amp; Coach</th>
                    <th className="py-3 px-4 font-semibold">Sport &amp; Qty</th>
                    <th className="py-3 px-4 font-semibold">Notes</th>
                    <th className="py-3 px-4 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {quotes.map((qt) => (
                    <tr key={qt.id} className="hover:bg-zinc-50">
                      <td className="py-3 px-4 font-mono font-semibold text-zinc-950">
                        {qt.quoteNumber}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-semibold text-zinc-900">{qt.teamName}</div>
                        <div className="text-zinc-500">
                          {qt.coachName} · {qt.email} · {qt.phone}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-medium text-zinc-900">{qt.sport}</div>
                        <div className="font-mono tabular-nums text-zinc-500">
                          Est. {qt.estimatedQty} kits · {qt.timeline}
                        </div>
                      </td>
                      <td className="py-3 px-4 max-w-sm text-zinc-600">{qt.notes || '—'}</td>
                      <td className="py-3 px-4 text-right">
                        <select
                          aria-label={`Quote ${qt.quoteNumber} status`}
                          value={qt.status}
                          onChange={(e) =>
                            void handleUpdateQuoteStatus(
                              qt.id,
                              e.target.value as QuoteRequest['status']
                            )
                          }
                          className="px-2.5 py-1.5 border border-zinc-300 rounded bg-white text-xs font-semibold"
                        >
                          <option value="New">New</option>
                          <option value="Proof Sent">Proof Sent</option>
                          <option value="Converted">Converted</option>
                          <option value="Archived">Archived</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
