import { createFileRoute, Link } from "@tanstack/react-router";
import { pageSeo } from "@/lib/site";
import { useEffect, useState } from "react";
import { NavBar } from "@/components/NavBar";
import { useLang } from "@/lib/i18n";

const SEO = pageSeo("/information");

export const Route = createFileRoute("/information")({
  head: () => ({
    meta: [
      {
        title:
          "Information — Trung Thanh Tran | Full-stack Developer — Supabase/Postgres security, React Native apps, Python automation",
      },
      {
        name: "description",
        content:
          "About Trung Thanh Tran (Trần Trung Thành) — Full-stack Developer (Supabase/Postgres security, React Native apps, Python automation) in Ho Chi Minh City (UTC+7). Full-time at Madalena since March 2026 (loyalty app on the App Store & Google Play, PHP API, Electron admin, PHP e-commerce); open to remote contracts (~20–30 hrs/week, async).",
      },
      SEO.ogUrl,
    ],
    links: [SEO.canonical],
  }),
  component: Information,
});

const LANYARD_TEXT = "    " + Array(5).fill("ENGINEER").join(" ".repeat(8));

const INFO_CSS = `
.info-page {
  position: relative;
  background-color: #09090b;
  color: #f4f4f5;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow-x: hidden;
  padding-top: 72px;
  font-family: var(--font-sans);
}

.info-page .info-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1320px;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(320px, 420px);
  gap: 3rem;
  align-items: center;
  padding: 2.5rem 2rem 4rem;
}

.info-page .content-left {
  max-width: 720px;
  z-index: 2;
}

.info-page .status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.72rem;
  color: #a1a1aa;
  text-transform: uppercase;
  letter-spacing: 0.16em;
  margin-bottom: 1.25rem;
  font-weight: 500;
  font-family: var(--font-mono);
  padding: 6px 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #121215;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.info-page h1 {
  font-family: var(--font-display);
  font-size: clamp(2.8rem, 6vw, 5.25rem);
  font-weight: 800;
  line-height: 0.96;
  margin-bottom: 1.25rem;
  letter-spacing: -0.03em;
}

.info-page h1 .title-top {
  color: #f4f4f5;
  display: block;
}

.info-page h1 .title-bottom {
  color: #71717a;
  display: block;
}

.info-page .terminal-line {
  font-family: var(--font-mono);
  font-size: 0.95rem;
  color: #e0461d;
  margin-bottom: 1.35rem;
  display: inline-block;
}

.info-page .description {
  color: #a1a1aa;
  font-size: 0.98rem;
  line-height: 1.68;
  margin-bottom: 1.75rem;
  max-width: 62ch;
}

.info-page .tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 1.75rem;
}

.info-page .tag {
  background: #121215;
  padding: 6px 12px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  color: #d4d4d8;
}

.info-page .explore-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  padding-top: 1.25rem;
}

.info-page .explore-link {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: #a1a1aa;
  text-decoration: none;
  transition: color 180ms cubic-bezier(0.22, 1, 0.36, 1);
}

.info-page .explore-link:hover {
  color: #e0461d;
}

.info-page .content-right {
  position: relative;
  width: 100%;
  height: 620px;
}

.info-page #lanyard-svg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 5;
}

.info-page #lanyard-rope {
  stroke: #18181c;
  stroke-width: 14;
  stroke-linecap: round;
}

.info-page .lanyard-text-style {
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 3.4px;
  text-transform: uppercase;
  fill: #a1a1aa;
  font-family: var(--font-mono);
}

.info-page #lanyard-clip {
  fill: #121215;
  stroke: #e0461d;
  stroke-width: 3;
}

.info-page .id-card {
  width: 300px;
  height: 430px;
  background: #121215;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 16px;
  position: fixed;
  transform: translate(-50%, 0);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 24px 60px rgba(0, 0, 0, 0.65);
  z-index: 10;
  cursor: grab;
  user-select: none;
  overflow: hidden;
  opacity: 0;
  transition: opacity 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.info-page .id-card:active {
  cursor: grabbing;
}

.info-page .photo-box {
  width: 100%;
  height: 78%;
  background: #18181c;
  border-radius: 6px;
  overflow: hidden;
  margin-bottom: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  pointer-events: none;
}

.info-page .photo-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info-page .card-info {
  text-align: left;
  pointer-events: none;
}

.info-page .card-name {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  color: #f4f4f5;
  letter-spacing: -0.01em;
}

.info-page .card-title {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: #a1a1aa;
  margin-top: 4px;
  line-height: 1.45;
}

@media (max-width: 1024px) {
  .info-page .info-container {
    grid-template-columns: 1fr;
    padding: 1.5rem 1.25rem 3rem;
  }
  .info-page .content-right {
    display: none;
  }
  .info-page #lanyard-svg,
  .info-page .id-card {
    display: none;
  }
}
`;

const DESC_VI =
  "Lập trình viên full-stack tại Madalena (full-time từ 03/2026), đồng thời theo học Khoa học Máy tính tại IUH: một mình xây dựng và đưa lên cả App Store lẫn Google Play app khách hàng thân thiết (React Native + PHP REST API, 152 commit từ 05/2026), app quản trị Electron trên desktop và hầu hết tính năng web PHP thương mại điện tử của công ty trên bộ khung của bên khác.\nPhát triển mã nguồn mở supabase-rls-check (CLI Python + MCP kiểm tra 20 nhóm lỗi RLS/Postgres, 133 test), bản demo đặt lịch chống trùng ca trên Cloudflare Workers + D1 + Stripe và 5 Actor công khai trên Apify Store.\nNhận việc hợp đồng từ xa khoảng 20–30 giờ/tuần, làm việc bất đồng bộ (async), cập nhật tiến độ bằng văn bản (UTC+7).";
const DESC_EN =
  "Full-stack developer at Madalena (full-time since March 2026) while studying Computer Science at IUH: as the only developer, I built and shipped the customer loyalty app to both the App Store and Google Play (React Native + PHP REST API, 152 commits since May 2026), an Electron desktop admin, and most features of the company's PHP e-commerce site on a vendor's base framework.\nAuthor of open-source supabase-rls-check (Python CLI + MCP server flagging 20 Postgres/RLS misconfiguration types, 133 tests), a race-safe salon booking demo on Cloudflare Workers + D1 + Stripe, and 5 public Apify Store Actors.\nOpen to remote contract work (~20–30 hours/week, async, written updates, UTC+7).";

function Information() {
  const { t } = useLang();
  const [customStatus, setCustomStatus] = useState<string | null>(null);
  const [titleTop, setTitleTop] = useState("Full-Stack");
  const [titleBottom, setTitleBottom] = useState("& Security");
  const [customDesc, setCustomDesc] = useState<string | null>(null);
  const [typingLine, setTypingLine] = useState(
    "Full-stack: Postgres security, React Native, Python",
  );
  const [tags, setTags] = useState([
    "Supabase / Postgres RLS",
    "React Native (iOS & Android)",
    "Python & Playwright",
    "Cloudflare Workers + D1",
    "AI Agents & MCP",
  ]);
  const [customExplore1, setCustomExplore1] = useState<string | null>(null);
  const [customExplore2, setCustomExplore2] = useState<string | null>(null);
  const [cardName, setCardName] = useState("TRUNG THANH TRAN");
  const [cardTitle, setCardTitle] = useState(
    "Full-stack · Postgres Security\nHo Chi Minh City (UTC+7)",
  );

  const description = customDesc ?? t(DESC_VI, DESC_EN);
  const status =
    customStatus ??
    t(
      "NHẬN HỢP ĐỒNG TỪ XA ~20–30H/TUẦN · ASYNC · UTC+7",
      "OPEN TO REMOTE CONTRACTS ~20–30 HRS/WK · ASYNC · UTC+7",
    );
  const explore1 =
    customExplore1 ??
    t(
      "↗ khám phá 28 kỹ năng (Security, AI Agents, Mobile, Backend) ở mục skills",
      "↗ inspect 28 skills across Security, AI Agents, Mobile & Backend under skills",
    );
  const explore2 =
    customExplore2 ??
    t(
      "→ xem supabase-rls-check, các dự án thực tế & CV chuẩn in trên thanh điều hướng",
      "→ browse supabase-rls-check, production builds & printable CV",
    );

  useEffect(() => {
    try {
      const storedStatus = localStorage.getItem("info_status");
      const storedTitleTop = localStorage.getItem("info_title_top");
      const storedTitleBottom = localStorage.getItem("info_title_bottom");
      const storedDesc = localStorage.getItem("info_description");
      const storedTags = localStorage.getItem("info_tags");
      const storedExplore1 = localStorage.getItem("info_explore_1");
      const storedExplore2 = localStorage.getItem("info_explore_2");
      const storedCardName = localStorage.getItem("info_card_name");
      const storedCardTitle = localStorage.getItem("info_card_title");
      const storedTyping = localStorage.getItem("info_typing");

      if (storedStatus) setCustomStatus(storedStatus);
      if (storedTitleTop) setTitleTop(storedTitleTop);
      if (storedTitleBottom) setTitleBottom(storedTitleBottom);
      if (storedDesc) setCustomDesc(storedDesc);
      if (storedTags) setTags(storedTags.split(",").map((item) => item.trim()).filter(Boolean));
      if (storedExplore1) setCustomExplore1(storedExplore1);
      if (storedExplore2) setCustomExplore2(storedExplore2);
      if (storedCardName) setCardName(storedCardName);
      if (storedCardTitle) setCardTitle(storedCardTitle);
      if (storedTyping) setTypingLine(storedTyping);
    } catch {
      // ignore storage errors
    }

    const svgPath = document.getElementById("lanyard-rope");
    const svgClip = document.getElementById("lanyard-clip");
    const idCard = document.getElementById("id-card");
    const anchorZone = document.getElementById("rope-anchor-zone");
    if (!svgPath || !svgClip || !idCard || !anchorZone) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const totalPoints = 22;
    const segmentLen = 10;
    const gravity = 0.42;
    const bounceFriction = 0.94;
    const constraintIterations = 8;
    const physicsPoints: { x: number; y: number; oldX: number; oldY: number }[] = [];

    let anchorX = 0;
    let anchorY = -20;
    let isDragging = false;
    let mouseX = 0;
    let mouseY = 0;
    let grabOffsetX = 0;
    let grabOffsetY = 0;
    let rafId = 0;

    function calcAnchor() {
      const rect = anchorZone!.getBoundingClientRect();
      anchorX = rect.left + rect.width / 2;
      anchorY = -20;
    }

    function initPhysics() {
      calcAnchor();
      const startOffsetX = prefersReducedMotion ? 0 : 90;
      const ropeLength = segmentLen * (totalPoints - 1);
      const offX = Math.min(startOffsetX, ropeLength * 0.9);
      const dirX = offX / ropeLength;
      const dirY = Math.sqrt(1 - dirX * dirX);
      for (let i = 0; i < totalPoints; i++) {
        const px = anchorX + segmentLen * dirX * i;
        const py = anchorY + segmentLen * dirY * i;
        physicsPoints.push({ x: px, y: py, oldX: px, oldY: py });
      }
    }

    function drawLanyard() {
      let pathString = `M ${physicsPoints[0].x} ${physicsPoints[0].y}`;
      for (let i = 1; i < totalPoints - 1; i++) {
        const midX = (physicsPoints[i].x + physicsPoints[i + 1].x) / 2;
        const midY = (physicsPoints[i].y + physicsPoints[i + 1].y) / 2;
        pathString += ` Q ${physicsPoints[i].x} ${physicsPoints[i].y}, ${midX} ${midY}`;
      }
      pathString += ` L ${physicsPoints[totalPoints - 1].x} ${physicsPoints[totalPoints - 1].y}`;
      svgPath!.setAttribute("d", pathString);

      const lastNode = physicsPoints[totalPoints - 1];
      svgClip!.setAttribute("cx", String(lastNode.x));
      svgClip!.setAttribute("cy", String(lastNode.y));
      idCard!.style.left = `${lastNode.x}px`;
      idCard!.style.top = `${lastNode.y}px`;
      idCard!.style.opacity = "1";
    }

    function updatePhysics() {
      physicsPoints[0].x = anchorX;
      physicsPoints[0].y = anchorY;
      if (!prefersReducedMotion) {
        physicsPoints[0].x += Math.sin(Date.now() * 0.0018) * 0.25;
      }

      if (isDragging) {
        const lastPoint = physicsPoints[totalPoints - 1];
        lastPoint.x = mouseX - grabOffsetX;
        lastPoint.y = mouseY - grabOffsetY;
      }

      for (let i = 1; i < totalPoints; i++) {
        const p = physicsPoints[i];
        const velX = (p.x - p.oldX) * bounceFriction;
        const velY = (p.y - p.oldY) * bounceFriction;
        p.oldX = p.x;
        p.oldY = p.y;
        p.x += velX;
        p.y += velY + gravity;
      }

      for (let loop = 0; loop < constraintIterations; loop++) {
        for (let i = 0; i < totalPoints - 1; i++) {
          const p1 = physicsPoints[i];
          const p2 = physicsPoints[i + 1];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const currentDist = Math.sqrt(dx * dx + dy * dy) || 0.001;
          const diff = segmentLen - currentDist;
          const errorPercent = (diff / currentDist) * 0.5;
          const offsetX = dx * errorPercent;
          const offsetY = dy * errorPercent;
          if (i === 0) {
            p2.x += offsetX * 2;
            p2.y += offsetY * 2;
          } else {
            p1.x -= offsetX;
            p1.y -= offsetY;
            p2.x += offsetX;
            p2.y += offsetY;
          }
        }
      }

      drawLanyard();
      rafId = requestAnimationFrame(updatePhysics);
    }

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      const lastPoint = physicsPoints[totalPoints - 1];
      grabOffsetX = e.clientX - lastPoint.x;
      grabOffsetY = e.clientY - lastPoint.y;
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    idCard.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("resize", calcAnchor);

    initPhysics();
    if (prefersReducedMotion) {
      drawLanyard();
    } else {
      updatePhysics();
    }

    return () => {
      cancelAnimationFrame(rafId);
      idCard.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("resize", calcAnchor);
    };
  }, []);

  return (
    <main className="info-page">
      <style dangerouslySetInnerHTML={{ __html: INFO_CSS }} />
      <div aria-hidden="true" className="wb-dot-grid pointer-events-none fixed inset-0 z-0" />
      <NavBar />

      <div className="info-container">
        <div className="content-left">
          <div className="status">
            <span className="h-2 w-2 rounded-full bg-[#22C55E]" aria-hidden="true" />
            <span>{status}</span>
          </div>

          <h1>
            <span className="title-top">{titleTop}</span>
            <span className="title-bottom">{titleBottom}</span>
          </h1>

          <div className="terminal-line">{typingLine}</div>

          <p className="description">
            {description.split("\n").map((line, idx) => (
              <span key={idx} className="mb-3 block">
                {line}
              </span>
            ))}
          </p>

          <div className="tags">
            {tags.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>

          {/* Mobile inline profile card (replaces fixed physics card on < 1024px) */}
          <div className="mb-6 flex items-center gap-4 border border-white/[0.08] bg-[#121215] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:hidden">
            <img
              src="/IMG/Profile.jpeg"
              alt="Trung Thanh Tran"
              className="h-16 w-16 rounded-md border border-white/[0.1] object-cover"
            />
            <div>
              <div className="text-sm font-bold text-[#F4F4F5]">{cardName}</div>
              <div className="mt-1 font-mono text-xs text-[#A1A1AA]">
                {cardTitle.replace("\n", " · ")}
              </div>
            </div>
          </div>

          <div className="explore-group">
            <Link to="/skills" className="explore-link">
              {explore1}
            </Link>
            <Link to="/project" className="explore-link">
              {explore2}
            </Link>
          </div>
        </div>

        <div className="content-right" id="rope-anchor-zone" />
      </div>

      <svg id="lanyard-svg" aria-hidden="true">
        <path id="lanyard-rope" fill="none" />
        <text className="lanyard-text-style" dy="3" dominantBaseline="central">
          <textPath href="#lanyard-rope">{LANYARD_TEXT}</textPath>
        </text>
        <circle id="lanyard-clip" r="11" />
      </svg>

      <div className="id-card" id="id-card">
        <div className="photo-box">
          <img src="/IMG/Profile.jpeg" alt="Trung Thanh Tran" draggable={false} />
        </div>
        <div className="card-info">
          <div className="card-name">{cardName}</div>
          <div className="card-title">
            {cardTitle.split("\n").map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
