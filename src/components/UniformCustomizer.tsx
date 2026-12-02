import {
  AlertTriangle,
  Check,
  Plus,
  RotateCcw,
  Ruler,
  ShoppingBag,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  ALL_BUILDER_COLORS,
  BUILDER_FONTS,
  BUILDER_PATTERN_OVERLAYS,
  DESIGN_TEMPLATES,
  EXTENDED_BUILDER_COLORS,
  findColorName,
  MASCOT_LOGOS,
  PRIMARY_BUILDER_COLORS,
  type BuilderPatternOverlay,
  type DesignTemplate,
} from '../lib/builderCatalog';
import {
  calculateKitUnitPrice,
  formatCurrency,
  getTotalSkuStock,
  MINIMUM_TEAM_ORDER_QTY,
  PLAYER_CUTS,
  SPORTS,
  UNIFORM_SIZES,
  validateRosterAndStock,
  type CartUniformItem,
  type InventorySku,
  type ManufacturingType,
  type PlayerCut,
  type RosterPlayer,
  type SportName,
  type UniformDesignConfig,
  type UniformSize,
} from '../lib/domain';
import {
  AllenBrandMarkSvg,
  BuilderArcTextPreviewSvg,
  BuilderStepASvg,
  BuilderStepHexSvg,
  PatternSwatchTileSvg,
} from './BrandSvgs';
import { JerseyPreviewSvg, MascotEmblemSvg, UniformStudioCanvas } from './JerseyPreviewSvg';

interface UniformCustomizerProps {
  skus: InventorySku[];
  initialSport?: SportName;
  initialSkuId?: number;
  initialTemplateId?: string;
  cartUnitCount: number;
  onAddToCart: (item: CartUniformItem) => void;
  onOpenCart: () => void;
  onOpenQuote: (sport: SportName) => void;
  onBackHome: () => void;
  onOpenSizeChart: () => void;
}

type BuilderStep = 1 | 2 | 3 | 4;
type ColorZone = 'main' | 'accent1' | 'accent2';
type GarmentViewMode = 'full' | 'jersey' | 'shorts';

function buildStarterRoster(count = 8): RosterPlayer[] {
  const defaultNumbers = ['3', '5', '7', '10', '12', '15', '21', '23', '24', '32', '34', '44'];
  const defaultSizes: UniformSize[] = ['AS', 'AM', 'AM', 'AL', 'AM', 'AL', 'AS', 'AXL'];
  return Array.from({ length: count }, (_, idx) => ({
    id: `starter-${Date.now()}-${idx}`,
    playerName: `Player ${idx + 1}`,
    jerseyNumber: defaultNumbers[idx % defaultNumbers.length],
    size: defaultSizes[idx % defaultSizes.length],
    cut: "Men's" as PlayerCut,
  }));
}

export function UniformCustomizer({
  skus,
  initialSport,
  initialSkuId,
  initialTemplateId,
  cartUnitCount,
  onAddToCart,
  onOpenCart,
  onOpenQuote,
  onBackHome,
  onOpenSizeChart,
}: UniformCustomizerProps) {
  const [step, setStep] = useState<BuilderStep>(1);
  const [selectedSport, setSelectedSport] = useState<SportName>(initialSport || 'Basketball');
  const sportSkus = skus.filter((s) => s.sport === selectedSport);
  const [selectedSkuId, setSelectedSkuId] = useState<number>(
    initialSkuId || sportSkus[0]?.id || skus[0]?.id || 0
  );

  // Sync sport/sku when user clicks from storefront
  useEffect(() => {
    if (initialSport) setSelectedSport(initialSport);
  }, [initialSport]);

  useEffect(() => {
    if (initialSkuId) {
      setSelectedSkuId(initialSkuId);
      return;
    }
    const matching = skus.filter((s) => s.sport === selectedSport);
    if (matching.length > 0 && !matching.some((m) => m.id === selectedSkuId)) {
      setSelectedSkuId(matching[0].id);
    }
  }, [selectedSport, initialSkuId, skus, selectedSkuId]);

  const activeSku = skus.find((s) => s.id === selectedSkuId) || sportSkus[0] || skus[0] || null;

  // Step 1 default template matches Allen Sportswear live Burnt Ember or initialTemplateId
  const initialTemplate =
    (initialTemplateId && DESIGN_TEMPLATES.find((t) => t.id === initialTemplateId)) ||
    DESIGN_TEMPLATES.find((t) => t.sport === (initialSport || 'Basketball')) ||
    DESIGN_TEMPLATES[0];

  const [design, setDesign] = useState<UniformDesignConfig>(() => ({
    designTemplateId: initialTemplate.id,
    designTemplateName: initialTemplate.name,
    primaryColor: initialTemplate.mainColor,
    secondaryColor: initialTemplate.accent1Color,
    accentColor: initialTemplate.accent2Color,
    pattern: 'Side Velocity',
    patternOverlay: 'None',
    gradientEnabled: false,
    gradientColor: initialTemplate.accent2Color,
    fontStyle: 'BLOCK',
    numberFontStyle: 'BLOCK',
    teamText: 'ALLEN',
    textFillColor: initialTemplate.accent1Color,
    textOutlineColor: initialTemplate.accent2Color,
    numberFillColor: initialTemplate.accent1Color,
    numberOutlineColor: initialTemplate.accent2Color,
    textLayout: 'Arc',
    showPlayerName: false,
    includeShorts: true,
    logoId: undefined,
    logoPlacement: 'Left Chest',
    ghostMascotId: undefined,
    notes: '',
  }));

  useEffect(() => {
    if (initialTemplateId) {
      const tpl = DESIGN_TEMPLATES.find((t) => t.id === initialTemplateId);
      if (tpl) {
        setSelectedSport(tpl.sport);
        setPreviewNumber(tpl.sampleNumber);
        setDesign((prev) => ({
          ...prev,
          designTemplateId: tpl.id,
          designTemplateName: tpl.name,
          primaryColor: tpl.mainColor,
          secondaryColor: tpl.accent1Color,
          accentColor: tpl.accent2Color,
          gradientColor: tpl.accent2Color,
          textFillColor: tpl.accent1Color,
          textOutlineColor: tpl.accent2Color,
          numberFillColor: tpl.accent1Color,
          numberOutlineColor: tpl.accent2Color,
        }));
      }
    }
  }, [initialTemplateId]);

  // Update template preset cleanly if initialSport changes
  useEffect(() => {
    if (initialTemplateId) return;
    const sportTpl = DESIGN_TEMPLATES.find((t) => t.sport === selectedSport);
    if (sportTpl && design.designTemplateId && !design.designTemplateId.startsWith(sportTpl.id.split('-')[0])) {
      setDesign((prev) => ({
        ...prev,
        designTemplateId: sportTpl.id,
        designTemplateName: sportTpl.name,
        primaryColor: sportTpl.mainColor,
        secondaryColor: sportTpl.accent1Color,
        accentColor: sportTpl.accent2Color,
        textFillColor: sportTpl.accent1Color,
        textOutlineColor: sportTpl.accent2Color,
        numberFillColor: sportTpl.accent1Color,
        numberOutlineColor: sportTpl.accent2Color,
      }));
    }
  }, [selectedSport, design.designTemplateId, initialTemplateId]);

  // Step 1 UI state
  const [garmentViewMode, setGarmentViewMode] = useState<GarmentViewMode>('full');
  const [activeZone, setActiveZone] = useState<ColorZone>('main');
  const [showExtendedColors, setShowExtendedColors] = useState(false);
  const [showGradientPanel, setShowGradientPanel] = useState(false);
  const [showPatternPanel, setShowPatternPanel] = useState(false);

  // Step 2 UI state
  const [textTab, setTextTab] = useState<'team' | 'number'>('team');
  const [showMoreFonts, setShowMoreFonts] = useState(false);
  const [previewNumber, setPreviewNumber] = useState('23');
  const [previewPlayerName, setPreviewPlayerName] = useState('JOHNSON');

  // Step 3 UI state
  const [logoTab, setLogoTab] = useState<'logos' | 'ghost'>('logos');
  const [showMoreLogos, setShowMoreLogos] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Step 4 UI state: Save Design (Quote) OR Build Team Roster (Cart/Order)
  const [saveMode, setSaveMode] = useState<'save' | 'roster'>('save');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [saveEmail, setSaveEmail] = useState('');
  const [savePhone, setSavePhone] = useState('');
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [savingDesign, setSavingDesign] = useState(false);
  const [savedQuoteNumber, setSavedQuoteNumber] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Roster & Manufacturing state
  const [manufacturingType, setManufacturingType] = useState<ManufacturingType>('Sublimation');
  const [isSampleOrder, setIsSampleOrder] = useState(false);
  const [roster, setRoster] = useState<RosterPlayer[]>(() => buildStarterRoster(8));
  const [previewPlayerIndex, setPreviewPlayerIndex] = useState(0);
  const [addedBanner, setAddedBanner] = useState<string | null>(null);

  // Design Template Modal
  const [designModalOpen, setDesignModalOpen] = useState(false);
  const [modalSportTab, setModalSportTab] = useState<SportName>(selectedSport);

  useEffect(() => {
    if (activeSku && !activeSku.manufacturingOptions.includes(manufacturingType)) {
      setManufacturingType(activeSku.manufacturingOptions[0]);
    }
  }, [activeSku, manufacturingType]);

  const activeZoneHex =
    activeZone === 'main'
      ? design.primaryColor
      : activeZone === 'accent1'
      ? design.secondaryColor
      : design.accentColor;

  const setZoneColor = (hex: string) => {
    setDesign((prev) => {
      if (activeZone === 'main') return { ...prev, primaryColor: hex };
      if (activeZone === 'accent1') return { ...prev, secondaryColor: hex };
      return { ...prev, accentColor: hex };
    });
  };

  const handleApplyTemplate = (tpl: DesignTemplate) => {
    setSelectedSport(tpl.sport);
    setModalSportTab(tpl.sport);
    setPreviewNumber(tpl.sampleNumber);
    setDesign((prev) => ({
      ...prev,
      designTemplateId: tpl.id,
      designTemplateName: tpl.name,
      primaryColor: tpl.mainColor,
      secondaryColor: tpl.accent1Color,
      accentColor: tpl.accent2Color,
      gradientColor: tpl.accent2Color,
      textFillColor: tpl.accent1Color,
      textOutlineColor: tpl.accent2Color,
      numberFillColor: tpl.accent1Color,
      numberOutlineColor: tpl.accent2Color,
    }));
    setDesignModalOpen(false);
  };

  const handleResetColors = () => {
    const currentTpl =
      DESIGN_TEMPLATES.find((t) => t.id === design.designTemplateId) || DESIGN_TEMPLATES[0];
    setDesign((prev) => ({
      ...prev,
      primaryColor: currentTpl.mainColor,
      secondaryColor: currentTpl.accent1Color,
      accentColor: currentTpl.accent2Color,
      gradientEnabled: false,
      patternOverlay: 'None',
      textFillColor: currentTpl.accent1Color,
      textOutlineColor: currentTpl.accent2Color,
      numberFillColor: currentTpl.accent1Color,
      numberOutlineColor: currentTpl.accent2Color,
    }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDesign((prev) => ({
          ...prev,
          logoDataUrl: reader.result as string,
          logoId: undefined,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveDesignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    if (!firstName.trim() || !saveEmail.trim()) {
      setSaveError('Please enter your first name and email address so we can send your design.');
      return;
    }

    setSavingDesign(true);
    try {
      const summaryNote = [
        `Saved Builder Design: ${design.designTemplateName || 'Custom'} (${selectedSport})`,
        `Colors: Main=${findColorName(design.primaryColor)}, Accent1=${findColorName(design.secondaryColor)}, Accent2=${findColorName(design.accentColor)}`,
        `Pattern=${design.patternOverlay || 'None'}, TeamText="${design.teamText}", Font=${design.fontStyle}, Layout=${design.textLayout || 'Arc'}`,
        smsOptIn ? 'SMS updates requested' : 'Email only',
      ].join(' | ');

      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coachName: `${firstName.trim()} ${lastName.trim()}`.trim(),
          email: saveEmail.trim(),
          phone: savePhone.trim() || '(407) 555-0100',
          teamName: design.teamText || 'My Team',
          sport: selectedSport,
          estimatedQty: roster.length || 12,
          timeline: '3–4 Weeks Standard',
          notes: summaryNote,
        }),
      });
      const data = (await res.json()) as { quote?: { quoteNumber: string }; error?: string };
      if (!res.ok || !data.quote) {
        setSaveError(data.error || 'Could not save design.');
      } else {
        setSavedQuoteNumber(data.quote.quoteNumber);
      }
    } catch {
      setSaveError('Network error saving your design.');
    } finally {
      setSavingDesign(false);
    }
  };

  // Roster helpers
  const validation = activeSku
    ? validateRosterAndStock(roster, activeSku.stock, isSampleOrder)
    : {
        valid: false,
        errors: ['Loading SKU stock...'],
        requestedBySize: { YS: 0, YM: 0, YL: 0, AS: 0, AM: 0, AL: 0, AXL: 0, A2XL: 0 },
        totalUnits: roster.length,
      };
  const pricing = activeSku
    ? calculateKitUnitPrice(activeSku.basePrice, manufacturingType, design.includeShorts, roster.length)
    : { listUnitPrice: 54, discountedUnitPrice: 54, discountRate: 0 };
  const lineTotal = pricing.discountedUnitPrice * roster.length;

  const activeRosterPlayer = roster[previewPlayerIndex] || roster[0];
  const displayNumber = saveMode === 'roster' && activeRosterPlayer ? activeRosterPlayer.jerseyNumber : previewNumber;
  const displayPlayerName =
    saveMode === 'roster' && activeRosterPlayer ? activeRosterPlayer.playerName : previewPlayerName;

  const addPlayerRow = () => {
    const nextNum = String(roster.length + 10);
    setRoster((prev) => [
      ...prev,
      {
        id: `row-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        playerName: `Player ${prev.length + 1}`,
        jerseyNumber: nextNum,
        size: 'AM',
        cut: "Men's",
      },
    ]);
  };

  const updatePlayerRow = (id: string, field: keyof Omit<RosterPlayer, 'id'>, value: string) => {
    setRoster((prev) => prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)));
  };

  const removePlayerRow = (id: string) => {
    setRoster((prev) => prev.filter((row) => row.id !== id));
    setPreviewPlayerIndex(0);
  };

  const handleToggleSampleMode = (sampleOn: boolean) => {
    setIsSampleOrder(sampleOn);
    if (sampleOn) {
      setRoster((prev) => [prev[0] || buildStarterRoster(1)[0]]);
      setPreviewPlayerIndex(0);
    } else if (roster.length < MINIMUM_TEAM_ORDER_QTY) {
      setRoster(buildStarterRoster(MINIMUM_TEAM_ORDER_QTY));
    }
  };

  const handleAddToBag = () => {
    if (!activeSku || !validation.valid) return;
    onAddToCart({
      localId: `bag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      skuId: activeSku.id,
      skuCode: activeSku.sku,
      productName: `${activeSku.name} — ${design.designTemplateName || 'Custom'}`,
      sport: activeSku.sport,
      manufacturingType,
      isSampleOrder,
      design: { ...design },
      roster: roster.map((r) => ({ ...r })),
      basePrice: activeSku.basePrice,
    });
    setAddedBanner(
      `${roster.length} ${activeSku.sport} uniform${roster.length > 1 ? 's' : ''} added to your Team Bag.`
    );
    setTimeout(() => setAddedBanner(null), 4000);
  };

  const visibleSwatches = showExtendedColors ? ALL_BUILDER_COLORS : PRIMARY_BUILDER_COLORS;
  const visibleFonts = showMoreFonts ? BUILDER_FONTS : BUILDER_FONTS.filter((f) => !f.extended);
  const visibleLogos = showMoreLogos ? MASCOT_LOGOS : MASCOT_LOGOS.slice(0, 12);
  const modalTemplates = DESIGN_TEMPLATES.filter((t) => t.sport === modalSportTab);

  const stepsMeta: Array<{ num: BuilderStep; label: string }> = [
    { num: 1, label: 'Design & Color' },
    { num: 2, label: 'Name & Number' },
    { num: 3, label: 'Logo' },
    { num: 4, label: 'Save' },
  ];

  const mainQuickColors = Array.from(
    new Set(['#FFFFFF', '#EC1C2D', design.secondaryColor, design.accentColor, '#000000'].map((c) => c.toUpperCase()))
  );
  const outlineColors = ['#FFFFFF', '#EC1C2D', '#808080', '#000000'];

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden flex flex-col bg-white text-[#16130F]">
      {/* Builder Top Dark Bar (matches https://www.allensportswear.com/builder/) */}
      <header className="bg-[#162032] text-white h-12 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-2 whitespace-nowrap cursor-pointer hover:opacity-90"
            aria-label="Allen Sportswear home"
          >
            <AllenBrandMarkSvg variant="light" />
            <span className="font-display text-xs tracking-[0.06em] text-white">
              ALLEN SPORTSWEAR
            </span>
          </button>
          <span className="text-white/25 hidden sm:inline" aria-hidden="true">
            |
          </span>
          <span className="text-xs text-white/75 hidden sm:inline whitespace-nowrap">
            Uniform Builder
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSizeChart}
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-medium text-white/80 hover:text-white cursor-pointer whitespace-nowrap"
          >
            <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Size Charts</span>
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/20 border border-white/15 rounded-[2px] text-[11px] font-semibold text-white cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D71C24]" aria-hidden="true" />
            <span>Bag ({cartUnitCount})</span>
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="text-[11px] font-semibold text-white/80 hover:text-white cursor-pointer whitespace-nowrap"
          >
            ← Back to Site
          </button>
        </div>
      </header>

      {/* 4-Step Horizontal Stepper Bar */}
      <nav
        aria-label="Builder steps"
        className="grid grid-cols-4 border-b border-[#E4E2DD] bg-white shrink-0"
      >
        {stepsMeta.map((s) => {
          const isActive = step === s.num;
          const isCompleted = step > s.num;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`py-3 px-2 flex items-center justify-center gap-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#D71C24] text-[#16130F]'
                  : isCompleted
                  ? 'border-transparent text-[#16130F] hover:bg-[#F7F6F4]'
                  : 'border-transparent text-[#78716C] hover:text-[#16130F]'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${
                  isActive
                    ? 'bg-[#D71C24] text-white'
                    : isCompleted
                    ? 'bg-[#16130F] text-white'
                    : 'bg-[#E4E2DD] text-[#57534E]'
                }`}
              >
                {s.num}
              </span>
              <span className="truncate hidden sm:inline">{s.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Main Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
        {/* Left Region: Uniform Preview Canvas */}
        <section
          aria-label="Uniform preview"
          className="lg:col-span-8 p-4 sm:p-6 flex flex-col gap-4 bg-white overflow-y-auto"
        >
          {/* Top Garment Toggle + Sport Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex p-1 bg-[#F4F3EF] border border-[#E4E2DD] rounded-full">
              <button
                type="button"
                onClick={() => {
                  setGarmentViewMode('full');
                  setDesign((d) => ({ ...d, includeShorts: true }));
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  garmentViewMode === 'full'
                    ? 'bg-white text-[#16130F] shadow-xs'
                    : 'text-[#57534E] hover:text-[#16130F]'
                }`}
              >
                Jersey + Shorts
              </button>
              <button
                type="button"
                onClick={() => {
                  setGarmentViewMode('jersey');
                  setDesign((d) => ({ ...d, includeShorts: false }));
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  garmentViewMode === 'jersey'
                    ? 'bg-white text-[#16130F] shadow-xs'
                    : 'text-[#57534E] hover:text-[#16130F]'
                }`}
              >
                Jersey only
              </button>
              <button
                type="button"
                onClick={() => {
                  setGarmentViewMode('shorts');
                  setDesign((d) => ({ ...d, includeShorts: true }));
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  garmentViewMode === 'shorts'
                    ? 'bg-white text-[#16130F] shadow-xs'
                    : 'text-[#57534E] hover:text-[#16130F]'
                }`}
              >
                Shorts only
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <label htmlFor="builder-sport-select" className="text-[#78716C] font-medium">
                Sport:
              </label>
              <select
                id="builder-sport-select"
                value={selectedSport}
                onChange={(e) => {
                  const sp = e.target.value as SportName;
                  setSelectedSport(sp);
                  const tpl = DESIGN_TEMPLATES.find((t) => t.sport === sp);
                  if (tpl) handleApplyTemplate(tpl);
                }}
                className="px-2.5 py-1 border border-[#E4E2DD] rounded-[2px] bg-white text-xs font-semibold text-[#16130F]"
              >
                {SPORTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Warm Stone Studio Preview Card */}
          <div className="flex-1 bg-[#F4F3EF] border border-[#EAE7E1] rounded-xl p-5 sm:p-8 flex items-center justify-center">
            <UniformStudioCanvas
              sport={selectedSport}
              design={design}
              playerNumber={displayNumber}
              playerName={displayPlayerName}
              garmentViewMode={garmentViewMode}
            />
          </div>
        </section>

        {/* Right Sidebar: Step-Specific Options */}
        <aside
          aria-label="Options"
          className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#E4E2DD] bg-white p-5 sm:p-6 overflow-y-auto"
        >
          {/* STEP 1: DESIGN & COLOR */}
          {step === 1 && (
            <div className="space-y-5">
              {/* Choose a zone */}
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]">
                  Choose a zone
                </p>
                <div className="grid grid-cols-3 p-1 bg-[#F4F3EF] rounded-full border border-[#E4E2DD]">
                  {(
                    [
                      { key: 'main', label: 'Main', hex: design.primaryColor },
                      { key: 'accent1', label: 'Accent 1', hex: design.secondaryColor },
                      { key: 'accent2', label: 'Accent 2', hex: design.accentColor },
                    ] as const
                  ).map((z) => {
                    const active = activeZone === z.key;
                    return (
                      <button
                        key={z.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setActiveZone(z.key)}
                        className={`py-2 px-2 rounded-full flex flex-col items-center gap-1 text-[11px] font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-white text-[#16130F] shadow-xs'
                            : 'text-[#57534E] hover:text-[#16130F]'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-black/15"
                          style={{ backgroundColor: z.hex }}
                        />
                        <span>{z.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pick a color */}
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]">
                  Pick a color
                </p>
                <div className="grid grid-cols-9 sm:grid-cols-10 lg:grid-cols-8 xl:grid-cols-10 gap-2">
                  {visibleSwatches.map((sw) => {
                    const selected = activeZoneHex.toUpperCase() === sw.hex.toUpperCase();
                    return (
                      <button
                        key={sw.name}
                        type="button"
                        title={sw.name}
                        aria-label={sw.name}
                        onClick={() => setZoneColor(sw.hex)}
                        className={`w-7 h-7 rounded-full border cursor-pointer transition-transform ${
                          selected
                            ? 'ring-2 ring-offset-2 ring-[#16130F] scale-110'
                            : 'border-black/15 hover:scale-105'
                        }`}
                        style={{ backgroundColor: sw.hex }}
                      />
                    );
                  })}
                </div>

                {showExtendedColors && (
                  <p className="text-[11px] text-[#78716C] leading-snug pt-1">
                    Screen colors vary by production run. Your rep will confirm exact colors before
                    we finalize.
                  </p>
                )}

                <div className="divide-y divide-[#EAE7E1] border-t border-b border-[#EAE7E1] pt-1">
                  <button
                    type="button"
                    onClick={() => setShowExtendedColors((p) => !p)}
                    className="w-full py-2.5 text-left text-xs font-medium text-[#57534E] hover:text-[#16130F] cursor-pointer"
                  >
                    {showExtendedColors ? '− fewer colors' : '+ 23 more colors'}
                  </button>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowGradientPanel((p) => !p)}
                      className="w-full py-2.5 text-left text-xs font-bold uppercase tracking-[0.06em] text-[#57534E] hover:text-[#16130F] cursor-pointer"
                    >
                      {showGradientPanel ? '− Gradient' : '+ Gradient'}
                    </button>
                    {showGradientPanel && (
                      <div className="pb-3 space-y-2.5">
                        <label className="flex items-center gap-2 text-xs text-[#16130F] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(design.gradientEnabled)}
                            onChange={(e) =>
                              setDesign((d) => ({ ...d, gradientEnabled: e.target.checked }))
                            }
                            className="accent-[#D71C24]"
                          />
                          <span>Enable vertical fade gradient on garment body</span>
                        </label>
                        {design.gradientEnabled && (
                          <div className="flex flex-wrap gap-1.5">
                            {PRIMARY_BUILDER_COLORS.slice(0, 11).map((c) => (
                              <button
                                key={`grad-${c.hex}`}
                                type="button"
                                title={`Fade to ${c.name}`}
                                onClick={() =>
                                  setDesign((d) => ({ ...d, gradientColor: c.hex }))
                                }
                                className={`w-6 h-6 rounded-full border cursor-pointer ${
                                  design.gradientColor === c.hex
                                    ? 'ring-2 ring-offset-1 ring-[#16130F]'
                                    : 'border-black/15'
                                }`}
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowPatternPanel((p) => !p)}
                      className="w-full py-2.5 text-left text-xs font-bold uppercase tracking-[0.06em] text-[#57534E] hover:text-[#16130F] cursor-pointer"
                    >
                      {showPatternPanel ? '− Pattern' : '+ Pattern'}
                    </button>
                    {showPatternPanel && (
                      <div className="pb-3 grid grid-cols-4 gap-2">
                        {BUILDER_PATTERN_OVERLAYS.map((pat: BuilderPatternOverlay) => {
                          const active = (design.patternOverlay || 'None') === pat;
                          return (
                            <button
                              key={pat}
                              type="button"
                              onClick={() => setDesign((d) => ({ ...d, patternOverlay: pat }))}
                              className={`p-2 rounded-[4px] border text-center cursor-pointer transition-colors ${
                                active
                                  ? 'border-[#D71C24] bg-red-50/40 text-[#D71C24]'
                                  : 'border-[#E4E2DD] hover:border-[#16130F] text-[#57534E]'
                              }`}
                            >
                              <div className="h-8 rounded-[2px] bg-[#EAE7E1] mb-1 flex items-center justify-center overflow-hidden px-1">
                                <PatternSwatchTileSvg pattern={pat} />
                              </div>
                              <div className="text-[10px] font-medium truncate">{pat}</div>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleResetColors}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#78716C] hover:text-[#16130F] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    <span>Reset colors</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: NAME & NUMBER */}
          {step === 2 && (
            <div className="space-y-5">
              {/* Segmented Team Name / Number switcher */}
              <div className="grid grid-cols-2 p-1 bg-[#F4F3EF] rounded-full border border-[#E4E2DD]">
                <button
                  type="button"
                  onClick={() => setTextTab('team')}
                  className={`py-2 px-3 rounded-full flex flex-col items-center gap-0.5 text-[11px] font-semibold cursor-pointer transition-all ${
                    textTab === 'team' ? 'bg-white text-[#16130F] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  <span className="font-display text-sm">AB</span>
                  <span>Team Name</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTextTab('number')}
                  className={`py-2 px-3 rounded-full flex flex-col items-center gap-0.5 text-[11px] font-semibold cursor-pointer transition-all ${
                    textTab === 'number' ? 'bg-white text-[#16130F] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  <span className="font-display text-sm">23</span>
                  <span>Number</span>
                </button>
              </div>

              {textTab === 'team' ? (
                <>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="builder-team-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]"
                    >
                      Team Name
                    </label>
                    <input
                      id="builder-team-name"
                      type="text"
                      maxLength={14}
                      value={design.teamText}
                      onChange={(e) => setDesign((d) => ({ ...d, teamText: e.target.value }))}
                      placeholder="ALLEN"
                      className="w-full px-3 py-2 border border-[#E4E2DD] rounded-[4px] font-display text-base uppercase focus:outline-none focus:border-[#16130F]"
                    />
                  </div>

                  {/* Fill & Outline */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C] w-16">
                        Fill
                      </span>
                      <div className="flex items-center gap-2 flex-1">
                        {mainQuickColors.map((hex, idx) => (
                          <button
                            key={`tfill-${idx}-${hex}`}
                            type="button"
                            onClick={() => setDesign((d) => ({ ...d, textFillColor: hex }))}
                            aria-label={`Team name fill ${findColorName(hex)}`}
                            className={`w-6 h-6 rounded-full border cursor-pointer ${
                              (design.textFillColor || design.secondaryColor) === hex
                                ? 'ring-2 ring-offset-1 ring-[#16130F]'
                                : 'border-black/20'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C] w-16">
                        Outline
                      </span>
                      <div className="flex items-center gap-2 flex-1">
                        <button
                          type="button"
                          onClick={() => setDesign((d) => ({ ...d, textOutlineColor: '' }))}
                          aria-label="No outline"
                          className={`w-6 h-6 rounded-full border border-dashed border-zinc-400 flex items-center justify-center text-xs cursor-pointer ${
                            design.textOutlineColor === '' ? 'ring-2 ring-offset-1 ring-[#16130F]' : ''
                          }`}
                        >
                          ×
                        </button>
                        {outlineColors.map((hex) => (
                          <button
                            key={`tout-${hex}`}
                            type="button"
                            onClick={() => setDesign((d) => ({ ...d, textOutlineColor: hex }))}
                            aria-label={`Team name outline ${findColorName(hex)}`}
                            className={`w-6 h-6 rounded-full border cursor-pointer ${
                              design.textOutlineColor === hex
                                ? 'ring-2 ring-offset-1 ring-[#16130F]'
                                : 'border-black/20'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Font Grid */}
                  <div className="space-y-2">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]">
                      Font
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {visibleFonts.map((f) => {
                        const active = design.fontStyle === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setDesign((d) => ({ ...d, fontStyle: f.id }))}
                            className={`py-2 px-1.5 rounded-[4px] border text-center cursor-pointer transition-colors ${
                              active
                                ? 'border-[#D71C24] ring-1 ring-[#D71C24] bg-red-50/20'
                                : 'border-[#E4E2DD] hover:border-[#16130F]'
                            }`}
                          >
                            <div
                              className="text-sm text-[#16130F]"
                              style={{
                                fontFamily: f.fontFamily,
                                fontWeight: f.fontWeight,
                                fontStyle: f.fontStyle || 'normal',
                              }}
                            >
                              AB
                            </div>
                            <div className="text-[9px] font-bold uppercase tracking-[0.06em] text-[#78716C] mt-0.5 truncate">
                              {f.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowMoreFonts((p) => !p)}
                      className="text-xs font-medium text-[#D71C24] hover:underline cursor-pointer pt-1"
                    >
                      {showMoreFonts ? '− Fewer fonts' : '+ More fonts'}
                    </button>
                  </div>

                  {/* Layout: Arc / Straight / Wave (matching Allen Builder SVG layout tiles) */}
                  <div className="pt-2 border-t border-[#EAE7E1] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]">
                        Text Layout
                      </span>
                      <span className="text-xs font-semibold text-[#D71C24]">
                        {design.textLayout || 'Arc'}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Arc', 'Straight', 'Wave'] as const).map((lay) => {
                        const active = (design.textLayout || 'Arc') === lay;
                        return (
                          <button
                            key={lay}
                            type="button"
                            onClick={() => setDesign((d) => ({ ...d, textLayout: lay }))}
                            className={`py-2 px-2 rounded-[4px] border flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                              active
                                ? 'border-[#D71C24] ring-1 ring-[#D71C24] bg-red-50/30 text-[#D71C24]'
                                : 'border-[#E4E2DD] bg-white text-[#3A332B] hover:border-[#16130F]'
                            }`}
                          >
                            {lay === 'Arc' ? (
                              <BuilderArcTextPreviewSvg />
                            ) : lay === 'Straight' ? (
                              <svg viewBox="0 0 46 32" width="38" height="26" aria-hidden="true">
                                <text
                                  x="23"
                                  y="20"
                                  textAnchor="middle"
                                  fontSize="8"
                                  fontWeight="800"
                                  fill="currentColor"
                                  fontFamily='"Archivo Black", Arial, sans-serif'
                                >
                                  ALLEN
                                </text>
                              </svg>
                            ) : (
                              <svg viewBox="0 0 46 32" width="38" height="26" aria-hidden="true">
                                <path id="wave-prev-path" d="M4,18 Q13.5,11 23,18 T42,18" fill="none" />
                                <text
                                  fontSize="8"
                                  fontWeight="800"
                                  fill="currentColor"
                                  fontFamily='"Archivo Black", Arial, sans-serif'
                                >
                                  <textPath href="#wave-prev-path" startOffset="50%" textAnchor="middle">
                                    ALLEN
                                  </textPath>
                                </text>
                              </svg>
                            )}
                            <span className="text-[10px] font-semibold">{lay}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Player Name toggle */}
                  <div className="pt-2 border-t border-[#EAE7E1] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]">
                        Player Name (Back)
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={Boolean(design.showPlayerName)}
                        aria-label="Toggle back player name"
                        onClick={() =>
                          setDesign((d) => ({ ...d, showPlayerName: !d.showPlayerName }))
                        }
                        className={`w-10 h-5 rounded-full transition-colors p-0.5 cursor-pointer ${
                          design.showPlayerName ? 'bg-[#D71C24]' : 'bg-[#D4D1CA]'
                        }`}
                      >
                        <span
                          className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                            design.showPlayerName ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                    {design.showPlayerName && (
                      <input
                        type="text"
                        maxLength={14}
                        value={previewPlayerName}
                        onChange={(e) => setPreviewPlayerName(e.target.value)}
                        aria-label="Preview player last name"
                        placeholder="JOHNSON"
                        className="w-full px-3 py-1.5 border border-[#E4E2DD] rounded-[4px] text-xs font-semibold uppercase"
                      />
                    )}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="builder-preview-num"
                      className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]"
                    >
                      Preview Jersey Number
                    </label>
                    <input
                      id="builder-preview-num"
                      type="text"
                      maxLength={3}
                      value={previewNumber}
                      onChange={(e) => setPreviewNumber(e.target.value)}
                      className="w-full px-3 py-2 border border-[#E4E2DD] rounded-[4px] font-mono text-base font-bold"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C] w-16">
                        Fill
                      </span>
                      <div className="flex items-center gap-2 flex-1">
                        {mainQuickColors.map((hex, idx) => (
                          <button
                            key={`nfill-${idx}-${hex}`}
                            type="button"
                            onClick={() => setDesign((d) => ({ ...d, numberFillColor: hex }))}
                            aria-label={`Number fill ${findColorName(hex)}`}
                            className={`w-6 h-6 rounded-full border cursor-pointer ${
                              (design.numberFillColor || design.secondaryColor) === hex
                                ? 'ring-2 ring-offset-1 ring-[#16130F]'
                                : 'border-black/20'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C] w-16">
                        Outline
                      </span>
                      <div className="flex items-center gap-2 flex-1">
                        <button
                          type="button"
                          onClick={() => setDesign((d) => ({ ...d, numberOutlineColor: '' }))}
                          aria-label="No number outline"
                          className={`w-6 h-6 rounded-full border border-dashed border-zinc-400 flex items-center justify-center text-xs cursor-pointer ${
                            design.numberOutlineColor === ''
                              ? 'ring-2 ring-offset-1 ring-[#16130F]'
                              : ''
                          }`}
                        >
                          ×
                        </button>
                        {outlineColors.map((hex) => (
                          <button
                            key={`nout-${hex}`}
                            type="button"
                            onClick={() => setDesign((d) => ({ ...d, numberOutlineColor: hex }))}
                            aria-label={`Number outline ${findColorName(hex)}`}
                            className={`w-6 h-6 rounded-full border cursor-pointer ${
                              design.numberOutlineColor === hex
                                ? 'ring-2 ring-offset-1 ring-[#16130F]'
                                : 'border-black/20'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]">
                      Number Font
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {BUILDER_FONTS.slice(0, 9).map((f) => {
                        const active = (design.numberFontStyle || design.fontStyle) === f.id;
                        return (
                          <button
                            key={`nf-${f.id}`}
                            type="button"
                            onClick={() => setDesign((d) => ({ ...d, numberFontStyle: f.id }))}
                            className={`py-2 px-1.5 rounded-[4px] border text-center cursor-pointer ${
                              active
                                ? 'border-[#D71C24] ring-1 ring-[#D71C24] bg-red-50/20'
                                : 'border-[#E4E2DD] hover:border-[#16130F]'
                            }`}
                          >
                            <div
                              className="text-sm text-[#16130F]"
                              style={{ fontFamily: f.fontFamily, fontWeight: f.fontWeight }}
                            >
                              23
                            </div>
                            <div className="text-[9px] font-bold uppercase text-[#78716C] truncate">
                              {f.label}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: LOGO */}
          {step === 3 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 p-1 bg-[#F4F3EF] rounded-full border border-[#E4E2DD]">
                <button
                  type="button"
                  onClick={() => setLogoTab('logos')}
                  className={`py-2 px-3 rounded-full flex flex-col items-center gap-0.5 text-[11px] font-semibold cursor-pointer transition-all ${
                    logoTab === 'logos' ? 'bg-white text-[#16130F] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  <BuilderStepASvg />
                  <span>Team Logos</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLogoTab('ghost')}
                  className={`py-2 px-3 rounded-full flex flex-col items-center gap-0.5 text-[11px] font-semibold cursor-pointer transition-all ${
                    logoTab === 'ghost' ? 'bg-white text-[#16130F] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  <BuilderStepHexSvg />
                  <span>Ghosted Mascots</span>
                </button>
              </div>

              {logoTab === 'logos' ? (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] text-[#78716C]">
                      <strong className="uppercase tracking-[0.06em] text-[#57534E]">
                        Pick a logo
                      </strong>{' '}
                      · place on chest, hip, or collar
                    </p>
                    {(design.logoId || design.logoDataUrl) && (
                      <button
                        type="button"
                        onClick={() =>
                          setDesign((d) => ({ ...d, logoId: undefined, logoDataUrl: undefined }))
                        }
                        className="text-[11px] font-semibold text-[#D71C24] hover:underline cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {visibleLogos.map((logo) => {
                      const active = design.logoId === logo.id && !design.logoDataUrl;
                      return (
                        <button
                          key={logo.id}
                          type="button"
                          title={logo.name}
                          onClick={() =>
                            setDesign((d) => ({
                              ...d,
                              logoId: active ? undefined : logo.id,
                              logoDataUrl: undefined,
                            }))
                          }
                          className={`p-3 rounded-[4px] border flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
                            active
                              ? 'border-[#D71C24] ring-1 ring-[#D71C24] bg-red-50/20'
                              : 'border-[#E4E2DD] hover:border-[#16130F]'
                          }`}
                        >
                          <MascotEmblemSvg logo={logo} size={46} />
                          <span className="text-[10px] font-medium text-[#57534E] truncate w-full text-center">
                            {logo.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {(design.logoId || design.logoDataUrl) && (
                    <div className="pt-2 border-t border-[#EAE7E1] space-y-2">
                      <span className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#78716C]">
                        Logo Placement
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          ['Left Chest', 'Center Chest', 'Shorts Hip', 'Back Collar'] as const
                        ).map((spot) => (
                          <button
                            key={spot}
                            type="button"
                            onClick={() => setDesign((d) => ({ ...d, logoPlacement: spot }))}
                            className={`py-1.5 px-2 text-xs font-semibold rounded-[2px] border cursor-pointer ${
                              (design.logoPlacement || 'Left Chest') === spot
                                ? 'bg-[#16130F] text-white border-[#16130F]'
                                : 'border-[#E4E2DD] text-[#57534E] hover:border-[#16130F]'
                            }`}
                          >
                            {spot}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="divide-y divide-[#EAE7E1] border-t border-[#EAE7E1]">
                    {MASCOT_LOGOS.length > 12 && (
                      <button
                        type="button"
                        onClick={() => setShowMoreLogos((p) => !p)}
                        className="w-full py-2.5 text-left text-xs font-medium text-[#D71C24] cursor-pointer"
                      >
                        {showMoreLogos ? '− Fewer logos' : '+ Show mascot library'}
                      </button>
                    )}
                    <div className="pt-2.5">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#16130F] cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>+ Upload your own logo</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] text-[#78716C]">
                      Subtle sublimated watermark behind chest number
                    </p>
                    {design.ghostMascotId && (
                      <button
                        type="button"
                        onClick={() => setDesign((d) => ({ ...d, ghostMascotId: undefined }))}
                        className="text-[11px] font-semibold text-[#D71C24] cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {MASCOT_LOGOS.map((logo) => {
                      const active = design.ghostMascotId === logo.id;
                      return (
                        <button
                          key={`ghost-${logo.id}`}
                          type="button"
                          onClick={() =>
                            setDesign((d) => ({
                              ...d,
                              ghostMascotId: active ? undefined : logo.id,
                            }))
                          }
                          className={`p-3 rounded-[4px] border flex flex-col items-center gap-1 cursor-pointer ${
                            active
                              ? 'border-[#D71C24] ring-1 ring-[#D71C24] bg-red-50/20'
                              : 'border-[#E4E2DD] hover:border-[#16130F]'
                          }`}
                        >
                          <div className="bg-[#57534E] rounded p-1.5">
                            <MascotEmblemSvg logo={logo} size={36} ghosted />
                          </div>
                          <span className="text-[10px] font-medium text-[#57534E] truncate w-full text-center">
                            {logo.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: SAVE & ORDER */}
          {step === 4 && (
            <div className="space-y-5">
              {/* Toggle between Save Design (reference) and Full Roster Order (e-commerce backend) */}
              <div className="grid grid-cols-2 p-1 bg-[#F4F3EF] rounded-[4px] border border-[#E4E2DD]">
                <button
                  type="button"
                  onClick={() => setSaveMode('save')}
                  className={`py-2 px-2 text-xs font-semibold rounded-[2px] cursor-pointer transition-colors ${
                    saveMode === 'save' ? 'bg-white text-[#16130F] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  Save &amp; Send Design
                </button>
                <button
                  type="button"
                  onClick={() => setSaveMode('roster')}
                  className={`py-2 px-2 text-xs font-semibold rounded-[2px] cursor-pointer transition-colors ${
                    saveMode === 'roster' ? 'bg-white text-[#16130F] shadow-xs' : 'text-[#57534E]'
                  }`}
                >
                  Build Roster &amp; Order
                </button>
              </div>

              {saveMode === 'save' ? (
                <form onSubmit={handleSaveDesignSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <h2 className="font-display text-xl sm:text-2xl text-[#16130F] leading-[1.08]">
                      WHERE SHOULD WE SEND YOUR DESIGN?
                    </h2>
                    <p className="text-xs text-[#57534E]">
                      We’ll email you a link to your design. Come back anytime to share it, edit
                      it, or get a quote.
                    </p>
                  </div>

                  {/* Summary pill chip matching reference */}
                  <div className="px-3.5 py-2.5 bg-[#F4F3EF] border border-[#E4E2DD] rounded-[4px] flex items-center justify-between gap-2 text-xs">
                    <div className="truncate">
                      <strong className="font-bold text-[#16130F]">
                        {(design.teamText || 'ALLEN').toUpperCase()}
                      </strong>{' '}
                      <span className="text-[#57534E]">· {selectedSport} uniform</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className="w-3.5 h-3.5 rounded-[2px] border border-black/15"
                        style={{ backgroundColor: design.primaryColor }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-[2px] border border-black/15"
                        style={{ backgroundColor: design.secondaryColor }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-[2px] border border-black/15"
                        style={{ backgroundColor: design.accentColor }}
                      />
                    </div>
                  </div>

                  {savedQuoteNumber ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-[4px] space-y-3">
                      <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                        <Check className="w-4 h-4 text-emerald-700" />
                        <span>Design Saved · Ref {savedQuoteNumber}</span>
                      </div>
                      <p className="text-xs text-emerald-800 leading-relaxed">
                        Your {selectedSport} uniform design ({design.designTemplateName}) has been
                        saved to our system and assigned to a dedicated rep.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSaveMode('roster')}
                        className="w-full py-2.5 px-4 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs font-semibold rounded-[2px] cursor-pointer"
                      >
                        Ready to Order? Enter Team Roster →
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="save-first"
                            className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#78716C] mb-1"
                          >
                            First Name
                          </label>
                          <input
                            id="save-first"
                            type="text"
                            required
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            placeholder="First"
                            className="w-full px-3 py-2 border border-[#E4E2DD] rounded-[4px] text-xs"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="save-last"
                            className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#78716C] mb-1"
                          >
                            Last Name
                          </label>
                          <input
                            id="save-last"
                            type="text"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            placeholder="Last"
                            className="w-full px-3 py-2 border border-[#E4E2DD] rounded-[4px] text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="save-email"
                          className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#78716C] mb-1"
                        >
                          Email
                        </label>
                        <input
                          id="save-email"
                          type="email"
                          required
                          value={saveEmail}
                          onChange={(e) => setSaveEmail(e.target.value)}
                          placeholder="you@team.org"
                          className="w-full px-3 py-2 border border-[#E4E2DD] rounded-[4px] text-xs"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="save-phone"
                          className="block text-[10px] font-bold uppercase tracking-[0.08em] text-[#78716C] mb-1"
                        >
                          Phone
                        </label>
                        <input
                          id="save-phone"
                          type="tel"
                          value={savePhone}
                          onChange={(e) => setSavePhone(e.target.value)}
                          placeholder="(555) 555-5555"
                          className="w-full px-3 py-2 border border-[#E4E2DD] rounded-[4px] text-xs"
                        />
                      </div>

                      <label className="flex items-start gap-2.5 text-[11px] text-[#57534E] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={smsOptIn}
                          onChange={(e) => setSmsOptIn(e.target.checked)}
                          className="mt-0.5 accent-[#D71C24]"
                        />
                        <span>
                          Text me updates about my design and quote from Allen Sportswear. Msg
                          &amp; data rates may apply. Reply STOP to opt out.
                        </span>
                      </label>

                      {saveError && (
                        <p className="text-xs text-[#D71C24] font-medium">{saveError}</p>
                      )}

                      <button
                        type="submit"
                        disabled={savingDesign}
                        className="w-full py-3 px-4 bg-[#D71C24] hover:bg-[#B8151C] disabled:opacity-50 text-white text-xs font-semibold rounded-[4px] transition-colors cursor-pointer"
                      >
                        {savingDesign ? 'Saving design...' : 'Save my design →'}
                      </button>

                      <p className="text-[10px] text-center text-[#78716C]">
                        Your design is yours. No payment, no commitment. Get a quote whenever
                        you’re ready.
                      </p>
                    </>
                  )}
                </form>
              ) : (
                /* Roster & E-Commerce Checkout Mode */
                activeSku && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] text-[#78716C]">
                          {activeSku.sku}
                        </span>
                        <h3 className="text-sm font-bold text-[#16130F]">{activeSku.name}</h3>
                      </div>
                      <span className="font-mono tabular-nums text-sm font-bold text-[#16130F]">
                        {formatCurrency(pricing.discountedUnitPrice)}/ea
                      </span>
                    </div>

                    {/* Manufacturing options */}
                    <div className="grid grid-cols-2 gap-2">
                      {activeSku.manufacturingOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setManufacturingType(opt)}
                          className={`py-1.5 px-2 text-[11px] font-semibold rounded-[2px] border cursor-pointer ${
                            manufacturingType === opt
                              ? 'bg-[#16130F] text-white border-[#16130F]'
                              : 'border-[#E4E2DD] text-[#57534E]'
                          }`}
                        >
                          {opt} {opt === 'Tackle Twill' ? '(+$12)' : ''}
                        </button>
                      ))}
                    </div>

                    {/* Live Blank Stock Matrix */}
                    <div className="p-3 bg-[#F7F6F4] border border-[#E4E2DD] rounded-[4px] space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.06em] text-[#57534E]">
                        <span>Live Blank Stock</span>
                        <span className="font-mono">{getTotalSkuStock(activeSku.stock)} ready</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 text-center">
                        {UNIFORM_SIZES.map((sz) => {
                          const avail = activeSku.stock[sz];
                          const req = validation.requestedBySize[sz];
                          const over = req > avail;
                          return (
                            <div
                              key={sz}
                              className={`py-1 px-1 rounded-[2px] border text-[10px] ${
                                over
                                  ? 'bg-red-50 border-red-300 text-red-900'
                                  : 'bg-white border-[#E4E2DD] text-[#16130F]'
                              }`}
                            >
                              <div className="font-bold">{sz}</div>
                              <div className="font-mono tabular-nums text-[#78716C]">{avail}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Sample toggle & 15+ discount */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleToggleSampleMode(!isSampleOrder)}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-[2px] border cursor-pointer ${
                          isSampleOrder
                            ? 'bg-amber-50 border-amber-300 text-amber-900'
                            : 'border-[#E4E2DD] text-[#57534E]'
                        }`}
                      >
                        {isSampleOrder ? 'Sample Mode (1–2 pcs)' : 'Single Sample'}
                      </button>
                      {!isSampleOrder && (
                        <button
                          type="button"
                          onClick={() => setRoster(buildStarterRoster(15))}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-[2px] border border-[#E4E2DD] text-[#57534E] hover:border-[#16130F] cursor-pointer"
                        >
                          <Users className="w-3 h-3" aria-hidden="true" />
                          <span>15-Player (-8%)</span>
                        </button>
                      )}
                    </div>

                    {/* Compact Editable Roster List */}
                    <div className="max-h-56 overflow-y-auto border border-[#E4E2DD] rounded-[4px] divide-y divide-[#EAE7E1]">
                      {roster.map((player, idx) => (
                        <div
                          key={player.id}
                          onClick={() => setPreviewPlayerIndex(idx)}
                          className="p-2 flex items-center gap-1.5 text-xs bg-white hover:bg-[#F7F6F4]"
                        >
                          <input
                            type="text"
                            aria-label={`Player ${idx + 1} name`}
                            value={player.playerName}
                            onChange={(e) =>
                              updatePlayerRow(player.id, 'playerName', e.target.value)
                            }
                            placeholder="Name"
                            className="flex-1 min-w-0 px-2 py-1 border border-[#E4E2DD] rounded-[2px] text-xs"
                          />
                          <input
                            type="text"
                            aria-label={`Player ${idx + 1} jersey number`}
                            maxLength={3}
                            value={player.jerseyNumber}
                            onChange={(e) =>
                              updatePlayerRow(player.id, 'jerseyNumber', e.target.value)
                            }
                            className="w-11 px-1.5 py-1 border border-[#E4E2DD] rounded-[2px] font-mono text-center text-xs"
                          />
                          <select
                            aria-label={`Player ${idx + 1} size`}
                            value={player.size}
                            onChange={(e) =>
                              updatePlayerRow(player.id, 'size', e.target.value as UniformSize)
                            }
                            className="w-16 px-1 py-1 border border-[#E4E2DD] rounded-[2px] font-mono text-xs bg-white"
                          >
                            {UNIFORM_SIZES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <select
                            aria-label={`Player ${idx + 1} cut`}
                            value={player.cut}
                            onChange={(e) =>
                              updatePlayerRow(player.id, 'cut', e.target.value as PlayerCut)
                            }
                            className="w-20 px-1 py-1 border border-[#E4E2DD] rounded-[2px] text-[11px] bg-white"
                          >
                            {PLAYER_CUTS.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => removePlayerRow(player.id)}
                            disabled={roster.length <= 1}
                            aria-label={`Remove player row ${idx + 1}`}
                            className="p-1 text-zinc-400 hover:text-[#D71C24] disabled:opacity-30 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <button
                        type="button"
                        onClick={addPlayerRow}
                        disabled={isSampleOrder && roster.length >= 2}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#F4F3EF] hover:bg-[#EAE7E1] text-[#16130F] font-semibold rounded-[2px] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Player ({roster.length})</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenQuote(activeSku.sport)}
                        className="text-[11px] font-semibold text-[#D71C24] hover:underline cursor-pointer"
                      >
                        Request Custom Quote
                      </button>
                    </div>

                    {!validation.valid && (
                      <div
                        role="alert"
                        className="p-2.5 bg-red-50 border border-red-200 rounded-[4px] flex items-start gap-2 text-[11px] text-red-900"
                      >
                        <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <ul className="space-y-0.5">
                          {validation.errors.map((err) => (
                            <li key={err}>{err}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {addedBanner && (
                      <div
                        role="status"
                        className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-[4px] flex items-center gap-2 text-[11px] font-semibold text-emerald-900"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>{addedBanner}</span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleAddToBag}
                      disabled={!validation.valid}
                      className="w-full py-3 px-4 bg-[#D71C24] hover:bg-[#B8151C] disabled:bg-zinc-300 text-white text-xs font-semibold rounded-[4px] cursor-pointer"
                    >
                      Add Team Order to Bag · {formatCurrency(lineTotal)}
                    </button>
                  </div>
                )
              )}
            </div>
          )}
        </aside>
      </div>

      {/* Bottom Sticky Builder Summary Bar (exact match to Allen Sportswear Builder) */}
      <footer className="border-t border-[#E4E2DD] bg-white px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex flex-wrap items-center gap-4 min-w-0">
          <button
            type="button"
            aria-label="Change design"
            onClick={() => {
              setModalSportTab(selectedSport);
              setDesignModalOpen(true);
            }}
            className="flex items-center gap-2.5 hover:bg-[#F7F6F4] px-2 py-1 rounded-[4px] cursor-pointer"
          >
            <div className="w-8 h-8 rounded-[3px] border border-[#E4E2DD] overflow-hidden flex items-center justify-center bg-[#F4F3EF] shrink-0 p-0.5">
              <JerseyPreviewSvg
                sport={selectedSport}
                design={design}
                playerNumber={displayNumber}
                playerName={displayPlayerName}
                side="front"
                part="jersey"
                className="w-full h-full select-none"
              />
            </div>
            <span className="text-xs font-bold text-[#16130F]">
              {design.designTemplateName || 'Burnt Ember'}
            </span>
            <span className="text-xs font-semibold text-[#D71C24]">change</span>
          </button>

          <div className="hidden md:flex items-center gap-4 text-[11px] text-[#57534E]">
            <div className="flex items-center gap-1.5">
              <span className="uppercase tracking-[0.06em] text-[#78716C]">Main</span>
              <span
                className="w-3 h-3 rounded-full border border-black/15"
                style={{ backgroundColor: design.primaryColor }}
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="uppercase tracking-[0.06em] text-[#78716C]">Accent 1</span>
              <span
                className="w-3 h-3 rounded-full border border-black/15"
                style={{ backgroundColor: design.secondaryColor }}
              />
              <span className="text-[#16130F] font-medium">
                {findColorName(design.secondaryColor)}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="uppercase tracking-[0.06em] text-[#78716C]">Accent 2</span>
              <span
                className="w-3 h-3 rounded-full border border-black/15"
                style={{ backgroundColor: design.accentColor }}
              />
              <span className="text-[#16130F] font-medium">
                {findColorName(design.accentColor)}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="uppercase tracking-[0.06em] text-[#78716C]">Name</span>
              <strong className="text-[#16130F] font-semibold">
                {(design.teamText || 'ALLEN').toUpperCase()}
              </strong>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 ml-auto">
          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as BuilderStep)}
              className="px-3.5 py-2 text-xs font-semibold text-[#57534E] hover:text-[#16130F] cursor-pointer"
            >
              ← Back
            </button>
          )}
          {step < 3 && (
            <button
              type="button"
              onClick={() => {
                setSaveMode('save');
                setStep(4);
              }}
              className="px-3.5 py-2 text-xs font-semibold text-[#16130F] hover:text-[#D71C24] cursor-pointer"
            >
              Save my design
            </button>
          )}
          {step === 1 && (
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-2.5 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
            >
              Next: Name &amp; Number
            </button>
          )}
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(3)}
              className="px-5 py-2.5 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
            >
              Next: Logo
            </button>
          )}
          {step === 3 && (
            <button
              type="button"
              onClick={() => setStep(4)}
              className="px-5 py-2.5 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
            >
              Next: Save
            </button>
          )}
          {step === 4 && saveMode === 'save' && (
            <button
              type="button"
              onClick={() => setSaveMode('roster')}
              className="px-4 py-2 bg-[#16130F] hover:bg-[#D71C24] text-white text-xs font-semibold rounded-[4px] transition-colors cursor-pointer whitespace-nowrap"
            >
              Order Team Roster →
            </button>
          )}
        </div>
      </footer>

      {/* Choose a Design Modal (matches https://www.allensportswear.com/builder/ Choose a design modal) */}
      {designModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="choose-design-title"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-4xl max-h-[88vh] bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E4E2DD] flex items-center justify-between">
              <h2 id="choose-design-title" className="text-base font-bold text-[#16130F]">
                Choose a design
              </h2>
              <button
                type="button"
                onClick={() => setDesignModalOpen(false)}
                aria-label="Close choose a design modal"
                className="p-1.5 text-[#57534E] hover:text-[#16130F] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-3 border-b border-[#EAE7E1] flex flex-wrap gap-2">
              {SPORTS.map((sp) => (
                <button
                  key={`m-${sp}`}
                  type="button"
                  onClick={() => setModalSportTab(sp)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    modalSportTab === sp
                      ? 'bg-[#D71C24] text-white'
                      : 'border border-[#E4E2DD] text-[#57534E] hover:border-[#16130F]'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
              {modalTemplates.map((tpl) => {
                const isSelected = design.designTemplateId === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleApplyTemplate(tpl)}
                    className={`group text-left rounded-[6px] border p-2.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#D71C24] ring-1 ring-[#D71C24]'
                        : 'border-[#E4E2DD] hover:border-[#16130F]'
                    }`}
                  >
                    <div className="aspect-square bg-[#F7F6F4] rounded-[4px] p-2 flex items-center justify-center mb-2">
                      <JerseyPreviewSvg
                        sport={tpl.sport}
                        design={{
                          designTemplateId: tpl.id,
                          primaryColor: tpl.mainColor,
                          secondaryColor: tpl.accent1Color,
                          accentColor: tpl.accent2Color,
                          pattern: 'Side Velocity',
                          fontStyle: 'BLOCK',
                          teamText: 'ALLEN',
                          textFillColor: tpl.accent1Color,
                          textOutlineColor: tpl.accent2Color,
                          numberFillColor: tpl.accent1Color,
                          numberOutlineColor: tpl.accent2Color,
                          includeShorts: false,
                        }}
                        playerNumber={tpl.sampleNumber}
                        playerName="ALLEN"
                        side="front"
                        part="jersey"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="text-xs font-semibold text-[#16130F] truncate">
                      {tpl.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
