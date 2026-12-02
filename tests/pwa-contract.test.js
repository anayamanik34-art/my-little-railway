import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (name) => readFileSync(path.join(root, name), "utf8");

test("web app manifest declares an installable app", () => {
  const manifest = JSON.parse(read("manifest.webmanifest"));
  assert.equal(manifest.name, "My Little Railway");
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.start_url);
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    assert.ok(icon.src, "each icon needs a source path");
    assert.ok(icon.sizes, "each icon needs declared dimensions");
    assert.ok(existsSync(path.join(root, icon.src.replace(/^\.\//, ""))), `missing icon: ${icon.src}`);
  }
});

test("every local asset in the offline app shell exists", () => {
  const worker = read("service-worker.js");
  const shell = worker.match(/const APP_SHELL\s*=\s*\[([\s\S]*?)\]/);
  assert.ok(shell, "service worker must define its app shell");
  const paths = [...shell[1].matchAll(/["']([^"']+)["']/g)].map((match) => match[1]);
  assert.ok(paths.includes("./index.html"));
  assert.ok(paths.includes("./manifest.webmanifest"));
  for (const asset of paths) {
    if (asset.startsWith("./")) {
      assert.ok(existsSync(path.join(root, asset.slice(2))), `missing cached asset: ${asset}`);
    }
  }
});

test("the page links its manifest and registers the service worker", () => {
  const html = read("index.html");
  assert.match(html, /rel=["']manifest["'][^>]*href=["']\.\/manifest\.webmanifest["']/);
  assert.match(html, /navigator\.serviceWorker\.register\(["']\.\/service-worker\.js["']\)/);
});
