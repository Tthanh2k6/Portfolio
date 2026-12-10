import { useEffect, useState } from "react";
import { NavBar } from "./NavBar";
import { SkillIcon } from "./SkillIcons";
import { useLang } from "@/lib/i18n";

// 28 production skills — kept compatible with src/routes/admin.tsx
export const KEYCAPS = [
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Security", desc: "Postgres RLS & rà soát policy, kiểm tra SECURITY DEFINER/grant, xác minh webhook HMAC/Stripe, JWT auth, chống brute-force.", descEn: "Postgres Row Level Security & policy review, SECURITY DEFINER/grant checks, HMAC/Stripe webhook verification, JWT auth, brute-force protection." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "AI Agents", desc: "Claude Code, Codex CLI, Gemini CLI hằng ngày: chạy nhiều agent song song theo đặc tả, tự viết skill & MCP server, browser automation, kiểm bằng test.", descEn: "Claude Code, Codex CLI, Gemini CLI daily: parallel agents from written specs, custom skills, custom MCP servers, browser automation, checked by tests." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "MCP", desc: "Tự làm MCP server (gồm chế độ MCP của supabase-rls-check & turbo-browser-mcp) để nối kiểm tra catalog Postgres & trình duyệt vào agent CLI.", descEn: "Built custom Model Context Protocol servers (supabase-rls-check MCP mode & turbo-browser-mcp) wiring Postgres audits and browser control into coding agents." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Cloudflare", desc: "Cloudflare Workers + D1 SQLite: đặt lịch chống trùng ca (5 yêu cầu đồng thời nhận 1 chặn 4), xác minh webhook Stripe bằng Web Crypto.", descEn: "Cloudflare Workers + D1 SQLite: race-safe booking concurrency, Stripe webhook verification in Web Crypto, and edge APIs." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Python", desc: "CLI bảo mật supabase-rls-check (133 test), asyncio, httpx, pipeline ETL và 5 Actor công khai trên Apify Store.", descEn: "Open-source supabase-rls-check CLI (133 tests), asyncio, httpx, ETL pipelines, and 5 public Apify Store Actors." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Playwright", desc: "Tự động hoá trình duyệt, kiểm thử luồng giao diện cho AI agent, điều khiển Chrome qua CDP và gọi JSON API ẩn.", descEn: "Browser automation, UI verification for AI agents, Chrome CDP debugging, and JSON API-first extraction." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "FastAPI", desc: "Backend bất đồng bộ, cổng OpenAI Structured Outputs, kiểm soát backpressure & license server.", descEn: "Async microservices, OpenAI Structured Output routers, and credit licence servers." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "n8n", desc: "Điều phối luồng tự động hoá doanh nghiệp, webhook Make.com/Clay, đồng bộ CRM & hàng đợi thử lại.", descEn: "Workflow orchestration, Make.com/Clay webhooks, CRM sync, and idempotent retry queues." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "OpenAI API", desc: "Ép AI trả JSON đúng schema (Structured Outputs), dùng Codex CLI hằng ngày, Hybrid RAG và gọi hàm.", descEn: "Strict JSON Schema Structured Outputs, Codex CLI daily workflows, Hybrid BM25 + Vector RRF RAG, and tool calling." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "TypeScript", desc: "Ứng dụng full-stack kiểm kiểu chặt: app Expo trên App Store & Google Play, Cloudflare Workers + D1 và TanStack Start SSR.", descEn: "Strictly typed full-stack apps: the App Store & Google Play Expo app, Cloudflare Workers + D1, and this TanStack Start SSR site." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "React", desc: "Giao diện web & Electron desktop admin (phân quyền, audit log) với React 19, custom hooks, SSR và TailwindCSS.", descEn: "Web UIs and Electron desktop admin (roles, audit log) built with React 19, custom hooks, SSR, and TailwindCSS." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Expo", desc: "App khách hàng thân thiết React Native trên cả App Store và Google Play (152 commit từ 05/2026): push, quét QR, OTA.", descEn: "Shipped React Native loyalty app on both the App Store and Google Play (152 commits since May 2026): push, QR check-in, OTA." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "PHP", desc: "REST API cho app chạy thật (JWT, phân quyền, chống brute-force, backup tự động) và hầu hết tính năng web TMĐT công ty.", descEn: "REST API behind a live app (JWT auth, roles, brute-force protection, automated backups) and most features of the company's e-commerce site." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "MySQL", desc: "Thiết kế lược đồ cơ sở dữ liệu vận hành thật, migration, đối soát kỳ doanh thu trùng và tối ưu chỉ mục.", descEn: "Relational schemas in live use, migrations, duplicate-period revenue checks, and index tuning." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Supabase", desc: "PostgreSQL RLS, tác giả supabase-rls-check (phát hiện 20 nhóm lỗi cấu hình catalog, CI PG15, 133 test) và pgTAP.", descEn: "PostgreSQL RLS, author of supabase-rls-check (flags 20 catalog misconfiguration types, PG15 CI, 133 tests), and pgTAP." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "JavaScript", desc: "Chrome Extension Manifest V3 tự động hoá Angular/PrimeNG, Electron desktop app, Google Apps Script và PWA.", descEn: "Manifest V3 Chrome Extensions automating Angular/PrimeNG portals, Electron apps, Google Apps Script, and PWAs." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Kotlin", desc: "Ngôn ngữ chính cho Android native: app widget Lịch IUH, GiuThongBao và mã tiêm smali cho Ghi chú Mod.", descEn: "Primary native Android language: Lich IUH widgets, push keep-alive utility, and smali-injected mods." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Android", desc: "Jetpack Glance widget, WorkManager đồng bộ nền, ghim chứng chỉ TLS tuỳ chỉnh và dịch ngược APK.", descEn: "Jetpack Glance widgets, WorkManager background sync, custom TLS cert pinning, and APK reverse engineering." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Selenium", desc: "Tự động đăng nhập trang quản trị, cập nhật giá hàng loạt và đối soát đơn hàng xuất ra Excel.", descEn: "Automated admin logins, validated batch price updates, and order reconciliation exports to Excel." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Three.js", desc: "Dựng cảnh 3D WebGL thời gian thực: kiến trúc khối isometric, mô phỏng vật lý và trực quan hoá AI.", descEn: "Real-time WebGL architectural scenes, isometric geometry, and 3D AI simulations." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "TensorFlow", desc: "Mạng nơ-ron CNN/MLP (99.14% MNIST), chỉnh tư thế tập bằng MediaPipe Pose và phân loại ảnh trên trình duyệt.", descEn: "CNN/MLP pipelines (99.14% MNIST), real-time MediaPipe Pose coaching, and in-browser TF.js classifiers." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "C / C++", desc: "Nhân dẫn đường C++17 chính xác từng bit, firmware màn hình HUD ESP32 qua BLE và mod Windhawk Windows 11.", descEn: "Bit-exact C++17 turn-by-turn navigation core, ESP32 BLE HUD firmware, and native Windows 11 C++ mods." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Java", desc: "Nền tảng lập trình hướng đối tượng trên JVM và kiến trúc hệ thống Android.", descEn: "Object-oriented backend foundations on the JVM and Android platform internals." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Git", desc: "Quản lý lịch sử phiên bản chặt chẽ (152 commit trên app Madalena từ 05/2026) và phân nhánh đa nền tảng.", descEn: "Clean version history (152 commits on the Madalena app since May 2026) and multi-platform release branching." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "GitHub", desc: "Kho mã nguồn mở công khai (gồm supabase-rls-check MIT) kèm CI PostgreSQL 15, kiểm thử tự động và tài liệu rõ ràng.", descEn: "Public open-source repositories (including MIT supabase-rls-check) with PostgreSQL 15 CI and automated tests." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "VS Code", desc: "Môi trường phát triển tốc độ cao tối ưu cho Python, TypeScript, Docker và điều phối agent CLI.", descEn: "High-velocity development environment tuned for Python, TypeScript, and parallel CLI agent workflows." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Claude", desc: "Dùng Claude Code hằng ngày: chạy nhiều agent song song theo đặc tả viết sẵn, tự viết skill & MCP server, Structured Outputs.", descEn: "Claude Code daily for spec-driven parallel agents, custom skills & MCP servers, plus Anthropic Structured Outputs." },
  { bg: "#18181c", shadow: "#09090b", color: "#f4f4f5", img: "", title: "Gemini", desc: "Dùng Gemini CLI hằng ngày kiểm kết quả bằng test; tích hợp Gemini API đọc ảnh hoá đơn (OCR) trong app di động.", descEn: "Gemini CLI daily in test-verified agent workflows, plus multimodal Gemini API receipt OCR in mobile apps." },
] as const;

// Restrained obsidian-harmonious architectural stack breakdown (sum = 100)
export const CHART_DATA = [
  { name: "Security", pct: 18, color: "#E0461D" },
  { name: "AI Agents & MCP", pct: 16, color: "#D97757" },
  { name: "Python & FastAPI", pct: 18, color: "#E4E4E7" },
  { name: "Backend & Databases", pct: 14, color: "#A1A1AA" },
  { name: "Mobile (Expo / Kotlin)", pct: 12, color: "#71717A" },
  { name: "TypeScript & React", pct: 10, color: "#52525B" },
  { name: "Scraping & Automation", pct: 7, color: "#3F3F46" },
  { name: "LLM / RAG & ML", pct: 5, color: "#27272A" },
];

export const TITLE_TO_CHART: Record<string, string> = {
  Security: "Security",
  Supabase: "Security",
  "AI Agents": "AI Agents & MCP",
  MCP: "AI Agents & MCP",
  Claude: "AI Agents & MCP",
  Gemini: "AI Agents & MCP",
  Python: "Python & FastAPI",
  FastAPI: "Python & FastAPI",
  Playwright: "Scraping & Automation",
  Selenium: "Scraping & Automation",
  n8n: "Scraping & Automation",
  TypeScript: "TypeScript & React",
  JavaScript: "TypeScript & React",
  React: "TypeScript & React",
  "Three.js": "TypeScript & React",
  Expo: "Mobile (Expo / Kotlin)",
  Kotlin: "Mobile (Expo / Kotlin)",
  Android: "Mobile (Expo / Kotlin)",
  Cloudflare: "Backend & Databases",
  PHP: "Backend & Databases",
  MySQL: "Backend & Databases",
  "OpenAI API": "LLM / RAG & ML",
  TensorFlow: "LLM / RAG & ML",
};

function StackDonut({
  activeGroup,
  chartData,
  onSelectGroup,
}: {
  activeGroup: string | null;
  chartData: Array<{ name: string; pct: number; color: string }>;
  onSelectGroup: (name: string) => void;
}) {
  const outerR = 76;
  const innerR = 52;
  const gapRad = 0.028;
  const total = chartData.reduce((sum, item) => sum + item.pct, 0) || 100;

  let cursor = -Math.PI / 2;
  const segments = chartData.map((d) => {
    const sweep = (d.pct / total) * Math.PI * 2;
    const start = cursor + gapRad / 2;
    const end = cursor + sweep - gapRad / 2;
    const mid = cursor + sweep / 2;
    cursor += sweep;

    const x1 = outerR * Math.cos(start);
    const y1 = outerR * Math.sin(start);
    const x2 = outerR * Math.cos(end);
    const y2 = outerR * Math.sin(end);
    const ix1 = innerR * Math.cos(end);
    const iy1 = innerR * Math.sin(end);
    const ix2 = innerR * Math.cos(start);
    const iy2 = innerR * Math.sin(start);
    const largeArc = sweep - gapRad > Math.PI ? 1 : 0;

    const path = [
      `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
      `A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      `L ${ix1.toFixed(2)} ${iy1.toFixed(2)}`,
      `A ${innerR} ${innerR} 0 ${largeArc} 0 ${ix2.toFixed(2)} ${iy2.toFixed(2)}`,
      "Z",
    ].join(" ");

    return { ...d, path, mid };
  });

  const activeData = chartData.find((d) => d.name === activeGroup) ?? chartData[0];

  return (
    <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-[176px_1fr]">
      <div className="mx-auto flex flex-col items-center">
        <svg viewBox="-90 -90 180 180" width="176" height="176" className="overflow-visible">
          {segments.map((seg) => {
            const isActive = seg.name === activeData?.name;
            const shift = isActive ? 5 : 0;
            const tx = shift * Math.cos(seg.mid);
            const ty = shift * Math.sin(seg.mid);
            return (
              <path
                key={seg.name}
                d={seg.path}
                fill={isActive ? "#E0461D" : seg.color}
                opacity={activeData && !isActive ? 0.36 : 1}
                transform={`translate(${tx.toFixed(2)}, ${ty.toFixed(2)})`}
                onClick={() => onSelectGroup(seg.name)}
                className="cursor-pointer transition-all duration-200"
                style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
              />
            );
          })}
          <text
            textAnchor="middle"
            dominantBaseline="central"
            y="-5"
            fill="#F4F4F5"
            fontSize="24"
            fontWeight="700"
            style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}
          >
            {activeData?.pct ?? 0}%
          </text>
          <text
            textAnchor="middle"
            dominantBaseline="central"
            y="16"
            fill="#71717A"
            fontSize="8.5"
            letterSpacing="1.6"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            STACK SHARE
          </text>
        </svg>
      </div>

      <ul className="grid grid-cols-1 gap-1.5">
        {chartData.map((item) => {
          const isActive = item.name === activeData?.name;
          return (
            <li key={item.name}>
              <button
                type="button"
                onClick={() => onSelectGroup(item.name)}
                className={`wb-press flex w-full cursor-pointer items-center justify-between rounded px-2.5 py-1.5 text-left text-xs ${
                  isActive
                    ? "bg-[#18181C] text-[#F4F4F5] ring-1 ring-[#E0461D]/45"
                    : "text-[#A1A1AA] hover:bg-white/[0.03] hover:text-[#F4F4F5]"
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span
                    className="h-2 w-2 shrink-0 rounded-[2px]"
                    style={{ backgroundColor: isActive ? "#E0461D" : item.color }}
                  />
                  <span className="truncate font-medium">{item.name}</span>
                </span>
                <span className="ml-2 font-mono text-[0.72rem] text-[#A1A1AA] tabular-nums">
                  {item.pct}%
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SkillsSection() {
  const { t, pick } = useLang();

  const [customSub, setCustomSub] = useState<string | null>(null);
  const [customTitle1, setCustomTitle1] = useState<string | null>(null);
  const [customTitle2, setCustomTitle2] = useState<string | null>(null);
  const [customDesc, setCustomDesc] = useState<string | null>(null);

  const [keycaps, setKeycaps] = useState<any[]>(() => KEYCAPS.map((k) => ({ ...k })));
  const [chartData, setChartData] = useState<any[]>(() => CHART_DATA.map((c) => ({ ...c })));
  const [titleToChart, setTitleToChart] = useState<Record<string, string>>(() => ({
    ...TITLE_TO_CHART,
  }));

  const [activeKey, setActiveKey] = useState<any>(() => KEYCAPS[0]);
  const [activeChartGroup, setActiveChartGroup] = useState<string>("Security");

  useEffect(() => {
    try {
      const storedSub = localStorage.getItem("skills_sub");
      if (storedSub) setCustomSub(storedSub);
      const storedTitle1 = localStorage.getItem("skills_title_1");
      if (storedTitle1) setCustomTitle1(storedTitle1);
      const storedTitle2 = localStorage.getItem("skills_title_2");
      if (storedTitle2) setCustomTitle2(storedTitle2);
      const storedDesc = localStorage.getItem("skills_desc");
      if (storedDesc) setCustomDesc(storedDesc);

      const storedKeycaps = localStorage.getItem("skills_keycaps");
      if (storedKeycaps) {
        const parsed = JSON.parse(storedKeycaps);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setKeycaps(parsed);
          setActiveKey(parsed[0]);
        }
      }
      const storedChart = localStorage.getItem("skills_chart_data");
      if (storedChart) {
        const parsed = JSON.parse(storedChart);
        if (Array.isArray(parsed) && parsed.length > 0) setChartData(parsed);
      }
      const storedMap = localStorage.getItem("skills_title_to_chart");
      if (storedMap) {
        const parsed = JSON.parse(storedMap);
        if (parsed && typeof parsed === "object") setTitleToChart(parsed);
      }
    } catch {
      // fall back to built-in defaults
    }
  }, []);

  const subText =
    customSub ||
    t(
      "Dùng trong sản phẩm chạy thật — kiểm tra bằng test mỗi ngày",
      "Used in production apps & security reviews, verified by tests",
    );
  const title1 = customTitle1 || t("Hệ kỹ năng", "Engineering");
  const title2 = customTitle2 || t("thực chiến", "stack");
  const descText =
    customDesc ||
    t(
      "Từ rà soát bảo mật Supabase/Postgres RLS, app React Native (iOS & Android), Cloudflare Workers + D1 đến tự động hoá Python — chọn từng phím để xem nơi đã áp dụng thực tế.",
      "From Supabase/Postgres RLS security checks, React Native apps (iOS & Android), and Cloudflare Workers + D1 to Python automation — select any key to inspect where it shipped.",
    );

  const handleActivateKey = (key: any) => {
    setActiveKey(key);
    const mapped = titleToChart[key.title];
    if (mapped) setActiveChartGroup(mapped);
  };

  const handleSelectChartGroup = (groupName: string) => {
    setActiveChartGroup(groupName);
    const firstMatch = keycaps.find((k) => titleToChart[k.title] === groupName);
    if (firstMatch) setActiveKey(firstMatch);
  };

  const activeMappedGroup = activeKey ? titleToChart[activeKey.title] || "Core Tooling" : "Core Tooling";

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <div aria-hidden="true" className="wb-dot-grid pointer-events-none fixed inset-0 z-0" />
      <NavBar />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        {/* Sticky Split-Screen Workbench (5fr / 7fr) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
          {/* Left Sticky Narrative & Telemetry Column */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-24">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#E0461D]">
                {t("CHỈ MỤC KỸ NĂNG · 28 CÔNG CỤ", "STACK INDEX · 28 TOOLS")}
              </p>
              <h1
                className="mt-3 font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F4F4F5]"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.25rem, 4.4vw, 3.6rem)",
                }}
              >
                {title1} <span className="text-[#71717A]">{title2}</span>
              </h1>
              <p className="mt-3 font-mono text-xs text-[#A1A1AA]">{subText}</p>
              <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-[0.94rem]">
                {descText}
              </p>
            </div>

            {/* Active Skill Inspector Readout */}
            {activeKey && (
              <div className="border border-[#E0461D]/35 bg-[#121215] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded border border-[#E0461D]/40 bg-[#18181C] text-[#F4F4F5]">
                      <SkillIcon title={activeKey.title} size={20} active />
                    </span>
                    <div>
                      <h2 className="text-base font-bold tracking-[-0.02em] text-[#F4F4F5]">
                        {activeKey.title}
                      </h2>
                      <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#E0461D]">
                        {activeMappedGroup}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#71717A]">
                    INSPECTING
                  </span>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-[#D4D4D8]">
                  {pick(activeKey, "desc")}
                </p>
              </div>
            )}

            {/* Two Core Pillars — Swiss exposed-seam 1px grid */}
            <div className="grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08]">
              <div className="bg-[#121215] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#E0461D]">
                  Security · RLS &amp; Webhooks
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {t(
                    "Postgres Row Level Security & rà soát policy, kiểm tra SECURITY DEFINER/grant, xác minh webhook HMAC/Stripe, JWT auth, chống brute-force.",
                    "Postgres Row Level Security & policy review, SECURITY DEFINER/grant checks, HMAC/Stripe webhook verification, JWT auth, brute-force protection.",
                  )}
                </p>
              </div>
              <div className="bg-[#121215] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <div className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#F4F4F5]">
                  AI Agents · MCP &amp; Verification
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {t(
                    "Claude Code, Codex CLI, Gemini CLI hằng ngày: chạy nhiều agent song song theo đặc tả viết sẵn, tự viết skill, tự làm MCP server, tự động hoá trình duyệt, kiểm kết quả agent bằng test.",
                    "Claude Code, Codex CLI, Gemini CLI daily: parallel agents from written specs, custom skills, custom MCP servers, browser automation, agent output checked by tests.",
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Right Workbench Column: Tactile Keycap Matrix + Distribution */}
          <div className="flex flex-col gap-6">
            {/* Tactile Obsidian Keycap Matrix */}
            <section
              aria-label={t("Bảng phím kỹ năng", "Interactive skill keycap matrix")}
              className="border border-white/[0.08] bg-[#121215] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                  {t("Ma trận công cụ (Rê hoặc bấm phím)", "Tooling Matrix (Hover or Select)")}
                </span>
                <span className="font-mono text-xs text-[#71717A] tabular-nums">
                  {keycaps.length} KEYS · 7×4
                </span>
              </div>

              <div className="grid grid-cols-3 gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-4 md:grid-cols-7">
                {keycaps.map((key) => {
                  const isSelected = activeKey?.title === key.title;
                  const inActiveGroup =
                    !isSelected && titleToChart[key.title] === activeChartGroup;

                  return (
                    <button
                      key={key.title}
                      type="button"
                      onMouseEnter={() => handleActivateKey(key)}
                      onFocus={() => handleActivateKey(key)}
                      onClick={() => handleActivateKey(key)}
                      aria-pressed={isSelected}
                      className={`wb-press group flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 p-2 text-center focus-visible:z-10 ${
                        isSelected
                          ? "bg-[#18181C] text-[#F4F4F5] shadow-[inset_0_0_0_1.5px_#E0461D]"
                          : inActiveGroup
                            ? "bg-[#151519] text-[#E4E4E7]"
                            : "bg-[#0E0E11] text-[#A1A1AA] hover:bg-[#18181C] hover:text-[#F4F4F5]"
                      }`}
                    >
                      <SkillIcon title={key.title} size={22} active={isSelected || inActiveGroup} />
                      <span className="w-full truncate font-mono text-[0.64rem] font-medium tracking-[0.02em]">
                        {key.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Stack Distribution Panel */}
            <section
              aria-label={t("Tỉ trọng sử dụng kỹ năng", "Production stack distribution")}
              className="border border-white/[0.08] bg-[#121215] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                  {t("Phân bổ thời gian sản xuất", "Production Allocation")}
                </span>
                <span className="font-mono text-xs text-[#71717A] tabular-nums">100%</span>
              </div>
              <StackDonut
                activeGroup={activeChartGroup}
                chartData={chartData}
                onSelectGroup={handleSelectChartGroup}
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
