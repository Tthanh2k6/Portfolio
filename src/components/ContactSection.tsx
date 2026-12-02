import { useState, useRef, useEffect } from "react";
import { NavBar } from "./NavBar";
import { useLang } from "@/lib/i18n";

interface Toast {
  id: number;
  message: string;
  tone?: "ok" | "warn";
}

interface EngagementTier {
  id: string;
  code: string;
  titleEn: string;
  titleVi: string;
  badgeEn: string;
  badgeVi: string;
  descEn: string;
  descVi: string;
  deliverablesEn: string[];
  deliverablesVi: string[];
  prefillEn: string;
  prefillVi: string;
}

const DIRECT_EMAIL = "ttrungthanh90@gmail.com";

// Kept exported for compatibility with src/routes/admin.tsx
export const DEFAULT_SOCIALS = [
  {
    type: "GitHub",
    url: "https://github.com/Tthanh2k6",
    handle: "@Tthanh2k6 · Public Repos",
    visible: true,
    large: true,
  },
  {
    type: "Apify Store",
    url: "https://apify.com/thanh81646",
    handle: "5 Public Actors (early, few runs)",
    visible: true,
    large: false,
  },
  {
    type: "Contra",
    url: "https://contra.com/trung_thanh_tran_7tjnw73h",
    handle: "contra.com/trung_thanh_tran_7tjnw73h",
    visible: true,
    large: false,
  },
  {
    type: "Upwork",
    url: "https://www.upwork.com/freelancers/trungthanhtrandev",
    handle: "1 Completed Job (5★) · UTC+7",
    visible: true,
    large: false,
  },
  {
    type: "LinkedIn",
    url: "https://www.linkedin.com/in/trungthanhtran-dev/",
    handle: "linkedin.com/in/trungthanhtran-dev",
    visible: true,
    large: false,
  },
  {
    type: "Dev.to",
    url: "https://dev.to/tthanh2k6",
    handle: "Technical Articles",
    visible: true,
    large: false,
  },
  {
    type: "RapidAPI",
    url: "https://rapidapi.com/Tthanh2k6/api/b2b-website-email-phone-and-tech-stack-enricher",
    handle: "2 Freemium API Listings",
    visible: true,
    large: false,
  },
];

const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    id: "rescue",
    code: "01",
    titleEn: "Fix a Broken Website / API / Webhook",
    titleVi: "Sửa Lỗi Website / API / Webhook",
    badgeEn: "From $120 · Per Job",
    badgeVi: "Từ $120 · Theo Việc",
    descEn:
      "Finding the root cause and shipping a fix for broken n8n/Make scenarios, dropped Stripe/Shopify/CRM webhooks, broken mobile checkout/booking links, or blocked scrapers.",
    descVi:
      "Tìm nguyên nhân gốc và sửa các luồng n8n/Make đứt gãy, mất webhook thanh toán/CRM, hỏng nút đặt lịch trên di động hoặc scraper bị chặn anti-bot.",
    deliverablesEn: [
      "Retry guard against duplicates + error logging where it fits",
      "Before/after check & a clean patch or PR",
    ],
    deliverablesVi: [
      "Khóa chống lặp dữ liệu (idempotent) + ghi log bắt lỗi tự động",
      "Báo cáo đối chiếu trước/sau & bàn giao bản vá sạch",
    ],
    prefillEn:
      "Scope: Fix a Broken Website / API / Webhook (from $120)\nTarget URL / Stack: \nCurrent bottleneck or error: ",
    prefillVi:
      "Gói đăng ký: Sửa lỗi Website / API / Webhook (từ $120)\nURL hoặc hệ thống hiện tại: \nLỗi cần xử lý gấp: ",
  },
  {
    id: "trial-sprint",
    code: "02",
    titleEn: "1-Week Paid Trial",
    titleVi: "Làm Thử Có Trả Phí 1 Tuần",
    badgeEn: "$300–$450 · ~1 Week",
    badgeVi: "$300–$450 · ~1 Tuần",
    descEn:
      "For teams that want to see how I work on one small, well-defined piece of their system before agreeing to anything longer.",
    descVi:
      "Dành cho đội muốn xem tôi làm việc thế nào trên một phần nhỏ, rõ ràng của hệ thống trước khi hợp tác lâu dài.",
    deliverablesEn: [
      "A small FastAPI / Node / Supabase service, RLS review, or an LLM strict-JSON step",
      "Async, written updates, UTC+7, about 20–30 hours/week for contract work",
    ],
    deliverablesVi: [
      "Phân hệ FastAPI / Node / Supabase, rà soát RLS hoặc LLM chuẩn JSON Schema",
      "Làm việc bất đồng bộ (async), cập nhật bằng văn bản, UTC+7, khoảng 20–30 giờ/tuần cho việc hợp đồng",
    ],
    prefillEn:
      "Scope: 1-Week Paid Trial ($300-$450 Fixed)\nCompany / Team: \nSprint deliverable we want to ship this week: ",
    prefillVi:
      "Gói đăng ký: Sprint kỹ thuật dùng thử 1 tuần ($300-$450)\nĐơn vị / Dự án: \nHạng mục muốn hoàn thành trong tuần này: ",
  },
  {
    id: "custom-pipeline",
    code: "03",
    titleEn: "Custom Scraper / Data Sync Pipeline",
    titleVi: "Công Cụ Cào Dữ Liệu & Đồng Bộ Dữ Liệu",
    badgeEn: "Scoped Milestones",
    badgeVi: "Theo Cột Mốc",
    descEn:
      "Async Python & Playwright extractors, private Apify Actors, multi-store SKU price/stock monitors, and automated PostgreSQL/Sheets/ERP data sync.",
    descVi:
      "Bộ trích xuất dữ liệu Python bất đồng bộ & Playwright, Apify Actor riêng, theo dõi giá/tồn kho đa sàn và đồng bộ đối soát ERP/PostgreSQL/Google Sheets.",
    deliverablesEn: [
      "A small sample of real rows before the deposit, when the site allows it",
      "Deployment notes + basic schema and completeness checks",
    ],
    deliverablesVi: [
      "Gửi trước một ít dòng dữ liệu thật trước khi đặt cọc, nếu trang nguồn cho phép",
      "Hướng dẫn triển khai kèm kiểm tra schema và độ đầy đủ dữ liệu cơ bản",
    ],
    prefillEn:
      "Scope: Custom Scraper / Data Sync Pipeline\nTarget data source(s) & destination (CRM/ERP/DB): \nDesired schedule & fields: ",
    prefillVi:
      "Gói đăng ký: Công cụ cào dữ liệu / Đồng bộ dữ liệu\nNguồn dữ liệu & nơi nhận (CRM/ERP/Sheets): \nTrường dữ liệu & tần suất chạy: ",
  },
];

function getSocialIcon(type: string) {
  const t = type.toLowerCase();
  const base = "h-4 w-4 shrink-0 text-[#A1A1AA] transition-colors group-hover:text-[#E0461D]";
  if (t === "github") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    );
  }
  if (t.includes("apify")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <polygon points="12 2 22 7.5 22 16.5 12 22 2 16.5 2 7.5 12 2" />
        <polyline points="2 7.5 12 13 22 7.5" />
        <line x1="12" y1="22" x2="12" y2="13" />
      </svg>
    );
  }
  if (t.includes("upwork")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    );
  }
  if (t.includes("dev.to") || t === "dev") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    );
  }
  if (t.includes("rapidapi") || t.includes("api")) {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    );
  }
  if (t === "linkedin") {
    return (
      <svg className={base} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    );
  }
  return (
    <svg className={base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

export function ContactSection() {
  const { lang, t } = useLang();
  const [socials, setSocials] = useState<any[]>(DEFAULT_SOCIALS);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [receiverEmail, setReceiverEmail] = useState<string>(DIRECT_EMAIL);
  const [emailCopied, setEmailCopied] = useState(false);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const showToast = (message: string, tone: "ok" | "warn" = "ok") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4000);
  };

  useEffect(() => {
    try {
      const storedSocials = localStorage.getItem("contact_socials");
      if (storedSocials) setSocials(JSON.parse(storedSocials));
      const storedEmail = localStorage.getItem("contact_receiver_email");
      if (storedEmail && storedEmail.includes("@")) setReceiverEmail(storedEmail.trim());
    } catch {
      // ignore invalid storage
    }
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(receiverEmail);
      setEmailCopied(true);
      showToast(
        t(
          `Đã sao chép ${receiverEmail} vào bộ nhớ tạm.`,
          `Copied ${receiverEmail} to clipboard.`,
        ),
      );
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${receiverEmail}`;
    }
  };

  const handleSelectScope = (tier: EngagementTier) => {
    const template = lang === "en" ? tier.prefillEn : tier.prefillVi;
    setContactMessage(template);
    showToast(
      t(
        "Đã điền sẵn khung yêu cầu ở cột trái — chỉ cần thêm URL/chi tiết.",
        "Scope pre-filled on the left — add your target URL or brief.",
      ),
    );
    if (!contactName.trim()) {
      nameInputRef.current?.focus();
    } else {
      messageInputRef.current?.focus();
    }
  };

  const openMailtoFallback = (
    targetEmail: string,
    name: string,
    senderEmail: string,
    bodyText: string,
  ) => {
    const subject = encodeURIComponent(`Project Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply-To Email: ${senderEmail}\n\nProject Brief:\n${bodyText}`,
    );
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMsg = contactMessage.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMsg) return;

    setIsSending(true);
    const targetEmail = receiverEmail || DIRECT_EMAIL;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8500);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          _subject: `B2B Project Inquiry from ${trimmedName}`,
          _captcha: "false",
          message: `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMsg}`,
        }),
      });

      const data = await response.json().catch(() => null);
      const isDelivered =
        response.ok && data !== null && (data.success === "true" || data.success === true);

      if (isDelivered) {
        showToast(
          t(
            "Đã gửi yêu cầu thành công. Thường phản hồi trong vòng 24 giờ (UTC+7).",
            "Brief delivered. Usually a reply within 24 hours (UTC+7).",
          ),
        );
        setContactName("");
        setContactEmail("");
        setContactMessage("");
      } else {
        throw new Error(data?.message || "Form gateway fallback triggered");
      }
    } catch {
      try {
        await navigator.clipboard.writeText(targetEmail);
      } catch {
        // ignore clipboard permission failure
      }
      showToast(
        t(
          `Đang mở trình gửi mail trực tiếp tới ${targetEmail} (đã chép sẵn email).`,
          `Opening mail client to ${targetEmail} (email copied as backup).`,
        ),
        "warn",
      );
      openMailtoFallback(targetEmail, trimmedName, trimmedEmail, trimmedMsg);
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F4F4F5]">
      <div aria-hidden="true" className="wb-dot-grid pointer-events-none fixed inset-0 z-0" />
      <NavBar />

      {/* Toast stack */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed bottom-6 right-6 z-50 flex max-w-md flex-col gap-2"
        >
          {toasts.map((item) => (
            <div
              key={item.id}
              className={`pointer-events-auto flex items-center gap-3 border bg-[#121215] px-4 py-3 text-sm text-[#F4F4F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ${
                item.tone === "warn" ? "border-amber-500/45" : "border-[#E0461D]/45"
              }`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  item.tone === "warn" ? "bg-amber-400" : "bg-[#E0461D]"
                }`}
              />
              <span>{item.message}</span>
            </div>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="mb-10 max-w-3xl border-b border-white/[0.08] pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#E0461D]">
            {t("LIÊN HỆ TRỰC TIẾP · UTC+7", "DIRECT DISPATCH · UTC+7")}
          </p>
          <h1
            className="mt-3 font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F4F4F5]"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.25rem, 4.6vw, 3.6rem)",
            }}
          >
            {t("Hợp tác kỹ thuật", "Engineering")}{" "}
            <span className="text-[#71717A]">{t("& gửi yêu cầu", "& Direct Brief")}</span>
          </h1>
          <p className="mt-4 max-w-[64ch] text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
            {t(
              "Nhận kiểm tra bảo mật Supabase/Postgres, phát triển app React Native / Cloudflare Workers + D1 và tự động hoá Python (~20–30 giờ/tuần cho việc hợp đồng, async, UTC+7).",
              "Supabase/Postgres security reviews, React Native & Cloudflare Workers + D1 builds, and Python automation (~20–30 hours/week for contract work, async, written updates, UTC+7).",
            )}
          </p>
        </header>

        {/* Two-column Swiss workbench */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-start">
          {/* Left Column: Direct Email + Brief Form + Verified Channels */}
          <div className="flex flex-col gap-6">
            <div className="border border-white/[0.08] bg-[#121215] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <h2 className="text-lg font-bold tracking-[-0.02em] text-[#F4F4F5]">
                {t("Gửi yêu cầu trực tiếp", "Direct Engineering Brief")}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                {t(
                  "Gửi URL mục tiêu hoặc bài toán hệ thống đang nghẽn — thường phản hồi trong vòng 24 giờ kèm phương án kỹ thuật.",
                  "Share your target URL, API spec, or bottleneck. Usually a reply within 24 hours (UTC+7) with a concrete technical plan.",
                )}
              </p>

              {/* Direct Email Bar with tactile Copy -> Copied ✓ morph */}
              <div className="mt-5 border border-white/[0.08] bg-[#0E0E11] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${receiverEmail}`}
                    className="font-mono text-sm font-medium text-[#F4F4F5] no-underline hover:text-[#E0461D]"
                  >
                    {receiverEmail}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`wb-press inline-flex cursor-pointer items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs font-semibold transition-colors duration-150 ${
                      emailCopied
                        ? "border-[#22C55E]/50 bg-[#22C55E]/15 text-[#86EFAC]"
                        : "border-[#E0461D]/45 bg-[#E0461D]/15 text-[#FF8C6B] hover:bg-[#E0461D] hover:text-white"
                    }`}
                  >
                    {emailCopied
                      ? t("Đã chép ✓", "Copied ✓")
                      : t("Chép email", "Copy")}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3 font-mono text-[0.7rem] text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5 rounded border border-white/[0.08] bg-[#121215] px-2 py-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                    Ho Chi Minh City (UTC+7)
                  </span>
                  <span className="rounded border border-white/[0.08] bg-[#121215] px-2 py-0.5 tabular-nums">
                    {t("Async · ~20–30h/tuần", "Async · ~20–30 hrs/wk")}
                  </span>
                  <span className="rounded border border-white/[0.08] bg-[#121215] px-2 py-0.5">
                    {t("Contra / Upwork / Email", "Contra / Upwork / Email")}
                  </span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleContactSubmit} className="mt-5 flex flex-col gap-3.5">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    {t("Tên / Công ty", "Name / Company")}
                  </label>
                  <input
                    id="contact-name"
                    ref={nameInputRef}
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder={t("Tên của bạn / Công ty", "Your Name & Company")}
                    className="w-full rounded-md border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#E0461D] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    {t("Email làm việc", "Work Email")}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder={t("Email nhận phản hồi", "you@company.com")}
                    className="w-full rounded-md border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#E0461D] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-brief" className="mb-1.5 block font-mono text-[0.7rem] uppercase tracking-[0.12em] text-[#A1A1AA]">
                    {t("Nội dung / URL mục tiêu", "Project Brief / Target URL")}
                  </label>
                  <textarea
                    id="contact-brief"
                    ref={messageInputRef}
                    required
                    rows={5}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder={t(
                      "Dán URL mục tiêu, lỗi hệ thống hiện tại hoặc phạm vi Sprint bạn muốn triển khai...",
                      "Share target URL(s), broken workflow details, or desired sprint deliverables...",
                    )}
                    className="w-full resize-y rounded-md border border-white/[0.1] bg-[#09090B] px-3.5 py-2.5 text-sm leading-relaxed text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#E0461D] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="wb-press mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#E0461D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#F05228] disabled:opacity-60"
                >
                  {isSending
                    ? t("Đang gửi...", "Dispatching...")
                    : t("Gửi yêu cầu & nhận phản hồi", "Send Brief")}
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            </div>

            {/* Verified Channels — Swiss 1px grid */}
            <div className="border border-white/[0.08] bg-[#121215] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#A1A1AA]">
                {t("Nơi xem công việc của tôi", "Where to See My Work")}
              </h3>
              <div className="grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
                {socials
                  .filter((s) => s.visible)
                  .map((s, idx) => (
                    <a
                      key={idx}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`wb-press group flex items-center gap-3 bg-[#0E0E11] p-3.5 text-[#F4F4F5] no-underline hover:bg-[#18181C] ${
                        s.large ? "sm:col-span-2" : ""
                      }`}
                    >
                      {getSocialIcon(s.type)}
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-[#F4F4F5]">{s.type}</div>
                        <div className="truncate font-mono text-[0.7rem] text-[#71717A]">
                          {s.handle}
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#71717A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#E0461D]"
                      >
                        ↗
                      </span>
                    </a>
                  ))}
              </div>
            </div>
          </div>

          {/* Right Column: Engagement Scopes & Delivery Terms */}
          <div className="flex flex-col gap-6">
            <div className="border border-white/[0.08] bg-[#121215] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <h2 className="text-lg font-bold tracking-[-0.02em] text-[#F4F4F5]">
                {t("Cách hợp tác", "Ways to Work Together")}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                {t(
                  "Giá cố định theo phạm vi việc. Chọn một mục bên dưới để điền sẵn bản mô tả sang cột trái.",
                  "Fixed price per agreed scope. Pick an option below to pre-fill your project brief.",
                )}
              </p>

              <div className="mt-5 flex flex-col gap-px border border-white/[0.08] bg-white/[0.08]">
                {ENGAGEMENT_TIERS.map((tier) => (
                  <article
                    key={tier.id}
                    className="bg-[#0E0E11] p-5 transition-colors duration-150 hover:bg-[#151519]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="border border-[#E0461D]/40 bg-[#E0461D]/10 px-2 py-0.5 font-mono text-xs font-semibold text-[#FF8C6B] tabular-nums">
                          {tier.code}
                        </span>
                        <h3 className="text-base font-bold text-[#F4F4F5]">
                          {t(tier.titleVi, tier.titleEn)}
                        </h3>
                      </div>
                      <span className="rounded border border-white/[0.1] bg-[#18181C] px-2.5 py-0.5 font-mono text-[0.72rem] font-medium text-[#D4D4D8] tabular-nums">
                        {t(tier.badgeVi, tier.badgeEn)}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {t(tier.descVi, tier.descEn)}
                    </p>

                    <ul className="mt-3 space-y-1.5">
                      {(lang === "en" ? tier.deliverablesEn : tier.deliverablesVi).map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#D4D4D8]">
                          <span className="mt-0.5 font-mono text-[#E0461D]" aria-hidden="true">
                            ✓
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => handleSelectScope(tier)}
                      className="wb-press mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded border border-white/[0.12] bg-[#18181C] px-3 py-1.5 font-mono text-xs font-medium text-[#F4F4F5] hover:border-[#E0461D]/60 hover:text-[#FF8C6B]"
                    >
                      <span>{t("Điền sẵn khung này", "Use This Scope Template")}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </article>
                ))}
              </div>
            </div>

            {/* Working Terms */}
            <div className="border border-[#E0461D]/30 bg-[#121215] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-[#E0461D]" aria-hidden="true" />
                <h3 className="text-sm font-bold uppercase tracking-[0.06em] text-[#F4F4F5]">
                  {t(
                    "Xem kết quả chạy thật trước khi thanh toán cuối",
                    "You See It Working Before Final Payment",
                  )}
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                <li>
                  <strong className="text-[#F4F4F5]">
                    {t("Xem mẫu trước:", "Sample first:")}
                  </strong>{" "}
                  {t(
                    "Khi làm được, tôi gửi vài dòng dữ liệu thật hoặc bản chẩn đoán lỗi trước khi bạn đặt cọc.",
                    "Where possible, I send a few real rows or a written diagnosis before you pay a deposit.",
                  )}
                </li>
                <li>
                  <strong className="text-[#F4F4F5]">{t("Thanh toán:", "Payment:")}</strong>{" "}
                  {t(
                    "Qua hợp đồng Contra, Upwork, hoặc thoả thuận trực tiếp qua email.",
                    "Through a Contra or Upwork contract, or agreed directly by email.",
                  )}
                </li>
                <li>
                  <strong className="text-[#F4F4F5]">{t("Bàn giao:", "Handover:")}</strong>{" "}
                  {t(
                    "Bạn sở hữu mã nguồn (Python / TypeScript), kèm hướng dẫn chạy và cấu hình.",
                    "You own the source (Python / TypeScript), with setup notes and config.",
                  )}
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
