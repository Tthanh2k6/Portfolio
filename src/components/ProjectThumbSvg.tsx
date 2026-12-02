interface ProjectThumbSvgProps {
  id: string;
  shortName: string;
  category: string;
}

/**
 * Bespoke inline SVG architectural blueprint thumbnail for projects without
 * local screenshots or when an image fails to load. Zero placehold.co usage.
 */
export function ProjectThumbSvg({ id, shortName, category }: ProjectThumbSvgProps) {
  const key = (id || "").toLowerCase();

  let schematic: React.ReactNode;
  if (key.includes("discord")) {
    schematic = (
      <g stroke="rgba(244,244,245,0.22)" strokeWidth="1.2" fill="none">
        <rect x="46" y="42" width="120" height="46" rx="4" fill="#18181C" />
        <text x="60" y="62" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace" stroke="none">
          WEBHOOK · STRIPE/WHOP
        </text>
        <text x="60" y="77" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace" stroke="none">
          HMAC-SHA256 OK
        </text>
        <path d="M166 65 H232" stroke="#E0461D" strokeWidth="1.5" strokeDasharray="4 3" />
        <circle cx="232" cy="65" r="3.5" fill="#E0461D" stroke="none" />
        <rect x="236" y="34" width="142" height="62" rx="4" fill="#18181C" stroke="rgba(224,70,29,0.45)" />
        <text x="250" y="56" fill="#E0461D" fontSize="9" fontFamily="JetBrains Mono, monospace" stroke="none">
          DISCORD ROLE SYNC
        </text>
        <text x="250" y="73" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono, monospace" stroke="none">
          GRANT / REVOKE
        </text>
        <text x="250" y="87" fill="#71717A" fontSize="9" fontFamily="JetBrains Mono, monospace" stroke="none">
          node:sqlite · 57 tests
        </text>
      </g>
    );
  } else if (key.includes("nail") || key.includes("booking")) {
    schematic = (
      <g stroke="rgba(244,244,245,0.22)" strokeWidth="1.2" fill="none">
        <rect x="46" y="34" width="150" height="72" rx="4" fill="#18181C" />
        <text x="58" y="54" fill="#E0461D" fontSize="9" fontFamily="JetBrains Mono, monospace" stroke="none">
          SLOTS · 3 OPEN
        </text>
        <rect x="58" y="64" width="40" height="16" rx="2" fill="rgba(224,70,29,0.18)" stroke="#E0461D" />
        <rect x="104" y="64" width="40" height="16" rx="2" />
        <rect x="150" y="64" width="36" height="16" rx="2" />
        <text x="64" y="75" fill="#F4F4F5" fontSize="8.5" fontFamily="JetBrains Mono, monospace" stroke="none">
          10:30
        </text>
        <text x="110" y="75" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace" stroke="none">
          13:00
        </text>
        <text x="155" y="75" fill="#A1A1AA" fontSize="8.5" fontFamily="JetBrains Mono, monospace" stroke="none">
          15:15
        </text>
        <path d="M196 70 H238" stroke="#E0461D" strokeWidth="1.5" />
        <rect x="238" y="42" width="136" height="56" rx="4" fill="#18181C" />
        <text x="252" y="63" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace" stroke="none">
          CONFIRM SUMMARY
        </text>
        <text x="252" y="81" fill="#F4F4F5" fontSize="10.5" fontFamily="JetBrains Mono, monospace" stroke="none">
          VI / EN AGENT
        </text>
      </g>
    );
  } else if (key.includes("ocr") || key.includes("fuel")) {
    schematic = (
      <g stroke="rgba(244,244,245,0.22)" strokeWidth="1.2" fill="none">
        <rect x="46" y="34" width="112" height="74" rx="4" fill="#18181C" />
        <line x1="60" y1="52" x2="140" y2="52" stroke="rgba(244,244,245,0.3)" />
        <line x1="60" y1="66" x2="128" y2="66" stroke="rgba(244,244,245,0.2)" />
        <line x1="60" y1="80" x2="144" y2="80" stroke="#E0461D" strokeWidth="1.6" />
        <line x1="60" y1="94" x2="112" y2="94" stroke="rgba(244,244,245,0.2)" />
        <path d="M158 71 H212" stroke="#E0461D" strokeWidth="1.5" strokeDasharray="4 3" />
        <rect x="212" y="34" width="166" height="74" rx="4" fill="#18181C" stroke="rgba(224,70,29,0.4)" />
        <text x="226" y="55" fill="#E0461D" fontSize="9" fontFamily="JetBrains Mono, monospace" stroke="none">
          PADDLEOCR -&gt; XLSX
        </text>
        <text x="226" y="74" fill="#F4F4F5" fontSize="10.5" fontFamily="JetBrains Mono, monospace" stroke="none">
          L × PRICE == TOTAL
        </text>
        <text x="226" y="92" fill="#A1A1AA" fontSize="9" fontFamily="JetBrains Mono, monospace" stroke="none">
          OFFLINE · FLAG DIFF
        </text>
      </g>
    );
  } else {
    schematic = (
      <g stroke="rgba(244,244,245,0.16)" strokeWidth="1" fill="none">
        <rect x="52" y="38" width="128" height="66" rx="3" fill="#18181C" />
        <rect x="218" y="38" width="150" height="66" rx="3" fill="#18181C" stroke="rgba(224,70,29,0.4)" />
        <path d="M180 71 H218" stroke="#E0461D" strokeWidth="1.5" />
        <circle cx="180" cy="71" r="2.5" fill="#F4F4F5" stroke="none" />
        <circle cx="218" cy="71" r="2.5" fill="#E0461D" stroke="none" />
        <line x1="68" y1="58" x2="160" y2="58" stroke="rgba(244,244,245,0.28)" />
        <line x1="68" y1="74" x2="140" y2="74" stroke="rgba(244,244,245,0.16)" />
        <line x1="234" y1="58" x2="348" y2="58" stroke="#E0461D" strokeOpacity="0.8" />
        <line x1="234" y1="74" x2="320" y2="74" stroke="rgba(244,244,245,0.22)" />
      </g>
    );
  }

  return (
    <svg
      viewBox="0 0 420 236"
      role="img"
      aria-label={shortName}
      className="h-full w-full block"
      style={{ background: "#0E0E11" }}
    >
      <defs>
        <pattern id={`grid-${key.replace(/[^a-z0-9]/g, "")}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="420" height="236" fill={`url(#grid-${key.replace(/[^a-z0-9]/g, "")})`} />
      <rect x="14" y="14" width="392" height="208" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

      {schematic}

      <line x1="14" y1="148" x2="406" y2="148" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      <rect x="28" y="164" width="6" height="6" fill="#E0461D" />
      <text
        x="42"
        y="170"
        fill="#A1A1AA"
        fontSize="9.5"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.2"
      >
        {(category || "SYSTEM").slice(0, 38)}
      </text>
      <text
        x="28"
        y="198"
        fill="#F4F4F5"
        fontSize="16"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
      >
        {(shortName || id).slice(0, 34)}
      </text>
    </svg>
  );
}
