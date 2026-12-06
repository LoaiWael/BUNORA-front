import { useState } from "react"
import {
  Coffee,
  Sparkles,
  Mountain,
  Droplet,
  ShieldCheck,
  ArrowLeft,
  RotateCcw,
  CheckCircle2,
  Sliders,
  HelpCircle,
  Thermometer,
  PackageCheck,
} from "lucide-react"
import {
  COFFEE_PRESETS,
  ORIGIN_COUNTRIES,
  COFFEE_VARIETIES,
} from "@/data/mock-data"
import { simulateQualityPrediction } from "@/lib/predictor-simulator"
import type {
  CoffeeInputMetadata,
  CoffeePreset,
  PredictionResult,
  ProcessingMethod,
} from "@/types/project"
import { FadeIn, ScaleIn } from "@/components/animations"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const COUNTRY_AR_LABELS: Record<string, string> = {
  Ethiopia: "إثيوبيا (Ethiopia)",
  Colombia: "كولومبيا (Colombia)",
  Guatemala: "غواتيمالا (Guatemala)",
  "Costa Rica": "كوستاريكا (Costa Rica)",
  Brazil: "البرازيل (Brazil)",
  Kenya: "كينيا (Kenya)",
  Indonesia: "إندونيسيا (Indonesia)",
  Mexico: "المكسيك (Mexico)",
  Honduras: "هندوراس (Honduras)",
  "El Salvador": "السلفادور (El Salvador)",
  Nicaragua: "نيكاراغوا (Nicaragua)",
  Panama: "بنما (Panama)",
  Peru: "بيرو (Peru)",
  Rwanda: "رواندا (Rwanda)",
  Tanzania: "تنزانيا (Tanzania)",
  Uganda: "أوغندا (Uganda)",
  Vietnam: "فيتنام (Vietnam)",
}

const PRESET_AR_NAMES: Record<string, string> = {
  "ethiopian-yirgacheffe": "إثيوبيا ييرغاتشيف",
  "colombian-huila": "كولومبيا ويلا سوبريمو",
  "costa-rica-tarrazu": "كوستاريكا تارازو عسلية",
  "guatemala-antigua": "غواتيمالا أنتيغوا",
  "brazil-cerrado": "البرازيل سيرادو مينيرو",
  "sumatra-mandheling": "سومطرة ماندهيلينغ",
}

const PROCESSING_AR_LABELS: Record<
  ProcessingMethod,
  { title: string; subtitle: string }
> = {
  "Washed / Wet": { title: "مغسولة", subtitle: "Washed / Wet" },
  "Natural / Dry": { title: "مجففة", subtitle: "Natural / Dry" },
  "Pulped Natural / Honey": { title: "عسلية", subtitle: "Honey" },
  "Semi-Washed": { title: "شبه مغسولة", subtitle: "Semi-Washed" },
}

const TIER_AR_LABELS: Record<PredictionResult["tier"], string> = {
  "Specialty Grade": "درجة مختصة (Specialty Grade)",
  "Premium Grade": "درجة فاخرة (Premium Grade)",
  "Commercial Grade": "درجة تجارية (Commercial Grade)",
}

function getPracticalGuidance(
  input: CoffeeInputMetadata,
  result: PredictionResult
) {
  let brewingMethod = "الترشيح اليدوي (V60 أو Chemex) لإبراز الوضوح والنكهات العطرية"
  let waterTemp = "91° – 94° مئوية"
  let grindNote = "طحن متوسط إلى متوسط ناعم"

  if (input.species === "Robusta" || result.tier === "Commercial Grade") {
    brewingMethod = "الإسبريسو أو الموكا بوت أو القهوة بالحليب لقوام غني ومرارة متوازنة"
    waterTemp = "88° – 91° مئوية"
    grindNote = "طحن ناعم يناسب الضغط والاستخلاص السريع"
  } else if (input.processingMethod === "Natural / Dry") {
    brewingMethod = "التقطير اليدوي أو الكيميكس أو الأيروبرس لإبراز الحلاوة الفاكهية"
    waterTemp = "90° – 92° مئوية"
    grindNote = "طحن متوسط يوازن بين القوام والحلاوة"
  } else if (input.processingMethod === "Semi-Washed") {
    brewingMethod = "الفرينش برس أو الإسبريسو لإبراز القوام الكثيف والنكهة الترابية الدافئة"
    waterTemp = "89° – 92° مئوية"
    grindNote = "طحن متوسط خشن للفرينش برس أو ناعم للإسبريسو"
  }

  const storageTip =
    input.moisture > 12.0
      ? "بسبب ارتفاع الرطوبة النسبية، يُنصح بحفظ الحبوب في وعاء محكم الإغلاق مزود بصمام تفريغ في مكان جاف ومظلم واستهلاكها خلال 3 أسابيع بعد التحميص."
      : "احفظ الحبوب كاملة في عبوة معتمة محكمة الإغلاق بعيداً عن الحرارة والضوء والرطوبة، واطحن الكمية المطلوبة مباشرة قبل التحضير."

  return { brewingMethod, waterTemp, grindNote, storageTip }
}

function InfoTooltip({ text, label }: { text: string; label: string }) {
  return (
    <TooltipProvider delay={150}>
      <Tooltip>
        <TooltipTrigger
          type="button"
          aria-label={label}
          className="inline-flex size-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <HelpCircle className="size-3.5" />
        </TooltipTrigger>
        <TooltipContent side="top" sideOffset={6} className="max-w-xs leading-relaxed">
          {text}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

export function PredictionStudio() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>("ethiopian-yirgacheffe")
  const [isSimulating, setIsSimulating] = useState<boolean>(false)

  const [formData, setFormData] = useState<CoffeeInputMetadata>(
    COFFEE_PRESETS[0].metadata
  )

  const result = simulateQualityPrediction(formData)
  const guidance = getPracticalGuidance(formData, result)

  const handleApplyPreset = (preset: CoffeePreset) => {
    setSelectedPresetId(preset.id)
    setFormData(preset.metadata)
  }

  const handlePredict = () => {
    setIsSimulating(true)
    setTimeout(() => {
      setIsSimulating(false)
    }, 280)
  }

  const handleReset = () => {
    handleApplyPreset(COFFEE_PRESETS[0])
  }

  return (
    <div className="space-y-8 py-8">
      {/* Page Intro & Presets */}
      <FadeIn direction="up" delay={0.05} duration={0.4}>
        <div className="flex flex-col gap-4 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-secondary/35 p-6 shadow-xs md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/80 px-3 py-1 text-xs font-semibold text-secondary-foreground">
                <Sparkles className="size-3.5 text-primary" />
                <span>استوديو تحليل جودة القهوة</span>
              </div>
              <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                تقدير جودة الكوب انطلاقاً من خصائص البن
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                أدخل بيانات القهوة المتاحة قبل التحضير للحصول على تقدير إرشادي لنتيجة الكوب (<code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-foreground" dir="ltr">Total.Cup.Points</code>) مع توصيات عملية للتحضير والحفظ.
              </p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground shadow-xs transition-colors hover:bg-muted"
            >
              <RotateCcw className="size-3.5" />
              <span>إعادة ضبط القيم</span>
            </button>
          </div>

          {/* Preset Selector Bar */}
          <div className="mt-1 space-y-2.5 border-t border-border/70 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-foreground">
                جرّب عينة قهوة جاهزة:
              </span>
              <span className="text-xs text-muted-foreground">
                6 عينات مرجعية من بيانات CQI
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {COFFEE_PRESETS.map((preset) => {
                const isSelected = selectedPresetId === preset.id
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleApplyPreset(preset)}
                    className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all ${
                      isSelected
                        ? "border-primary bg-primary/12 text-primary ring-1 ring-primary/40 font-bold shadow-xs"
                        : "border-border bg-background text-foreground hover:bg-muted"
                    }`}
                  >
                    <Coffee className="size-3.5 text-primary" />
                    <span>{PRESET_AR_NAMES[preset.id] ?? preset.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Target Leakage Prevention Banner */}
      <FadeIn direction="up" delay={0.1} duration={0.4}>
        <div className="flex items-start gap-3 rounded-2xl border border-border bg-secondary/40 p-4 text-xs sm:text-sm">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-xs">
            <ShieldCheck className="size-4" />
          </div>
          <div className="space-y-1">
            <span className="font-heading font-bold text-foreground">
              تحليل خالٍ من تسرب بيانات التذوق (Target Leakage Prevention)
            </span>
            <p className="leading-relaxed text-muted-foreground">
              يعتمد النموذج فقط على الخصائص الموضوعية التي تسبق التذوق (النوع، المنشأ، السلالة، المعالجة، الارتفاع، الرطوبة، والعيوب)، ويستبعد تماماً درجات التقييم الحسي اللاحقة مثل الرائحة والطعم والحموضة لضمان تقدير واقعي.
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Main Grid: Form & Result Showcase */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Input Parameters Form (7 Cols) */}
        <FadeIn direction="up" delay={0.15} duration={0.45} className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6">
            <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <Sliders className="size-4 text-primary" />
                <h2 className="font-heading text-base font-bold text-foreground">
                  بيانات القهوة قبل التذوق
                </h2>
              </div>
              <span className="text-xs text-muted-foreground">
                خصائص الإدخال للنموذج
              </span>
            </div>

            <div className="space-y-6">
              {/* Species Selection */}
              <div>
                <div className="mb-2 flex items-center gap-1.5">
                  <label className="text-xs font-bold text-foreground">
                    النوع النباتي (<code className="font-mono text-muted-foreground" dir="ltr">Species</code>)
                  </label>
                  <InfoTooltip
                    label="شرح النوع النباتي"
                    text="Arabica: سلالة مرتفعة النمو بنكهات عطرية وحموضة لطيفة. Robusta: أكثر مرارة وكثافة وتحتوي على كافيين أعلى."
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {(["Arabica", "Robusta"] as const).map((sp) => {
                    const isSelected = formData.species === sp
                    return (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => setFormData({ ...formData, species: sp })}
                        className={`flex flex-col items-center justify-center gap-1 rounded-xl border px-3 py-3 text-xs font-medium transition-all sm:flex-row sm:gap-2 ${
                          isSelected
                            ? "border-primary bg-primary text-primary-foreground font-bold shadow-sm"
                            : "border-border bg-background text-foreground hover:bg-muted"
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <Coffee className="size-3.5" />
                          <span>{sp === "Arabica" ? "أرابيكا (Arabica)" : "روبوستا (Robusta)"}</span>
                        </div>
                        {sp === "Arabica" && (
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                              isSelected
                                ? "bg-primary-foreground/20 text-primary-foreground"
                                : "bg-secondary text-secondary-foreground"
                            }`}
                          >
                            97.9% من البيانات
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Country of Origin & Variety Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="country-select"
                    className="mb-1.5 block text-xs font-bold text-foreground"
                  >
                    بلد المنشأ (<code className="font-mono text-muted-foreground" dir="ltr">Country.of.Origin</code>)
                  </label>
                  <select
                    id="country-select"
                    value={formData.countryOfOrigin}
                    onChange={(e) =>
                      setFormData({ ...formData, countryOfOrigin: e.target.value })
                    }
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-xs font-medium text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                  >
                    {ORIGIN_COUNTRIES.map((country) => (
                      <option key={country} value={country}>
                        {COUNTRY_AR_LABELS[country] ?? country}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <label
                      htmlFor="variety-select"
                      className="text-xs font-bold text-foreground"
                    >
                      السلالة النباتية (<code className="font-mono text-muted-foreground" dir="ltr">Variety</code>)
                    </label>
                    <InfoTooltip
                      label="شرح السلالة النباتية"
                      text="الصنف الوراثي لشجرة البن مثل Typica أو Bourbon أو Geisha، ويؤثر في الطابع العطري وجودة الكوب."
                    />
                  </div>
                  <select
                    id="variety-select"
                    value={formData.variety}
                    onChange={(e) =>
                      setFormData({ ...formData, variety: e.target.value })
                    }
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-xs font-medium text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                  >
                    {COFFEE_VARIETIES.map((variety) => (
                      <option key={variety} value={variety}>
                        {variety}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Processing Method */}
              <div>
                <div className="mb-2 flex items-center gap-1.5">
                  <label className="text-xs font-bold text-foreground">
                    طريقة المعالجة (<code className="font-mono text-muted-foreground" dir="ltr">Processing.Method</code>)
                  </label>
                  <InfoTooltip
                    label="شرح طرق المعالجة"
                    text="المغسولة (Washed) تعطي صفاءً وحموضة واضحة، المجففة (Natural) تبرز الحلاوة الفاكهية، والعسلية (Honey) تجمع توازناً بينهما."
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(
                    [
                      "Washed / Wet",
                      "Natural / Dry",
                      "Pulped Natural / Honey",
                      "Semi-Washed",
                    ] as const
                  ).map((method) => {
                    const isSelected = formData.processingMethod === method
                    const labelObj = PROCESSING_AR_LABELS[method]
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, processingMethod: method })
                        }
                        className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2.5 text-center text-xs font-medium transition-all ${
                          isSelected
                            ? "border-primary bg-primary/12 text-primary font-bold ring-1 ring-primary/40 shadow-xs"
                            : "border-border bg-background text-foreground hover:bg-muted"
                        }`}
                      >
                        <span className="truncate">{labelObj.title}</span>
                        <span className="mt-0.5 text-[10px] text-muted-foreground" dir="ltr">
                          {labelObj.subtitle}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Altitude & Moisture Row */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-border/70 bg-muted/25 p-3.5">
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="altitude-range"
                      className="flex items-center gap-1.5 text-xs font-bold text-foreground"
                    >
                      <Mountain className="size-3.5 text-primary" />
                      <span>متوسط الارتفاع عن البحر</span>
                    </label>
                    <span className="font-mono text-xs font-bold text-primary" dir="ltr">
                      {formData.altitude} m
                    </span>
                  </div>
                  <input
                    id="altitude-range"
                    type="range"
                    min="600"
                    max="2400"
                    step="50"
                    value={formData.altitude}
                    onChange={(e) =>
                      setFormData({ ...formData, altitude: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-primary"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
                    <span>منخفض (600م)</span>
                    <span>مرتفع (2400م)</span>
                  </div>
                </div>

                <div className="rounded-xl border border-border/70 bg-muted/25 p-3.5">
                  <div className="mb-2 flex items-center justify-between">
                    <label
                      htmlFor="moisture-range"
                      className="flex items-center gap-1.5 text-xs font-bold text-foreground"
                    >
                      <Droplet className="size-3.5 text-primary" />
                      <span>نسبة الرطوبة</span>
                    </label>
                    <span className="font-mono text-xs font-bold text-primary" dir="ltr">
                      {formData.moisture.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    id="moisture-range"
                    type="range"
                    min="8.0"
                    max="15.0"
                    step="0.1"
                    value={formData.moisture}
                    onChange={(e) =>
                      setFormData({ ...formData, moisture: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-primary"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
                    <span>جاف (8%)</span>
                    <span className="font-semibold text-primary">المثالي 10–12%</span>
                    <span>رطب (15%)</span>
                  </div>
                </div>
              </div>

              {/* Defects Count Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="defects-cat1"
                    className="mb-1.5 block text-xs font-bold text-foreground"
                  >
                    عيوب الفئة الأولى (الأساسية)
                  </label>
                  <input
                    id="defects-cat1"
                    type="number"
                    min="0"
                    max="15"
                    value={formData.category1Defects}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category1Defects: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-xs font-medium text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                  />
                  <span className="mt-1 block text-[11px] text-muted-foreground">
                    الحبوب السوداء الكاملة أو الحامضة أو المتعفنة
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="defects-cat2"
                    className="mb-1.5 block text-xs font-bold text-foreground"
                  >
                    عيوب الفئة الثانية (الثانوية)
                  </label>
                  <input
                    id="defects-cat2"
                    type="number"
                    min="0"
                    max="25"
                    value={formData.category2Defects}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category2Defects: Math.max(0, Number(e.target.value)),
                      })
                    }
                    className="w-full rounded-xl border border-input bg-background px-3 py-2.5 text-xs font-medium text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"
                  />
                  <span className="mt-1 block text-[11px] text-muted-foreground">
                    الحبوب المكسورة أو القشور أو الإصابات الطفيفة
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={handlePredict}
                disabled={isSimulating}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 text-sm font-bold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 active:scale-[0.99] disabled:opacity-60"
              >
                {isSimulating ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    <span>جارٍ احتساب التقدير...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="size-4" />
                    <span>تحديث وتقدير جودة القهوة</span>
                    <ArrowLeft className="size-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Prediction Results, Breakdown & Practical Recommendations (5 Cols) */}
        <ScaleIn delay={0.2} initialScale={0.95} duration={0.45} className="space-y-6 lg:col-span-5">
          <div className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="text-xs font-bold text-muted-foreground">
                نتيجة التقدير التجريبي
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2.5 py-0.5 text-[11px] font-semibold text-secondary-foreground" dir="ltr">
                XGBoost Regressor
              </span>
            </div>

            {/* Quality Score Showcase */}
            <div className="my-6 flex flex-col items-center justify-center text-center">
              <div className="relative flex size-36 items-center justify-center rounded-full border-4 border-primary/25 bg-primary/8 p-4 shadow-inner">
                <div className="flex flex-col items-center">
                  <span className="font-heading text-4xl font-extrabold tracking-tight text-foreground" dir="ltr">
                    {result.score}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    من 100 نقطة
                  </span>
                </div>
              </div>

              {/* Classification Tier Badge */}
              <div className="mt-4 flex flex-col items-center gap-1.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                    result.tier === "Specialty Grade"
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : result.tier === "Premium Grade"
                        ? "bg-secondary text-secondary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  <CheckCircle2 className="size-3.5" />
                  <span>{TIER_AR_LABELS[result.tier]}</span>
                </span>
                <span className="text-xs text-muted-foreground">
                  النطاق المتوقع:{" "}
                  <strong className="text-foreground" dir="ltr">
                    {(result.score - result.confidenceMargin).toFixed(2)} – {(result.score + result.confidenceMargin).toFixed(2)}
                  </strong>{" "}
                  نقطة (هامش ±1.35 MAE)
                </span>
              </div>
            </div>

            {/* SCA Coffee Grading Scale Indicator */}
            <div className="space-y-2 rounded-xl border border-border bg-muted/35 p-3.5 text-xs">
              <div className="flex items-center justify-between font-semibold">
                <span className="text-foreground">معيار التقييم العالمي (SCA)</span>
                <span className="text-primary">المختصة ≥ 80.0</span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[70%] bg-destructive/60" title="تجارية (أقل من 75)" />
                <div className="h-full w-[10%] bg-secondary-foreground/35" title="فاخرة (75–80)" />
                <div className="h-full w-[20%] bg-primary" title="مختصة (80–100)" />
              </div>
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>تجارية (&lt;75)</span>
                <span>فاخرة (75–80)</span>
                <span className="font-semibold text-foreground">مختصة (80–100)</span>
              </div>
            </div>

            {/* Feature Impact Breakdown */}
            <div className="mt-6 space-y-3 border-t border-border pt-4">
              <span className="text-xs font-bold text-foreground">
                تفصيل تأثير العوامل المدخلة
              </span>

              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    أثر بلد المنشأ ({COUNTRY_AR_LABELS[formData.countryOfOrigin] ?? formData.countryOfOrigin})
                  </span>
                  <span className="font-mono font-semibold text-foreground" dir="ltr">
                    +{result.breakdown.originBaseline}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    أثر الارتفاع ({formData.altitude}م)
                  </span>
                  <span className="font-mono font-semibold text-foreground" dir="ltr">
                    {result.breakdown.altitudeImpact >= 0 ? `+${result.breakdown.altitudeImpact}` : result.breakdown.altitudeImpact}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    أثر السلالة ({formData.variety})
                  </span>
                  <span className="font-mono font-semibold text-foreground" dir="ltr">
                    +{result.breakdown.varietyImpact}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">
                    أثر المعالجة ({PROCESSING_AR_LABELS[formData.processingMethod].title})
                  </span>
                  <span className="font-mono font-semibold text-foreground" dir="ltr">
                    +{result.breakdown.processingImpact}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">خصم العيوب الفيزيائية</span>
                  <span className="font-mono font-semibold text-destructive" dir="ltr">
                    -{result.breakdown.defectsDeduction}
                  </span>
                </div>
              </div>
            </div>

            {/* Practical Brewing & Storage Recommendations */}
            <div className="mt-6 space-y-3 border-t border-border pt-4">
              <div className="flex items-center gap-2">
                <Thermometer className="size-4 text-primary" />
                <span className="text-xs font-bold text-foreground">
                  توصيات التحضير والحفظ المقترحة
                </span>
              </div>

              <div className="space-y-2.5 rounded-xl border border-border/80 bg-secondary/35 p-3.5 text-xs leading-relaxed">
                <div>
                  <span className="font-semibold text-foreground">طريقة التحضير المناسبة: </span>
                  <span className="text-muted-foreground">{guidance.brewingMethod}</span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px]">
                  <span>
                    <strong className="text-foreground">حرارة الماء:</strong>{" "}
                    <span className="text-primary font-semibold">{guidance.waterTemp}</span>
                  </span>
                  <span>
                    <strong className="text-foreground">درجة الطحن:</strong>{" "}
                    <span className="text-muted-foreground">{guidance.grindNote}</span>
                  </span>
                </div>
                <div className="flex items-start gap-2 border-t border-border/60 pt-2">
                  <PackageCheck className="mt-0.5 size-3.5 shrink-0 text-primary" />
                  <span className="text-muted-foreground">{guidance.storageTip}</span>
                </div>
              </div>
            </div>

            {/* Transparency Footnote */}
            <div className="mt-5 border-t border-border/70 pt-3 text-[11px] leading-relaxed text-muted-foreground">
              تنبيه: هذا الرقم تقدير تجريبي إحصائي مستند إلى بيانات تدريب تاريخية من معهد جودة القهوة (CQI)، ولا يُعد فحصاً مخبرياً معتمداً.
            </div>
          </div>
        </ScaleIn>
      </div>
    </div>
  )
}
