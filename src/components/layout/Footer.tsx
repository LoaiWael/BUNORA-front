import { Link } from "react-router"
import { GraduationCap, Sparkles } from "lucide-react"

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card/70 py-10 text-sm">
      <div className="page-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-card p-0.5 shadow-xs">
              <img
                src="/logo.png"
                alt="شعار بُنورا"
                className="size-full object-contain"
                width={32}
                height={32}
                loading="lazy"
              />
            </div>
            <span className="font-heading text-base font-bold text-foreground">
              بُنورا • BUNORA
            </span>
            <span className="text-xs text-muted-foreground">
              «لكل حبة بن حكاية»
            </span>
          </div>
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground">
            منصة مساعدة لفهم خصائص حبوب القهوة وتقدير جودة الكوب بالاعتماد على التعلم الآلي وبيانات معهد جودة القهوة (CQI).
          </p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <nav aria-label="روابط التذييل" className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <Link
              to="/"
              viewTransition
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              الرئيسية
            </Link>
            <Link
              to="/predict"
              viewTransition
              className="text-primary transition-colors hover:underline"
            >
              تحليل القهوة
            </Link>
            <Link
              to="/models"
              viewTransition
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              مقارنة النماذج
            </Link>
            <Link
              to="/dataset"
              viewTransition
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              بيانات CQI
            </Link>
            <Link
              to="/about"
              viewTransition
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              عن المشروع
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="size-3.5 text-primary" />
              <span>كلية الحاسبات والمعلومات — جامعة المنصورة</span>
            </span>
            <span className="hidden sm:inline text-border">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-primary" />
              <span>بإشراف د. سارة السيد المتولي</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
