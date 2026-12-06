import {
  Database,
  Globe2,
  Layers,
  ShieldCheck,
  ShieldAlert,
} from "lucide-react"
import { DATASET_STATS, EXCLUDED_SENSORY_FEATURES } from "@/data/mock-data"
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations"

const SENSORY_AR_REASONS: Record<string, { title: string; reason: string }> = {
  Aroma: { title: "الرائحة (Aroma)", reason: "تقييم حسي للرائحة بعد التحضير" },
  Flavor: { title: "النكهة (Flavor)", reason: "الانطباع الأساسي للطعم أثناء التذوق" },
  Aftertaste: { title: "ما بعد التذوق (Aftertaste)", reason: "استمرار النكهة الإيجابية بعد البلع" },
  Acidity: { title: "الحموضة (Acidity)", reason: "إشراقة القهوة وتوازنها في الكوب" },
  Body: { title: "القوام (Body)", reason: "الإحساس بثقل القهوة ولزوجتها" },
  Balance: { title: "التوازن (Balance)", reason: "انسجام النكهة والحموضة والقوام" },
  Uniformity: { title: "التجانس (Uniformity)", reason: "ثبات الطعم عبر عدة أكواب اختبار" },
  "Clean Cup": { title: "نقاء الكوب (Clean Cup)", reason: "خلو الكوب من أي نكهات غير مرغوبة" },
  Sweetness: { title: "الحلاوة (Sweetness)", reason: "امتلاء النكهة بالحلاوة الطبيعية" },
  "Cupper Points": { title: "تقدير الخبير (Cupper Points)", reason: "التقييم الشامل من خبير التذوق" },
}

export function DatasetExplorer() {
  const topOrigins = [
    { country: "إثيوبيا (Ethiopia)", count: 182, avgScore: 84.7, region: "شرق أفريقيا" },
    { country: "كولومبيا (Colombia)", count: 215, avgScore: 83.8, region: "أمريكا الجنوبية" },
    { country: "غواتيمالا (Guatemala)", count: 174, avgScore: 83.1, region: "أمريكا الوسطى" },
    { country: "كوستاريكا (Costa Rica)", count: 98, avgScore: 83.5, region: "أمريكا الوسطى" },
    { country: "البرازيل (Brazil)", count: 142, avgScore: 82.2, region: "أمريكا الجنوبية" },
    { country: "المكسيك (Mexico)", count: 110, avgScore: 81.6, region: "أمريكا الشمالية" },
  ]

  const processingBreakdown = [
    {
      method: "المعالجة المغسولة (Washed / Wet)",
      percentage: 68,
      description: "تُزال الطبقة الهلامية بالغسل والتخمير المائي؛ فتمنح كوباً صافياً وإشراقة واضحة.",
    },
    {
      method: "المعالجة المجففة (Natural / Dry)",
      percentage: 21,
      description: "تُجفف حبات الكرز كاملة تحت الشمس؛ فتعطي حلاوة فاكهية غنية وقواماً ممتلئاً.",
    },
    {
      method: "المعالجة العسلية (Honey)",
      percentage: 7,
      description: "يُزال القشر الخارجي مع إبقاء جزء من الطبقة السكرية أثناء التجفيف لتوازن مميز.",
    },
    {
      method: "شبه المغسولة (Semi-Washed)",
      percentage: 4,
      description: "أسلوب تقليدي شائع في إندونيسيا يمنح قواماً ثقيلاً ونكهات دافئة.",
    },
  ]

  return (
    <div className="space-y-10 py-8">
      {/* Header */}
      <FadeIn direction="up" delay={0.05} duration={0.4}>
        <div className="flex flex-col gap-2 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-secondary/30 p-6 shadow-xs md:p-8">
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-3 py-1 text-xs font-semibold text-secondary-foreground">
            <Database className="size-3.5 text-primary" />
            <span>قاعدة بيانات معهد جودة القهوة (CQI)</span>
          </div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            استكشاف البيانات وتدقيق الخصائص
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            نظرة تحليلية على السجلات التاريخية التي درّبت عليها منصة بُنورا، وتشمل الخصائص الزراعية والجغرافية وطرق المعالجة ونتائج التقييم.
          </p>
        </div>
      </FadeIn>

      {/* Dataset Core Statistics */}
      <StaggerContainer staggerDelay={0.06} className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <StaggerItem className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-xs text-muted-foreground">إجمالي العينات</span>
          <div className="mt-1 font-mono text-2xl font-bold text-foreground">
            {DATASET_STATS.totalRecords}
          </div>
          <span className="text-[11px] text-muted-foreground">تقييم تاريخي مسجل</span>
        </StaggerItem>

        <StaggerItem className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-xs text-muted-foreground">بن Arabica</span>
          <div className="mt-1 font-mono text-2xl font-bold text-foreground">
            {DATASET_STATS.arabicaCount}
          </div>
          <span className="text-[11px] font-semibold text-primary">97.9% من البيانات</span>
        </StaggerItem>

        <StaggerItem className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-xs text-muted-foreground">بن Robusta</span>
          <div className="mt-1 font-mono text-2xl font-bold text-foreground">
            {DATASET_STATS.robustaCount}
          </div>
          <span className="text-[11px] text-muted-foreground">2.1% من البيانات</span>
        </StaggerItem>

        <StaggerItem className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-xs text-muted-foreground">دول المنشأ</span>
          <div className="mt-1 font-mono text-2xl font-bold text-foreground">
            {DATASET_STATS.originCount}
          </div>
          <span className="text-[11px] text-muted-foreground">عبر 4 قارات</span>
        </StaggerItem>

        <StaggerItem className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-xs text-muted-foreground">متوسط التقييم</span>
          <div className="mt-1 font-mono text-2xl font-bold text-foreground">
            {DATASET_STATS.averageCupScore}
          </div>
          <span className="text-[11px] font-medium text-secondary-foreground">ضمن الفئة المختصة</span>
        </StaggerItem>

        <StaggerItem className="rounded-2xl border border-border bg-card p-4 shadow-xs">
          <span className="text-xs text-muted-foreground">نطاق الدرجات</span>
          <div className="mt-1 font-mono text-2xl font-bold text-foreground" dir="ltr">
            {DATASET_STATS.minCupScore}–{DATASET_STATS.maxCupScore}
          </div>
          <span className="text-[11px] text-muted-foreground">مدى النقاط</span>
        </StaggerItem>
      </StaggerContainer>

      {/* Target Leakage Prevention Deep-Dive */}
      <FadeIn direction="up" delay={0.12}>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <div className="mb-6 flex flex-col gap-2 border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <ShieldAlert className="size-5 text-destructive" />
              <h2 className="font-heading text-base font-bold text-foreground">
                الخصائص الحسية المستبعدة لمنع تسرب الهدف
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              لأن درجة <code className="font-mono text-foreground" dir="ltr">Total.Cup.Points</code> هي مجموع درجات التذوق الحسي العشر، فإن إدخالها في التدريب يعطي دقة مضللة. لذلك تستبعد بُنورا هذه الأعمدة العشرة بالكامل لتحاكي التقييم الحقيقي قبل تحضير القهوة.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {EXCLUDED_SENSORY_FEATURES.map((feat) => {
              const info = SENSORY_AR_REASONS[feat.name]
              return (
                <div
                  key={feat.name}
                  className="flex flex-col justify-between rounded-xl border border-border bg-muted/30 p-3.5 text-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-foreground">
                        {info?.title ?? feat.name}
                      </span>
                      <span className="rounded bg-destructive/10 px-1.5 py-0.5 text-[10px] font-bold text-destructive">
                        مستبعد
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
                      {info?.reason ?? feat.reason}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-[10px] text-muted-foreground">
                    <ShieldCheck className="size-3 text-primary" />
                    <span>تقييم لاحق للتذوق</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </FadeIn>

      {/* Two-Column Grid: Origins & Processing Methods */}
      <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <StaggerItem className="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <Globe2 className="size-4 text-primary" />
              <h2 className="font-heading text-base font-bold text-foreground">
                أبرز الدول المنتجة في البيانات
              </h2>
            </div>
            <span className="text-xs text-muted-foreground">
              التمثيل ومتوسط النقاط
            </span>
          </div>

          <div className="space-y-3">
            {topOrigins.map((orig) => (
              <div
                key={orig.country}
                className="flex items-center justify-between rounded-xl border border-border p-3.5 text-xs"
              >
                <div>
                  <div className="font-bold text-foreground">{orig.country}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {orig.region} • {orig.count} عينة
                  </div>
                </div>
                <div className="text-end">
                  <div className="font-mono font-bold text-foreground">
                    {orig.avgScore} نقطة
                  </div>
                  <span className="text-[10px] font-medium text-primary">
                    متوسط تقييم الكوب
                  </span>
                </div>
              </div>
            ))}
          </div>
        </StaggerItem>

        <StaggerItem className="rounded-2xl border border-border bg-card p-6 shadow-xs">
          <div className="mb-4 flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-primary" />
              <h2 className="font-heading text-base font-bold text-foreground">
                توزيع طرق المعالجة بعد الحصاد
              </h2>
            </div>
            <span className="text-xs text-muted-foreground">
              النسبة والخصائص
            </span>
          </div>

          <div className="space-y-3">
            {processingBreakdown.map((pm) => (
              <div
                key={pm.method}
                className="space-y-2 rounded-xl border border-border p-3.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground">{pm.method}</span>
                  <span className="font-mono font-bold text-primary" dir="ltr">
                    {pm.percentage}%
                  </span>
                </div>
                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  {pm.description}
                </p>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${pm.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </StaggerItem>
      </StaggerContainer>
    </div>
  )
}
