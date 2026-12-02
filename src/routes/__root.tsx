import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { LangProvider } from "../lib/i18n";
import { SITE_URL } from "../lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090B] px-4 text-[#F4F4F5]">
      <div className="w-full max-w-md border border-white/[0.08] bg-[#121215] p-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E0461D] tabular-nums">
          ERR · 404
        </p>
        <h1 className="mt-3 text-5xl font-extrabold tracking-[-0.03em] text-[#F4F4F5] tabular-nums">
          404
        </h1>
        <h2 className="mt-3 text-lg font-semibold text-[#F4F4F5]">Page not found</h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="wb-press inline-flex items-center justify-center rounded-md bg-[#E0461D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#F05228]"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    const errObj = error instanceof Error ? error : new Error(String(error));
    reportLovableError(errObj, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#09090B] px-4 text-[#F4F4F5]">
      <div className="w-full max-w-md border border-white/[0.08] bg-[#121215] p-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E0461D]">
          RUNTIME FAULT
        </p>
        <h1 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#F4F4F5]">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Something went wrong while rendering this route. Retry or return to the index.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="wb-press inline-flex items-center justify-center rounded-md bg-[#E0461D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#F05228]"
          >
            Try again
          </button>
          <a
            href="/"
            className="wb-press inline-flex items-center justify-center rounded-md border border-white/[0.12] bg-[#18181C] px-4 py-2 text-sm font-medium text-[#F4F4F5] hover:border-white/25"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const OG_IMAGE_URL = `${SITE_URL}/og-preview.png`;

const SCHEMA_ORG_GRAPH = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Trung Thanh Tran",
      alternateName: ["Trần Trung Thành", "Tthanh2k6", "thanh81646"],
      jobTitle:
        "Full-stack Developer — Supabase/Postgres security, React Native apps, Python automation",
      url: `${SITE_URL}/`,
      image: OG_IMAGE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Ho Chi Minh City",
        addressCountry: "VN",
      },
      knowsAbout: [
        "Postgres Row Level Security (RLS) & Policy Review",
        "SECURITY DEFINER, Grant Checks & JWT Auth",
        "HMAC & Stripe Webhook Verification",
        "Cloudflare Workers & D1",
        "React 19, TypeScript, React Native (Expo) & Electron",
        "Python Asyncio & Playwright Browser Automation",
        "Claude Code, Codex CLI, Gemini CLI & MCP Servers",
        "n8n, Make & Structured LLM Outputs",
        "FastAPI, PHP & PostgreSQL / Supabase",
      ],
      sameAs: [
        "https://github.com/Tthanh2k6",
        "https://www.linkedin.com/in/trungthanhtran-dev/",
        "https://contra.com/trung_thanh_tran_7tjnw73h",
        "https://apify.com/thanh81646",
        "https://dev.to/tthanh2k6",
        "https://www.upwork.com/freelancers/trungthanhtrandev",
        "https://rapidapi.com/Tthanh2k6/api/b2b-website-email-phone-and-tech-stack-enricher",
        "https://trungthanh16.gumroad.com",
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#apify-actors`,
      name: "Public Apify Actors by Trung Thanh Tran",
      itemListElement: [
        {
          "@type": "SoftwareApplication",
          position: 1,
          name: "B2B Website Email, Phone, Social Links & Tech Stack Scraper",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Cloud Serverless (Apify & RapidAPI)",
          url: "https://apify.com/thanh81646/apify-b2b-lead-and-contact-enricher",
          author: { "@id": `${SITE_URL}/#person` },
          offers: { "@type": "Offer", price: "2.00", priceCurrency: "USD" },
        },
        {
          "@type": "SoftwareApplication",
          position: 2,
          name: "Shopify & WooCommerce Product Price, Stock & JSON-LD Monitor",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Cloud Serverless (Apify & RapidAPI)",
          url: "https://apify.com/thanh81646/apify-ecommerce-price-and-stock-monitor",
          author: { "@id": `${SITE_URL}/#person` },
          offers: { "@type": "Offer", price: "2.00", priceCurrency: "USD" },
        },
        {
          "@type": "SoftwareApplication",
          position: 3,
          name: "US Healthcare Clinic Contact, Schema & Chain Detector",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Cloud Serverless (Apify)",
          url: "https://apify.com/thanh81646/apify-us-healthcare-clinic-contact-enricher",
          author: { "@id": `${SITE_URL}/#person` },
          offers: { "@type": "Offer", price: "2.00", priceCurrency: "USD" },
        },
        {
          "@type": "SoftwareApplication",
          position: 4,
          name: "Malaysia KPKT TEDUH Property Developers & Housing Projects",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Cloud Serverless (Apify)",
          url: "https://apify.com/thanh81646/malaysia-kpkt-teduh-property-developer-scraper",
          author: { "@id": `${SITE_URL}/#person` },
          offers: { "@type": "Offer", price: "2.00", priceCurrency: "USD" },
        },
        {
          "@type": "SoftwareApplication",
          position: 5,
          name: "Multi-Stop Route, Geocoder & 2-Opt TSP Distance Optimizer",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Cloud Serverless (Apify & Python)",
          url: "https://apify.com/thanh81646/apify-multi-stop-route-and-distance-optimizer",
          author: { "@id": `${SITE_URL}/#person` },
          offers: { "@type": "Offer", price: "2.00", priceCurrency: "USD" },
        },
      ],
    },
  ],
});

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#09090B" },
      {
        title:
          "Trung Thanh Tran (Trần Trung Thành) — Full-stack Developer — Supabase/Postgres security, React Native apps, Python automation",
      },
      {
        name: "description",
        content:
          "Full-stack Developer — Supabase/Postgres security, React Native apps, Python automation. Full-time at Madalena since March 2026 (loyalty app on the App Store & Google Play, PHP API & e-commerce, Electron admin); creator of supabase-rls-check.",
      },
      { name: "author", content: "Trung Thanh Tran" },
      {
        name: "keywords",
        content:
          "Trung Thanh Tran, Trần Trung Thành, Full-stack Developer, Supabase RLS, Postgres Security, supabase-rls-check, React Native Expo, Cloudflare Workers D1, Python Automation, Playwright, MCP Server, FastAPI, PHP",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Trung Thanh Tran — Engineering Portfolio" },
      { property: "og:url", content: `${SITE_URL}/` },
      {
        property: "og:title",
        content:
          "Trung Thanh Tran — Full-stack Developer — Supabase/Postgres security, React Native apps, Python automation",
      },
      {
        property: "og:description",
        content:
          "Supabase/Postgres RLS security (supabase-rls-check) • React Native app on App Store & Google Play • Cloudflare Workers + D1 • Python automation.",
      },
      { property: "og:image", content: OG_IMAGE_URL },
      { property: "og:image:secure_url", content: OG_IMAGE_URL },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Trung Thanh Tran — Full-stack Developer — Supabase/Postgres security, React Native apps, Python automation",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Tthanh2k6" },
      { name: "twitter:creator", content: "@Tthanh2k6" },
      {
        name: "twitter:title",
        content:
          "Trung Thanh Tran — Full-stack Developer — Supabase/Postgres security, React Native apps, Python automation",
      },
      {
        name: "twitter:description",
        content:
          "Supabase/Postgres security (supabase-rls-check) • React Native apps on App Store & Google Play • Python automation.",
      },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Syne:wght@700;800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      {
        rel: "alternate",
        type: "text/plain",
        href: `${SITE_URL}/llms.txt`,
        title: "LLM Context Summary",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: SCHEMA_ORG_GRAPH }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const CONTENT_VERSION = "2026-12-03-1";
const VERSIONED_CONTENT_KEYS = [
  "project_list",
  "skills_keycaps",
  "skills_chart_data",
  "skills_title_to_chart",
  "skills_sub",
  "skills_title_1",
  "skills_title_2",
  "skills_typewriter",
  "skills_desc",
  "home_line_1",
  "home_line_2",
  "home_line_3",
  "info_status",
  "info_title_top",
  "info_title_bottom",
  "info_typing",
  "info_description",
  "info_tags",
  "info_explore_1",
  "info_explore_2",
  "info_card_name",
  "info_card_title",
  "contact_socials",
];

function useResetStaleContent() {
  useEffect(() => {
    try {
      if (localStorage.getItem("content_version") === CONTENT_VERSION) return;
      VERSIONED_CONTENT_KEYS.forEach((k) => localStorage.removeItem(k));
      localStorage.setItem("content_version", CONTENT_VERSION);
    } catch {
      // ignore private browsing storage restriction
    }
  }, []);
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useResetStaleContent();

  return (
    <QueryClientProvider client={queryClient}>
      <LangProvider>
        <Outlet />
      </LangProvider>
    </QueryClientProvider>
  );
}
