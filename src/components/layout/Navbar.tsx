import { useState } from "react"
import { Link, NavLink, useLocation } from "react-router"
import {
  Coffee,
  Moon,
  Sun,
  ArrowLeft,
  Menu,
  X,
  BarChart3,
  Database,
  GraduationCap,
} from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface NavbarProps {
  isDark: boolean
  toggleTheme: () => void
}

const SECTION_LINKS = [
  { hash: "#problem", label: "التحدي والحل" },
  { hash: "#how-it-works", label: "كيف يعمل" },
  { hash: "#features", label: "البيانات المطلوبة" },
  { hash: "#transparency", label: "الشفافية" },
]

const PAGE_LINKS = [
  { path: "/models", label: "مقارنة النماذج", icon: BarChart3 },
  { path: "/dataset", label: "بيانات CQI", icon: Database },
  { path: "/about", label: "عن المشروع", icon: GraduationCap },
]

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const isLanding = location.pathname === "/"

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="page-shell flex h-16 items-center justify-between gap-3">
        {/* Brand Logo (Start in RTL) */}
        <Link
          to="/"
          viewTransition
          className="flex items-center gap-2.5 text-start transition-opacity hover:opacity-90"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card p-1 shadow-xs">
            <img
              src="/logo.png"
              alt="شعار منصة بُنورا"
              className="size-full object-contain"
              width={40}
              height={40}
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-lg font-extrabold tracking-tight text-foreground">
                بُنورا
              </span>
              <span className="rounded-md bg-secondary px-1.5 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                BUNORA
              </span>
            </div>
            <p className="hidden text-[11px] text-muted-foreground sm:block">
              منصة ذكاء القهوة وجودة الكوب
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-1 lg:flex"
        >
          {SECTION_LINKS.map((item) =>
            isLanding ? (
              <a
                key={item.hash}
                href={item.hash}
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.hash}
                to={`/${item.hash}`}
                viewTransition
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            )
          )}

          <span className="mx-1 h-4 w-px bg-border" aria-hidden="true" />

          {PAGE_LINKS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              viewTransition
              className={({ isActive }) =>
                `rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-secondary text-secondary-foreground font-semibold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions (End in RTL) */}
        <div className="flex items-center gap-2">
          <TooltipProvider delay={150}>
            <Tooltip>
              <TooltipTrigger
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "التبديل إلى الوضع النهاري" : "التبديل إلى الوضع الليلي"}
                className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted"
              >
                {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
              </TooltipTrigger>
              <TooltipContent side="bottom" sideOffset={6}>
                {isDark ? "الوضع النهاري" : "الوضع الليلي"}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Link
            to="/predict"
            viewTransition
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 active:scale-[0.98]"
          >
            <Coffee className="size-3.5" />
            <span>ابدأ تحليل قهوتك</span>
            <ArrowLeft className="size-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileMenuOpen}
            className="flex size-9 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors hover:bg-muted lg:hidden"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-card/95 px-4 py-4 backdrop-blur-md lg:hidden">
          <div className="page-shell space-y-3 px-0">
            <div className="grid grid-cols-2 gap-2">
              {SECTION_LINKS.map((item) =>
                isLanding ? (
                  <a
                    key={item.hash}
                    href={item.hash}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.hash}
                    to={`/${item.hash}`}
                    viewTransition
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </div>

            <div className="flex flex-wrap gap-2 border-t border-border pt-3">
              {PAGE_LINKS.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    viewTransition
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        isActive
                          ? "border-primary bg-primary/10 text-primary font-semibold"
                          : "border-border bg-background text-muted-foreground hover:text-foreground"
                      }`
                    }
                  >
                    <Icon className="size-3.5" />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </div>

            <Link
              to="/predict"
              viewTransition
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90"
            >
              <Coffee className="size-4" />
              <span>ابدأ تحليل قهوتك</span>
              <ArrowLeft className="size-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
