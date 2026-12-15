import type { NextConfig } from "next";

// This app is served as a zone of ibii.dev: ibii.dev rewrites
// /figma-portfolio/* to this deployment, so every page and asset lives
// under that prefix.
const basePath = "/figma-portfolio";
const home = `https://ibii.dev${basePath}`;

const nextConfig: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  async rewrites() {
    // ibii.dev's proxy forwards a client-side navigation to this zone's front
    // page as /figma-portfolio.rsc, outside the basePath. Serve the page's RSC payload
    // instead of letting the redirect below send it to a 404 (which visitors
    // landed on, and which Vercel Analytics logged as "/figma-portfolio.rsc").
    return {
      beforeFiles: [
        {
          source: "/figma-portfolio.rsc",
          // Must be a full URL: Next.js only allows that outside the basePath.
          destination: "https://figma-portfolio-ten.vercel.app/figma-portfolio/index.rsc",
          basePath: false,
        },
      ],
    };
  },
  async redirects() {
    // Anything hit on the old vercel.app URL outside the prefix moves to
    // ibii.dev, so old links and backlinks pass their authority to the domain.
    return [
      { source: "/", destination: home, basePath: false, permanent: true },
      {
        source: "/:path((?!figma-portfolio(?:/|\\.rsc$|$)).+)",
        destination: `${home}/:path`,
        basePath: false,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
