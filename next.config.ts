import type { NextConfig } from "next";

// English is served without a prefix ("/menu"); other languages keep theirs
// ("/pt/menu"). Internally every page lives under app/[lang].
const PAGES = "about|menu|gallery|events|reservations|contact";

const shared: NextConfig = { experimental: { globalNotFound: true } };

/** For hosts that run Next.js, such as Vercel, and for local development. */
const serverConfig: NextConfig = {
  ...shared,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        { source: `/:page(${PAGES})`, destination: "/en/:page" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

/**
 * For GitHub Pages (`npm run build:static`). scripts/finish-static.mjs then
 * moves the English pages to the root and creates the resized photos.
 */
const staticConfig: NextConfig = {
  ...shared,
  output: "export",
  basePath: process.env.BASE_PATH || undefined,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/static-image-loader.ts",
    deviceSizes: [640, 828, 1080, 1440, 1920, 2400],
    imageSizes: [128, 256, 384],
  },
};

export default process.env.STATIC_EXPORT ? staticConfig : serverConfig;
