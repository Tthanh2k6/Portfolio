import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Information", to: "/information" },
  { label: "Skills", to: "/skills" },
  { label: "Project", to: "/project" },
  { label: "CV", to: "/cv" },
  { label: "Contact", to: "/contact" },
] as const;

export function NavBar({ className = "" }: { className?: string }) {
  const router = useRouterState();
  const currentPath = router.location.pathname;
  const { lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-colors duration-200 ${className}`}
      style={{
        backgroundColor: scrolled ? "rgba(9, 9, 11, 0.94)" : "rgba(9, 9, 11, 0.68)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand mark matching public/favicon.svg */}
        <Link
          to="/"
          className="wb-press flex shrink-0 items-center gap-2.5 text-[#F4F4F5] no-underline"
          aria-label="Trung Thanh Tran — Home"
        >
          <img
            src="/favicon.svg"
            alt=""
            width={28}
            height={28}
            className="block h-7 w-7 rounded-[5px] border border-white/[0.1]"
          />
          <span className="hidden font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#A1A1AA] sm:inline">
            TTT<span className="text-[#E0461D]">/</span>DEV
          </span>
        </Link>

        {/* Navigation links — scrollable horizontally on tiny screens with zero page overflow */}
        <ul className="flex items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none] sm:gap-1.5 [&::-webkit-scrollbar]:hidden">
          {navItems.map((item) => {
            const isActive =
              item.to === "/" ? currentPath === "/" : currentPath.startsWith(item.to);
            return (
              <li key={item.to} className="shrink-0">
                <Link
                  to={item.to}
                  className={`wb-press relative inline-flex items-center rounded-md px-2.5 py-1.5 text-xs font-medium tracking-[0.01em] no-underline sm:px-3 sm:text-[0.84rem] ${
                    isActive
                      ? "bg-[#18181C] text-[#F4F4F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-white/[0.1]"
                      : "text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#F4F4F5]"
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#E0461D]"
                    />
                  )}
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Language switch */}
        <button
          type="button"
          onClick={() => setLang(lang === "vi" ? "en" : "vi")}
          aria-label={lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}
          title={lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt"}
          className="wb-press shrink-0 cursor-pointer rounded-md border border-white/[0.1] bg-[#121215] px-2.5 py-1.5 font-mono text-xs font-semibold tracking-[0.08em] text-[#F4F4F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[#E0461D]/60 hover:bg-[#18181C]"
        >
          {lang === "vi" ? "EN" : "VI"}
        </button>
      </nav>
    </header>
  );
}
