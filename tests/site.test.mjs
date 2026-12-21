// Pemeriksaan konsistensi situs statis: tautan lokal, anchor, tombol salin,
// dan daftar formula Homebrew dibandingkan dengan tools.json di homebrew-tap.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const site = join(root, "site");
const tapDir = resolve(root, process.env.TAP_DIR ?? "../homebrew-tap");

const htmlFiles = (function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith(".html") ? [path] : [];
  });
})(site);

// &amp; terakhir, agar "&amp;lt;" menjadi "&lt;" (teks), bukan "<".
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const index = readFileSync(join(site, "index.html"), "utf8");

test("every local href/src points to an existing file", () => {
  const missing = [];
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    for (const [, ref] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|mailto:|#)/.test(ref)) continue;
      const path = resolve(dirname(file), ref.split("#")[0]);
      const target = ref.endsWith("/") || existsSync(path) && statSync(path).isDirectory() ? join(path, "index.html") : path;
      if (!existsSync(target)) missing.push(`${relative(root, file)} -> ${ref}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("every in-page and cross-page anchor has a matching id", () => {
  const broken = [];
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    for (const [, ref] of html.matchAll(/\shref="([^"]*#[^"]+)"/g)) {
      if (/^https?:/.test(ref)) continue;
      const [path, anchor] = ref.split("#");
      const targetFile = path ? join(resolve(dirname(file), path), path.endsWith("/") ? "index.html" : "") : file;
      if (!ids(readFileSync(targetFile, "utf8")).has(anchor)) broken.push(`${relative(root, file)} -> ${ref}`);
    }
  }
  assert.deepEqual(broken, []);
});

test("copy buttons copy exactly the command that is shown", () => {
  const pairs = [...index.matchAll(/<code>(?:<span class="p">\$<\/span>\s*)?([^<]+)<\/code>\s*<button[^>]*data-copy="([^"]+)"/g)];
  assert.ok(pairs.length >= 5, "expected several install commands with copy buttons");
  for (const [, shown, copied] of pairs) assert.equal(decode(copied), decode(shown).trim());
});

test("each tool linked from the intro has its own section", () => {
  const sections = ids(index);
  for (const tool of ["jaga", "leakboy", "envboy", "sensor", "gh-spruce", "netboy", "cekdulu"]) {
    assert.ok(sections.has(tool), `missing section #${tool}`);
  }
});

test("every brew formula on the site exists in homebrew-tap", { skip: !existsSync(join(tapDir, "tools.json")) && `homebrew-tap not found at ${tapDir}` }, () => {
  const tap = JSON.parse(readFileSync(join(tapDir, "tools.json"), "utf8")).map((t) => t.name);
  const onSite = new Set([...index.matchAll(/brew install emil-02\/tap\/([\w-]+)/g)].map((m) => m[1]));
  assert.ok(onSite.size >= 5, "expected several brew install commands");
  for (const name of onSite) assert.ok(tap.includes(name), `brew install emil-02/tap/${name} has no formula in the tap`);

  const bulk = index.match(/brew tap emil-02\/tap &amp;&amp; brew install ([^<]+)</);
  assert.ok(bulk, "bulk install hint not found");
  for (const name of bulk[1].trim().split(/\s+/)) {
    assert.ok(tap.includes(name), `${name} in the bulk install hint has no formula in the tap`);
  }
});
