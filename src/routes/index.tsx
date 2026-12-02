import { createFileRoute, Link } from "@tanstack/react-router";
import { pageSeo } from "@/lib/site";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HeroScene } from "@/components/HeroScene";
import { NavBar } from "@/components/NavBar";
import { useLang } from "@/lib/i18n";

const SEO = pageSeo("/");
const DIRECT_EMAIL = "ttrungthanh90@gmail.com";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "Trung Thanh Tran (Trần Trung Thành) — Full-stack Developer — browser automation for AI agents, Supabase/Postgres security",
      },
      {
        name: "description",
        content:
          "Portfolio of Trung Thanh Tran (Trần Trung Thành) — Full-stack Developer: browser automation and MCP tools for AI agents (turbo-browser-mcp), Supabase/Postgres RLS security (supabase-rls-check), React Native apps and Python automation.",
      },
      {
        property: "og:title",
        content:
          "Trung Thanh Tran — Full-stack Developer — browser automation for AI agents, Supabase/Postgres security",
      },
      {
        property: "og:description",
        content:
          "Browser automation for AI agents (turbo-browser-mcp) • Supabase/Postgres RLS security (supabase-rls-check) • React Native loyalty app on the App Store & Google Play • 5 public Apify Actors.",
      },
      SEO.ogUrl,
    ],
    links: [SEO.canonical],
  }),
  component: Index,
});

const DEFAULT_HERO_TAGS = [
  "BROWSER AUTOMATION FOR AI AGENTS",
  "MCP SERVERS",
  "SUPABASE / POSTGRES SECURITY",
  "REACT NATIVE (IOS & ANDROID)",
  "PYTHON AUTOMATION",
];

const KOWALSKI_EASE = [0.22, 1, 0.36, 1] as const;

function Index() {
  const { lang, t } = useLang();
  const [customLine1, setCustomLine1] = useState<string | null>(null);
  const [customLine2, setCustomLine2] = useState<string | null>(null);
  const [tagsList, setTagsList] = useState(DEFAULT_HERO_TAGS);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const stored1 = localStorage.getItem("home_line_1");
      const stored2 = localStorage.getItem("home_line_2");
      const stored3 = localStorage.getItem("home_line_3");
      if (stored1) setCustomLine1(stored1);
      if (stored2) setCustomLine2(stored2);
      if (stored3) {
        setTagsList(
          stored3
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
        );
      }
    } catch {
      // ignore private storage restrictions
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${DIRECT_EMAIL}`;
    }
  };

  const line1 =
    customLine1 ||
    (lang === "en"
      ? "Full-stack Developer — browser automation for AI agents, Supabase/Postgres security."
      : "Lập trình viên full-stack — tự động hoá trình duyệt cho AI agent, bảo mật Supabase/Postgres.");
  const line2 = customLine2 || (lang === "en" ? "Trung Thanh Tran" : "Trần Trung Thành");

  const proofMetrics = [
    {
      value: "17",
      label: t("Nhóm lỗi RLS được quét", "Postgres RLS Checks"),
      detail: "supabase-rls-check · 133 tests",
    },
    {
      value: "500+",
      label: t("Bài test tự động MCP", "Browser MCP Tests"),
      detail: "turbo-browser-mcp · Show HN 48 pts",
    },
    {
      value: "2",
      label: t("Kho ứng dụng chạy thật", "Live Mobile Stores"),
      detail: "App Store & Google Play · 152 commits",
    },
    {
      value: "5",
      label: t("Apify Actors công khai", "Public Apify Actors"),
      detail: "Async Python · JSON API-first",
    },
  ];

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#09090B] text-[#F4F4F5]">
      <HeroScene />
      <NavBar />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1320px] flex-col justify-between px-4 pb-10 pt-28 sm:px-6 lg:px-8">
        {/* Main asymmetric hero thesis */}
        <section className="my-auto max-w-3xl py-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: KOWALSKI_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 border border-white/[0.08] bg-[#121215]/90 px-3 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#A1A1AA] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
            <span className="tabular-nums">
              {t(
                "HCMC · UTC+7 · NHẬN HỢP ĐỒNG ~20–30H/TUẦN",
                "HCMC · UTC+7 · OPEN TO REMOTE CONTRACTS",
              )}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.05, ease: KOWALSKI_EASE }}
            className="font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F4F4F5]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.6rem, 6.4vw, 5.75rem)",
            }}
          >
            {line2}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.1, ease: KOWALSKI_EASE }}
            className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            {line1}
          </motion.p>

          {/* Direct actions above the fold */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16, ease: KOWALSKI_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link
              to="/project"
              className="wb-press inline-flex items-center gap-2 rounded-md bg-[#E0461D] px-5 py-3 text-sm font-semibold text-white no-underline hover:bg-[#F05228]"
            >
              <span>{t("Xem các dự án", "Inspect Projects")}</span>
              <span aria-hidden="true">→</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="wb-press inline-flex cursor-pointer items-center gap-2.5 rounded-md border border-white/[0.12] bg-[#121215] px-4 py-3 font-mono text-xs font-medium text-[#F4F4F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/[0.22] hover:bg-[#18181C]"
            >
              <span className="text-[#A1A1AA]">{DIRECT_EMAIL}</span>
              <span
                className={`inline-flex items-center rounded px-1.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.06em] transition-colors duration-150 ${
                  copied
                    ? "bg-[#22C55E]/20 text-[#86EFAC]"
                    : "bg-[#E0461D]/15 text-[#FF8C6B]"
                }`}
              >
                {copied ? (lang === "vi" ? "Đã chép ✓" : "Copied ✓") : lang === "vi" ? "Chép" : "Copy"}
              </span>
            </button>

            <Link
              to="/cv"
              className="wb-press inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-transparent px-4 py-3 text-sm font-medium text-[#A1A1AA] no-underline hover:border-white/[0.18] hover:text-[#F4F4F5]"
            >
              <span>{t("Xem CV", "Printable CV")}</span>
            </Link>
          </motion.div>
        </section>

        {/* Bottom Swiss exposed-seam 1px hairline telemetry & domain strip */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22, ease: KOWALSKI_EASE }}
          aria-label={t("Chỉ số kỹ thuật", "Engineering metrics")}
          className="mt-8"
        >
          <div className="grid grid-cols-2 gap-px border border-white/[0.08] bg-white/[0.08] lg:grid-cols-4">
            {proofMetrics.map((m) => (
              <div
                key={m.label}
                className="bg-[#121215]/95 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-5"
              >
                <div className="font-mono text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5] tabular-nums sm:text-3xl">
                  {m.value}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#F4F4F5]">{m.label}</div>
                <div className="mt-1 font-mono text-[0.7rem] text-[#71717A] tabular-nums">
                  {m.detail}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.72rem] tracking-[0.12em] text-[#71717A]">
            {tagsList.map((tag, i) => (
              <span key={tag} className="inline-flex items-center gap-4">
                <span>{tag}</span>
                {i < tagsList.length - 1 && (
                  <span className="text-[#E0461D]/70" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>
        </motion.section>
      </div>
    </main>
  );
}
