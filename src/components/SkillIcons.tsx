import type { ReactNode } from "react";

interface SkillIconProps {
  title: string;
  size?: number;
  active?: boolean;
}

/**
 * Uniform-stroke (1.6px) monochrome/duotone SVG skill badges.
 * Replaces jagged Photoroom cutout PNGs with crisp architectural marks.
 */
export function SkillIcon({ title, size = 22, active = false }: SkillIconProps): ReactNode {
  const key = title.toLowerCase();
  const accent = active ? "#E0461D" : "rgba(244,244,245,0.42)";
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (key === "security") {
    return (
      <svg {...common}>
        <path d="M12 2.5L4.5 5.5v6c0 5 3.3 8.8 7.5 10 4.2-1.2 7.5-5 7.5-10v-6L12 2.5z" />
        <path d="M9.2 12.2l2 2 3.8-4.2" stroke={accent} strokeWidth={1.9} />
      </svg>
    );
  }
  if (key === "ai agents") {
    return (
      <svg {...common}>
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="M9 11h.01M15 11h.01" stroke={accent} strokeWidth={2.4} />
        <path d="M9 14.5h6M12 3v3M8 18v2M16 18v2" />
      </svg>
    );
  }
  if (key === "mcp") {
    return (
      <svg {...common}>
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="6.5" r="2.5" />
        <circle cx="18" cy="17.5" r="2.5" />
        <path d="M8.3 10.9l7.4-3.3M8.3 13.1l7.4 3.3" stroke={accent} />
      </svg>
    );
  }
  if (key === "cloudflare") {
    return (
      <svg {...common}>
        <path d="M6.5 17.5h11a3.5 3.5 0 0 0 .5-6.96A5.5 5.5 0 0 0 7.3 9.2 3.8 3.8 0 0 0 6.5 17.5z" />
        <path d="M10 13.5l2-3 2 3" stroke={accent} />
      </svg>
    );
  }
  if (key === "python") {
    return (
      <svg {...common}>
        <path d="M8 8V6a2.5 2.5 0 0 1 2.5-2.5h3A2.5 2.5 0 0 1 16 6v4a2 2 0 0 1-2 2h-4a2 2 0 0 0-2 2v4a2.5 2.5 0 0 0 2.5 2.5h3A2.5 2.5 0 0 0 16 18v-2" />
        <circle cx="10.5" cy="6.5" r="0.8" fill={accent} stroke="none" />
        <circle cx="13.5" cy="17.5" r="0.8" fill={accent} stroke="none" />
      </svg>
    );
  }
  if (key === "playwright") {
    return (
      <svg {...common}>
        <rect x="3" y="4.5" width="18" height="15" rx="2" />
        <path d="M3 8.5h18" />
        <path d="M10 11.5l5 2.8-5 2.7v-5.5z" stroke={accent} />
      </svg>
    );
  }
  if (key === "fastapi") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M13 6.5L8.5 13h4l-1.5 4.5L15.5 11h-4L13 6.5z" stroke={accent} />
      </svg>
    );
  }
  if (key === "n8n") {
    return (
      <svg {...common}>
        <circle cx="5" cy="12" r="2" />
        <circle cx="12" cy="7" r="2" />
        <circle cx="12" cy="17" r="2" />
        <circle cx="19" cy="12" r="2" />
        <path d="M7 12h3l2-3M10 12l2 3M14 7l3 3.5M14 17l3-3.5" stroke={accent} />
      </svg>
    );
  }
  if (key === "openai api") {
    return (
      <svg {...common}>
        <polygon points="12 3 19.5 7.5 19.5 16.5 12 21 4.5 16.5 4.5 7.5" />
        <circle cx="12" cy="12" r="3" stroke={accent} />
      </svg>
    );
  }
  if (key === "typescript") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
        <path d="M7.5 9.5h5M10 9.5v6.5" />
        <path d="M16.5 10.2c-.5-.5-1.2-.7-1.9-.7-1 0-1.6.5-1.6 1.3 0 1.8 3.6 1 3.6 3.2 0 1.1-.8 1.9-2 1.9-.9 0-1.6-.3-2.1-.8" stroke={accent} />
      </svg>
    );
  }
  if (key === "react") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="1.4" fill={accent} stroke="none" />
      </svg>
    );
  }
  if (key === "expo") {
    return (
      <svg {...common}>
        <path d="M4.5 18.5L11.2 6.5a1 1 0 0 1 1.6 0l6.7 12" />
        <path d="M7.8 18.5L12 11.2l4.2 7.3" stroke={accent} />
      </svg>
    );
  }
  if (key === "php") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="12" rx="9.5" ry="5.5" />
        <path d="M7 14V10h1.8a1.2 1.2 0 0 1 0 2.4H7M11.5 10v4M11.5 12h2M13.5 10v4M16 14V10h1.8a1.2 1.2 0 0 1 0 2.4H16" stroke={accent} strokeWidth={1.3} />
      </svg>
    );
  }
  if (key === "mysql") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
        <path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" />
        <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" stroke={accent} />
      </svg>
    );
  }
  if (key === "supabase") {
    return (
      <svg {...common}>
        <path d="M13 3L5.5 13.5h6.5L11 21l7.5-10.5H12L13 3z" />
        <path d="M12 10.5h6.5L11 21" stroke={accent} />
      </svg>
    );
  }
  if (key === "javascript") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
        <path d="M10.5 9.5v5a1.5 1.5 0 0 1-3 0" />
        <path d="M16.5 10.2c-.4-.5-1.1-.7-1.7-.7-.9 0-1.5.5-1.5 1.2 0 1.7 3.3 1 3.3 3.1 0 1.1-.8 1.8-1.9 1.8-.8 0-1.5-.3-1.9-.8" stroke={accent} />
      </svg>
    );
  }
  if (key === "kotlin") {
    return (
      <svg {...common}>
        <path d="M5 4.5h14L12 12l7 7.5H5V4.5z" />
        <path d="M5 12.5l7-8" stroke={accent} />
      </svg>
    );
  }
  if (key === "android") {
    return (
      <svg {...common}>
        <path d="M5.5 14a6.5 6.5 0 0 1 13 0v1.5h-13V14z" />
        <path d="M8.5 8.5L6.8 6M15.5 8.5L17.2 6" stroke={accent} />
        <circle cx="9.5" cy="12" r="0.7" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="12" r="0.7" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key === "selenium") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M8 12.5l2.5 2.5 5.5-6" stroke={accent} />
      </svg>
    );
  }
  if (key === "three.js") {
    return (
      <svg {...common}>
        <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5" />
        <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke={accent} />
      </svg>
    );
  }
  if (key === "tensorflow") {
    return (
      <svg {...common}>
        <path d="M4.5 8.5L12 4.5l7.5 4v3L12 7.5v12l-3-1.6V9.2L4.5 11.5v-3z" />
        <path d="M12 12l4-2.2v2.8L12 14.8" stroke={accent} />
      </svg>
    );
  }
  if (key.includes("c++") || key === "c / c++") {
    return (
      <svg {...common}>
        <path d="M11 7.2A5.2 5.2 0 1 0 11 16.8" />
        <path d="M14 12h3M15.5 10.5v3M18.5 12h3M20 10.5v3" stroke={accent} />
      </svg>
    );
  }
  if (key === "java") {
    return (
      <svg {...common}>
        <path d="M6 10h10v4a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-4z" />
        <path d="M16 11h2a1.8 1.8 0 0 1 0 3.6h-2" />
        <path d="M9 6.5c.8-1 .8-2 0-3M13 6.5c.8-1 .8-2 0-3" stroke={accent} />
      </svg>
    );
  }
  if (key === "git") {
    return (
      <svg {...common}>
        <circle cx="7" cy="6.5" r="2" />
        <circle cx="7" cy="17.5" r="2" />
        <circle cx="17" cy="12" r="2" />
        <path d="M7 8.5v7M9 6.5c4 0 4 5.5 6 5.5" stroke={accent} />
      </svg>
    );
  }
  if (key === "github") {
    return (
      <svg {...common}>
        <path d="M9 19c-4 1.2-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    );
  }
  if (key === "vs code") {
    return (
      <svg {...common}>
        <path d="M16.5 3.5L20 5.3v13.4l-3.5 1.8-9.5-8.5 9.5-8.5z" />
        <path d="M4.5 8.5L16.5 18M4.5 15.5L16.5 6" stroke={accent} />
      </svg>
    );
  }
  if (key === "claude") {
    return (
      <svg {...common}>
        <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke={accent} />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (key === "gemini") {
    return (
      <svg {...common}>
        <path d="M12 3c1.2 4.8 4.2 7.8 9 9-4.8 1.2-7.8 4.2-9 9-1.2-4.8-4.2-7.8-9-9 4.8-1.2 7.8-4.2 9-9z" />
        <circle cx="12" cy="12" r="1.4" fill={accent} stroke="none" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9l6 6M15 9l-6 6" stroke={accent} />
    </svg>
  );
}
