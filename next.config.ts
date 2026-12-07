import type { NextConfig } from "next";
import createBundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = createBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  // The old per-project pages named clients in their URLs. The case studies
  // now live on the home page, so those URLs point there.
  async redirects() {
    return [
      {
        source: "/projects/:slug",
        destination: "/#work",
        permanent: true,
      },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
