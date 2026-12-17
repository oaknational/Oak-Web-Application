/**
 * Copies MathJax's browser assets into public/mathjax (gitignored).
 *
 * The webpack build does this with CopyPlugin; Turbopack has no equivalent, so
 * `predev` runs this script instead.
 */
import { cpSync } from "node:fs";
import { join } from "node:path";

const root = join(__dirname, "../../..");

cpSync(join(root, "node_modules/mathjax/es5"), join(root, "public/mathjax"), {
  recursive: true,
});

console.log("Copied mathjax to public/mathjax");
