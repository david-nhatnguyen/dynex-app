import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  outputFileTracingRoot: root,
  outputFileTracingIncludes: {
    "/": ["./site/index.html"],
    "/about": ["./site/about/index.html"],
    "/contact": ["./site/contact/index.html"],
    "/services": ["./site/services/index.html"],
    "/services/sourcing-qa": ["./site/services/sourcing-qa/index.html"],
    "/services/logistics": ["./site/services/logistics/index.html"],
    "/services/product-design": ["./site/services/product-design/index.html"],
    "/services/oem-odm": ["./site/services/oem-odm/index.html"],
    "/thank-you": ["./site/thank-you/index.html"],
    "/partner-network": ["./site/partner-network/index.html"],
  },
  outputFileTracingExcludes: {
    "/**": ["./site/cdn/**", "./site/images/**", "./site/fonts/**", "./site/js/**", "./site/scss/**", "./public/**"],
  },
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
