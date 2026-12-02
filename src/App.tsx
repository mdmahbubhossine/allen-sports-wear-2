import { useCallback, useEffect, useState } from 'react';
import { AdminPortal } from './components/AdminPortal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SizeChartModal } from './components/InfoModals';
import { QuoteModal } from './components/QuoteModal';
import { StorefrontHome } from './components/StorefrontHome';
import { TrackOrderView } from './components/TrackOrderView';
import { UniformCustomizer } from './components/UniformCustomizer';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { DesignDraftboardPage } from './components/pages/DesignDraftboardPage';
import { DistributorPage } from './components/pages/DistributorPage';
import { FaqsPage } from './components/pages/FaqsPage';
import { HowItWorksPage } from './components/pages/HowItWorksPage';
import { LegalPage } from './components/pages/LegalPage';
import { PromosPage } from './components/pages/PromosPage';
import { ShopCatalogPage } from './components/pages/ShopCatalogPage';
import { SizeChartsPage } from './components/pages/SizeChartsPage';
import { SportLandingPage } from './components/pages/SportLandingPage';
import { TheHuddlePage } from './components/pages/TheHuddlePage';
import type { CartUniformItem, InventorySku, SportName } from './lib/domain';
import { pathToRoute, viewToPath, type AppView } from './lib/routes';

export default function App() {
  const initialRoute =
    typeof window !== 'undefined' ? pathToRoute(window.location.pathname) : { view: 'home' as AppView };

  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [activeSport, setActiveSport] = useState<SportName>(initialRoute.sport || 'Basketball');
  const [skus, setSkus] = useState<InventorySku[]>([]);
  const [loadingSkus, setLoadingSkus] = useState(true);

  const [customizerSport, setCustomizerSport] = useState<SportName>(initialRoute.sport || 'Basketball');
  const [customizerSkuId, setCustomizerSkuId] = useState<number | undefined>(undefined);
  const [customizerTemplateId, setCustomizerTemplateId] = useState<string | undefined>(undefined);
  const [trackOrderQuery, setTrackOrderQuery] = useState<string>('AS-2026-1001');

  const [cart, setCart] = useState<CartUniformItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSport, setQuoteSport] = useState<SportName>('Basketball');
  const [sizeChartOpen, setSizeChartOpen] = useState(false);

  const fetchInventory = useCallback(async () => {
    try {
      const res = await fetch('/api/inventory');
      const data = (await res.json()) as { skus?: InventorySku[] };
      if (data.skus) {
        setSkus(data.skus);
      }
    } finally {
      setLoadingSkus(false);
    }
  }, []);

  useEffect(() => {
    void fetchInventory();
  }, [fetchInventory]);

  useEffect(() => {
    const handlePop = () => {
      const route = pathToRoute(window.location.pathname);
      setActiveView(route.view);
      if (route.sport) {
        setActiveSport(route.sport);
      }
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const pushRoute = (view: AppView, sport?: SportName) => {
    const nextPath = viewToPath(view, sport);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
  };

  const handleNavigate = (
    view: AppView,
    opts?: { sport?: SportName; sectionId?: string }
  ) => {
    const targetSport = opts?.sport || activeSport;
    if (opts?.sport) {
      setActiveSport(opts.sport);
    }
    setActiveView(view);
    pushRoute(view, targetSport);

    if (view === 'home' && opts?.sectionId) {
      setTimeout(() => {
        const el = document.getElementById(opts.sectionId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartDesign = (sport?: SportName, skuId?: number, templateId?: string) => {
    if (sport) {
      setCustomizerSport(sport);
      setActiveSport(sport);
    }
    setCustomizerSkuId(skuId);
    setCustomizerTemplateId(templateId);
    setActiveView('customizer');
    pushRoute('customizer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuote = (sport: SportName = 'Basketball') => {
    setQuoteSport(sport);
    setQuoteModalOpen(true);
  };

  const handleAddToCart = (item: CartUniformItem) => {
    setCart((prev) => [...prev, item]);
    setCartOpen(true);
  };

  const handleRemoveFromCart = (localId: string) => {
    setCart((prev) => prev.filter((item) => item.localId !== localId));
  };

  const cartUnitCount = cart.reduce((sum, item) => sum + item.roster.length, 0);
  const isBuilderView = activeView === 'customizer';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#16130F]">
      {!isBuilderView && (
        <Header
          activeView={activeView}
          onNavigate={handleNavigate}
          onStartDesign={(sp) => handleStartDesign(sp)}
          onOpenQuote={() => handleOpenQuote(activeSport)}
          cartUnitCount={cartUnitCount}
          cartItemCount={cart.length}
          onOpenCart={() => setCartOpen(true)}
        />
      )}

      <main className="flex-1">
        {activeView === 'home' && (
          <StorefrontHome
            skus={skus}
            loadingSkus={loadingSkus}
            onStartDesign={handleStartDesign}
            onOpenQuote={() => handleOpenQuote('Basketball')}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'shop' && (
          <ShopCatalogPage
            skus={skus}
            onNavigate={handleNavigate}
            onStartDesign={handleStartDesign}
            onOpenQuote={handleOpenQuote}
          />
        )}

        {activeView === 'sport' && (
          <SportLandingPage
            sport={activeSport}
            skus={skus}
            onStartDesign={handleStartDesign}
            onOpenQuote={handleOpenQuote}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'design' && (
          <DesignDraftboardPage
            skus={skus}
            onStartDesign={handleStartDesign}
            onOpenQuote={handleOpenQuote}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'how-it-works' && (
          <HowItWorksPage
            onStartDesign={handleStartDesign}
            onOpenQuote={handleOpenQuote}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'about' && (
          <AboutPage onStartDesign={handleStartDesign} onOpenQuote={handleOpenQuote} />
        )}

        {activeView === 'promos' && (
          <PromosPage
            onStartDesign={handleStartDesign}
            onOpenQuote={handleOpenQuote}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'contact' && <ContactPage onStartDesign={handleStartDesign} />}

        {activeView === 'faqs' && (
          <FaqsPage onOpenQuote={handleOpenQuote} onStartDesign={handleStartDesign} />
        )}

        {activeView === 'size-charts' && (
          <SizeChartsPage onStartDesign={handleStartDesign} onNavigate={handleNavigate} />
        )}

        {activeView === 'the-huddle' && (
          <TheHuddlePage onStartDesign={handleStartDesign} onOpenQuote={handleOpenQuote} />
        )}

        {activeView === 'distributor' && <DistributorPage />}

        {activeView === 'privacy' && <LegalPage type="privacy" />}

        {activeView === 'terms' && <LegalPage type="terms" />}

        {activeView === 'customizer' && (
          <UniformCustomizer
            skus={skus}
            initialSport={customizerSport}
            initialSkuId={customizerSkuId}
            initialTemplateId={customizerTemplateId}
            cartUnitCount={cartUnitCount}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartOpen(true)}
            onOpenQuote={handleOpenQuote}
            onBackHome={() => handleNavigate('home', { sectionId: 'top' })}
            onOpenSizeChart={() => setSizeChartOpen(true)}
          />
        )}

        {activeView === 'track' && <TrackOrderView initialOrderQuery={trackOrderQuery} />}

        {activeView === 'admin' && (
          <AdminPortal onInventoryUpdated={() => void fetchInventory()} />
        )}
      </main>

      {!isBuilderView && (
        <Footer
          onNavigate={handleNavigate}
          onStartDesign={(sp) => handleStartDesign(sp)}
          onOpenQuote={() => handleOpenQuote(activeSport)}
        />
      )}

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={() => setCart([])}
        onOrderCreated={() => {
          void fetchInventory();
        }}
        onTrackOrder={(orderNumber) => {
          setTrackOrderQuery(orderNumber);
          handleNavigate('track');
        }}
        onStartDesign={() => handleStartDesign()}
      />

      <QuoteModal
        open={quoteModalOpen}
        initialSport={quoteSport}
        onClose={() => setQuoteModalOpen(false)}
      />

      <SizeChartModal
        open={sizeChartOpen}
        onClose={() => setSizeChartOpen(false)}
        onStartDesign={(sp) => handleStartDesign(sp)}
      />
    </div>
  );
}
