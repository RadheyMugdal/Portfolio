import type { NextConfig } from "next";
import { withContentCollections } from "@content-collections/next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Tree-shake these barrel-heavy packages per import.
    optimizePackageImports: ["motion", "@tabler/icons-react", "react-icons", "date-fns"],
  },
};

export default withContentCollections(nextConfig);
