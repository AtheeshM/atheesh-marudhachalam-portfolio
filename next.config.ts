
import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

const basePath = "/figma-portfolio";
const home = `https://ibii.dev${basePath}`;

const nextConfig: NextConfig = {
  basePath: isProduction ? basePath : "",

  env: {
    NEXT_PUBLIC_BASE_PATH: isProduction ? basePath : "",
  },

  async rewrites() {
    if (!isProduction) return [];

    return {
      beforeFiles: [
        {
          source: "/figma-portfolio.rsc",
          destination:
            "https://figma-portfolio-ten.vercel.app/figma-portfolio/index.rsc",
          basePath: false,
        },
      ],
    };
  },

  async redirects() {
    if (!isProduction) return [];

    return [
      {
        source: "/",
        destination: home,
        basePath: false,
        permanent: true,
      },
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
