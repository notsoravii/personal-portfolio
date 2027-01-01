import type { NextConfig } from "next";

// GitHub Pages serves plain files from /personal-portfolio; the workflow sets BASE_PATH. Locally it is empty.
export default {
  output: "export",
  basePath: process.env.BASE_PATH || undefined,
  images: { unoptimized: true },
} satisfies NextConfig;
