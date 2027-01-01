import { defineConfig } from "tsup";

// Entry points import modules that are not entry points themselves, which the
// declaration build rejects while the tsconfig's `composite` is on.
// tsup 8 supplies baseUrl internally when it invokes the TypeScript 6 API.
const dts = {
  compilerOptions: { composite: false, ignoreDeprecations: "6.0" },
};

export default defineConfig([
  {
    dts,
    entry: [
      "src/index.ts",
      "src/dotenv.ts",
      "src/next.ts",
      "src/lint.ts",
      "src/adapters/vercel.ts",
      "src/adapters/railway.ts",
    ],
    format: ["esm", "cjs"],
    sourcemap: true,
  },
  {
    // The `envy` binary uses top-level await, so the CLI ships as ESM only.
    dts,
    entry: ["src/cli.ts", "src/bin.ts"],
    format: ["esm"],
    sourcemap: true,
  },
]);
