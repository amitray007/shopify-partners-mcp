import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

export default defineConfig({
  ...ultracite,
  // release-please writes these files; formatting them breaks on every release.
  ignorePatterns: [
    ...(ultracite.ignorePatterns ?? []),
    ".release-please-manifest.json",
    "CHANGELOG.md",
  ],
});
