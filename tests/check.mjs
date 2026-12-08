// Checks that checklist.json is well formed, SKILL.md agrees with it,
// and the skill's question list is up to date.
// Run: node tests/check.mjs
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const file = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const c = JSON.parse(readFileSync(file("checklist.json"), "utf8"));
const skill = readFileSync(file("plugins/before-you-build/skills/tech-consult/SKILL.md"), "utf8");

// Version and change log.
assert.equal(typeof c.checklistVersion, "number", "checklistVersion is a number");
const versions = c.changes.map((v) => v.version);
assert.equal(Math.max(...versions), c.checklistVersion, "the change log has an entry for the current version");
assert.equal(new Set(versions).size, versions.length, "each version appears once in the change log");

// Paths.
assert.deepEqual(Object.keys(c.paths).sort(), ["A", "B"], "paths are A and B");
const pathField = c.context.find((f) => f.id === "path");
assert.ok(pathField, "context asks for the path");
assert.deepEqual(pathField.options.map((o) => o.value).sort(), ["A", "B"], "the path is A or B, with no undecided");
assert.ok(c.pathRule, "there is a rule for skipped questions");

// Questions.
const ids = c.questions.map((q) => q.id);
assert.equal(new Set(ids).size, ids.length, "question ids are unique");
for (const q of c.questions) {
  assert.ok(q.question && q.explain, `${q.id} has a question and an explain prompt`);
  assert.ok(["plan", "owner", "infer"].includes(q.evidence), `${q.id} has a valid evidence type`);
  assert.ok(q.evidenceHint, `${q.id} has an evidence hint`);
  for (const p of q.notApplicableFor || []) {
    assert.ok(c.paths[p], `${q.id} skips a real path`);
    assert.ok(q.notApplicableReason, `${q.id} says why it is skipped`);
  }
}
for (const v of c.changes) {
  for (const id of v.changed) assert.ok(ids.includes(id), `change log names a real question: ${id}`);
  for (const id of v.removed || []) assert.ok(!ids.includes(id), `removed question ${id} is gone`);
}

// Data storage.
assert.deepEqual(c.storage.options.map((o) => o.value), ["none", "json-file", "database", "database-later"], "storage options are none, json-file, database, database-later");
for (const o of c.storage.options) assert.ok(o.label && o.when && o.build, `storage option ${o.value} is complete`);
assert.ok(c.storage.prompt && c.storage.rule, "storage has a prompt and a rule");
for (const o of c.storage.options) assert.ok(skill.includes(o.value), `SKILL.md template lists the "${o.value}" storage option`);

// Result rules. Order comes from the JSON. These four are named in SKILL.md, so they must exist.
const ruleIds = c.routing.map((r) => r.id);
assert.equal(new Set(ruleIds).size, ruleIds.length, "result ids are unique");
for (const r of c.routing) assert.ok(r.id && r.when && r.result, `result rule ${r.id} is complete`);
assert.deepEqual(ruleIds, ["schedule-check", "go-ahead"], "results are schedule-check and go-ahead, never incomplete");
const scheduleCheck = c.questions.filter((q) => q.scheduleCheck).map((q) => q.id);
assert.ok(scheduleCheck.length, "some questions ask to schedule a check with tech");
for (const id of scheduleCheck) assert.ok(c.routing[0].when.includes(id), `the schedule-check rule names ${id}`);
assert.match(c.routing[0].when, /Unsure/, "an Unsure schedule-check question gives schedule-check");
assert.match(c.routing[0].when, /unanswered/, "an unanswered schedule-check question gives schedule-check");
assert.ok(c.notesRule, "there is a rule for other Yes or Unsure answers");
assert.match(c.slackChannel, /^#/, "there is a shared Slack channel");
assert.match(c.draftRule, /unanswered/, "the draft rule covers unanswered questions");

// SKILL.md must not copy things that live in checklist.json, or they drift apart.
assert.doesNotMatch(skill, /checklistVersion: \d/, "SKILL.md does not hard-code the checklist version");
assert.doesNotMatch(skill, /Skip T\d/, "SKILL.md does not hard-code which questions are skipped");
for (const id of ruleIds) assert.ok(skill.includes(id), `SKILL.md template lists the "${id}" result`);

// Generated file is up to date.
execFileSync(process.execPath, [file("scripts/generate.mjs"), "--check"], { stdio: "inherit" });
// Every file a skill points to exists. This covers Markdown links and
// paths in backticks that start with ../ or references/, read from the skill's folder.
{
  const skillsDir = "plugins/before-you-build/skills";
  for (const name of readdirSync(file(skillsDir))) {
    const skillPath = `${skillsDir}/${name}/SKILL.md`;
    if (!existsSync(file(skillPath))) continue;
    const text = readFileSync(file(skillPath), "utf8");
    const targets = [
      ...[...text.matchAll(/\]\(((?:\.\.\/|\.\/|references\/)[^)#\s]+)\)/g)].map((m) => m[1]),
      ...[...text.matchAll(/`((?:\.\.\/|references\/)[^`\s]+)`/g)].map((m) => m[1]),
    ];
    for (const target of new Set(targets)) {
      assert.ok(existsSync(file(`${skillsDir}/${name}/${target}`)), `${name}: SKILL.md points to ${target}, which does not exist`);
    }
  }
  console.log("Skill links point to real files.");
}

// Codex manifests match the Claude ones.
const readJson = (p) => JSON.parse(readFileSync(file(p), "utf8"));
const claudeMarket = readJson(".claude-plugin/marketplace.json");
const codexMarket = readJson(".agents/plugins/marketplace.json");
const pluginNames = (m) => m.plugins.map((p) => p.name).sort();
assert.deepEqual(pluginNames(codexMarket), pluginNames(claudeMarket), "both marketplaces list the same plugins");
for (const p of codexMarket.plugins) {
  assert.equal(typeof p.source?.path, "string", `${p.name}: Codex marketplace source is an object with a path`);
  const pluginDir = p.source.path.replace(/^\.\//, "");
  const manifestPath = `${pluginDir}/.codex-plugin/plugin.json`;
  const manifest = readJson(manifestPath);
  assert.equal(manifest.name, p.name, `${p.name}: Codex manifest name matches`);
  assert.match(manifest.version ?? "", /^\d+\.\d+\.\d+$/, `${p.name}: Codex manifest has a version`);

  // If the plugin changed since origin/main (test cases aside), its Codex version
  // must go up, or Codex users never get the update. Untracked files count too.
  const git = (...args) => execFileSync("git", args, { cwd: file("."), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  let mainVersion;
  try {
    mainVersion = JSON.parse(git("show", `origin/main:${manifestPath}`)).version;
  } catch {
    console.warn(`WARNING: skipped the Codex version check for ${p.name}: origin/main or its Codex manifest is not available.`);
  }
  if (mainVersion) {
    const exclude = `:(exclude)${pluginDir}/**/evals/**`;
    const changed =
      git("diff", "--name-only", "origin/main", "--", pluginDir, exclude).trim() !== "" ||
      git("ls-files", "--others", "--exclude-standard", "--", pluginDir, exclude).trim() !== "";
    const parts = (v) => v.split(".").map(Number);
    const isHigher = (a, b) => {
      const [x, y] = [parts(a), parts(b)];
      for (let k = 0; k < 3; k++) if (x[k] !== y[k]) return x[k] > y[k];
      return false;
    };
    if (changed) {
      assert.ok(isHigher(manifest.version, mainVersion), `${p.name}: the plugin changed since main, so raise version in ${manifestPath} above ${mainVersion}`);
    }
  }
}
console.log("Codex manifests match.");

console.log("all checks passed");
