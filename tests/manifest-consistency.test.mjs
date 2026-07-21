import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN = "downshift";

const marketplacePath = join(root, ".claude-plugin", "marketplace.json");
const pluginJsonPath = join(root, "plugins", PLUGIN, ".claude-plugin", "plugin.json");
const skillPath = join(root, "plugins", PLUGIN, "skills", PLUGIN, "SKILL.md");

test("marketplace.json exists at .claude-plugin/ (not repo root)", () => {
  assert.ok(existsSync(marketplacePath), "marketplace.json must live in .claude-plugin/");
});

test("plugin.json exists inside plugins/<name>/.claude-plugin/", () => {
  assert.ok(existsSync(pluginJsonPath), "plugin.json must live in plugins/<name>/.claude-plugin/");
});

test("SKILL.md exists at plugins/<name>/skills/<name>/", () => {
  assert.ok(existsSync(skillPath), "SKILL.md must live at plugins/<name>/skills/<name>/");
});

test("no stale SKILL.md at repo root", () => {
  assert.ok(!existsSync(join(root, "SKILL.md")), "root SKILL.md would go stale — remove it");
});

const marketplace = JSON.parse(readFileSync(marketplacePath, "utf8"));
const plugin = JSON.parse(readFileSync(pluginJsonPath, "utf8"));

test("marketplace source path is a ./plugins/ subdirectory", () => {
  const src = marketplace.plugins[0].source;
  assert.ok(src.startsWith("./plugins/"), `source must start with ./plugins/, got ${src}`);
  assert.notEqual(src, ".", "source must not be the repo root");
});

test("plugin name matches marketplace plugin entry (the install identifier)", () => {
  assert.equal(marketplace.plugins[0].name, plugin.name);
  assert.equal(plugin.name, PLUGIN);
});

test("marketplace name is owner-prefixed (differs from plugin name)", () => {
  assert.equal(marketplace.name, `wan-huiyan-${PLUGIN}`);
  assert.notEqual(marketplace.name, plugin.name);
});

test("versions agree across marketplace, plugin, and SKILL.md frontmatter", () => {
  const skill = readFileSync(skillPath, "utf8");
  const m = skill.match(/^version:\s*(.+)$/m);
  assert.ok(m, "SKILL.md must declare a version");
  const skillVersion = m[1].trim();
  assert.equal(plugin.version, skillVersion, "plugin.json vs SKILL.md version drift");
  assert.equal(marketplace.plugins[0].version, skillVersion, "marketplace vs SKILL.md version drift");
});

test("referenced ledger files exist", () => {
  const skill = readFileSync(skillPath, "utf8");
  const refs = [...skill.matchAll(/references\/(field-report-[0-9a-z-]+\.md)/g)].map((x) => x[1]);
  assert.ok(refs.length >= 2, "expected at least 2 field-report references");
  for (const r of new Set(refs)) {
    assert.ok(existsSync(join(dirname(skillPath), "references", r)), `missing referenced file: ${r}`);
  }
});
