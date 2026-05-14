const path = require("path");
const fs = require("fs");
const resolve = require("@rollup/plugin-node-resolve").default;
const commonjs = require("@rollup/plugin-commonjs");

const root = path.resolve(__dirname, "");
const outDir = path.resolve(root, "dist");

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    ensureDir(dest);
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    ensureDir(path.dirname(dest));
    fs.copyFileSync(src, dest);
  }
}

function copyStaticFiles() {
  return {
    name: "copy-static-files",
    buildStart() {
      ensureDir(outDir);
      copyRecursive(
        path.resolve(root, "index.html"),
        path.resolve(outDir, "index.html"),
      );
      copyRecursive(
        path.resolve(root, "styles.css"),
        path.resolve(outDir, "styles.css"),
      );
      copyRecursive(
        path.resolve(root, "assets"),
        path.resolve(outDir, "assets"),
      );
    },
  };
}

module.exports = {
  input: path.resolve(root, "index.js"),
  output: {
    file: path.resolve(outDir, "index.js"),
    format: "es",
    sourcemap: true,
  },
  plugins: [resolve({ browser: true }), commonjs(), copyStaticFiles()],
};
