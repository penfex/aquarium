#!/usr/bin/env node
/**
 * 用 acorn 解析 vendor/js，抽出所有用户可见文案，生成 i18n 词表骨架。
 *
 * 输出 src/i18n/raw-extract.json
 *   [{ key, ja, en, kind, sites: [{ file, start, end, raw }] }]
 *
 * key 规则：
 *   names.<id>            原站里所有「带 id 的名字」：鱼、虾、石头、水草、动作、物件、场景
 *   <module>.<en-slug>    普通 UI 文案（原文里本来就带英文的，用英文做 key）
 *   <module>.t<行号>      只有日文、暂未命名 → 由译者用 src/i18n/key-overrides.json 改成好名字
 */
import fs from "node:fs";
import path from "node:path";
import { parse } from "acorn";
import * as walk from "acorn-walk";

const VENDOR = "vendor/js";
const ORIGIN = "_origin";
const OUT = "src/i18n/raw-extract.json";

const CJK = /[\u3040-\u30ff\u4e00-\u9fff]/;
const entries = new Map(); // key -> entry
const seenSites = new Set(); // 已收录的字面量（避免同一个词被重复收录成两条）

function slug(text) {
  return (text || "")
    .toLowerCase()
    .replace(/&[a-z]+;/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function addEntry(key, ja, en, kind, site) {
  const siteId = `${site.file}:${site.start}`;
  if (seenSites.has(siteId)) return;
  seenSites.add(siteId);
  const cur = entries.get(key);
  if (cur) {
    if (!cur.en && en) cur.en = en;
    if (!cur.ja && ja) cur.ja = ja;
    cur.sites.push(site);
    return;
  }
  entries.set(key, { key, ja: ja || "", en: en || "", kind, sites: [site] });
}

/** 字符串节点取值（Literal 或无可变部分的 TemplateLiteral） */
function literalOf(node) {
  if (!node) return null;
  if (node.type === "Literal" && typeof node.value === "string") {
    return { text: node.value, start: node.start, end: node.end };
  }
  if (node.type === "TemplateLiteral" && node.expressions.length === 0) {
    return { text: node.quasis[0].value.cooked, start: node.start, end: node.end };
  }
  return null;
}

function propName(prop) {
  if (!prop || prop.type !== "Property" || prop.computed) return null;
  if (prop.key.type === "Identifier") return prop.key.name;
  if (prop.key.type === "Literal") return String(prop.key.value);
  return null;
}

/** 在一个 ObjectExpression 里找同名属性 */
function prop(objNode, name) {
  if (!objNode || objNode.type !== "ObjectExpression") return null;
  return objNode.properties.find((p) => propName(p) === name) || null;
}

const files = fs.readdirSync(VENDOR).filter((f) => f.endsWith(".js"));

for (const file of files) {
  const src = fs.readFileSync(path.join(VENDOR, file), "utf8");
  const module = file.replace(/\.js$/, "").replace(/^entry-/, "");
  const ast = parse(src, { ecmaVersion: "latest", sourceType: "module", locations: true });
  const covered = new Set(); // 已被成对收录的节点（第一趟）

  // 第一趟：把 { ja, en } / { name, en } / label: [ja, en] 这类成对的名字收进来
  walk.simple(ast, {
    ObjectExpression(node, _state, ancestors) {
      const idProp = prop(node, "id");
      const speciesProp = prop(node, "species");
      const keyProp = prop(node, "key");
      const idNode =
        literalOf(idProp?.value) || literalOf(speciesProp?.value) || literalOf(keyProp?.value);
      const id = idNode?.text;

      const jaNode = literalOf(prop(node, "ja")?.value);
      const enNode = literalOf(prop(node, "en")?.value);
      const nameNode = literalOf(prop(node, "name")?.value);
      const labelProp = prop(node, "label");

      // { ja, en } / { name, en } / { ja: [...], } 形态
      const jaText = jaNode?.text ?? (nameNode && CJK.test(nameNode.text) ? nameNode.text : null);
      if (jaText && CJK.test(jaText)) {
        const name = id ? `names.${id}` : `${module}.${slug(enNode?.text) || "t"}`;
        const site = { file, start: (jaNode ?? nameNode).start, end: (jaNode ?? nameNode).end, raw: src.slice((jaNode ?? nameNode).start, (jaNode ?? nameNode).end) };
        addEntry(name, jaText, enNode?.text || "", "named", site);
        if (jaNode) covered.add(jaNode.start);
        if (nameNode) covered.add(nameNode.start);
      }

      // label: [`日本語`, `English`]
      const label = literalOf(labelProp?.value);
      if (label && CJK.test(label.text)) {
        addEntry(
          id ? `names.${id}` : `${module}.${slug(label.text) || "label"}`,
          label.text,
          "",
          "label",
          { file, start: label.start, end: label.end, raw: src.slice(label.start, label.end) },
        );
        covered.add(label.start);
      }
      if (labelProp?.value?.type === "ArrayExpression") {
        const [a, b] = labelProp.value.elements;
        const la = literalOf(a);
        const lb = literalOf(b);
        if (la && CJK.test(la.text)) {
          addEntry(
            id ? `names.${id}` : `${module}.${slug(lb?.text) || "label"}`,
            la.text,
            lb?.text || "",
            "label",
            { file, start: la.start, end: la.end, raw: src.slice(la.start, la.end) },
          );
          covered.add(la.start);
        }
      }

      // reskin.from / reskin.to 之类的 ids 不用管
    },
  });

  // 第二趟：剩下的散装文案（跳过第一趟已经收过的）
  walk.simple(ast, {
    Literal(node) {
      collectLoose(node);
    },
    TemplateLiteral(node) {
      if (node.expressions.length === 0) collectLoose(node);
    },
  });

  function collectLoose(node) {
    const lit = literalOf(node);
    if (!lit || !CJK.test(lit.text)) return;
    if (covered.has(lit.start)) return;
    const text = lit.text;
    // 跳过 CSS / 标记片段
    if (/[{};]/.test(text) && /[:;{}]/.test(text) && text.length > 24) return;
    if (/\b(px|rgba|font-family|display|position)\b/.test(text)) return;

    // 跳过 console 调试日志
    const lineStart = src.lastIndexOf("\n", node.start) + 1;
    const lineText = src.slice(lineStart, node.end);
    if (/console\.(log|info|warn|error|debug)/.test(lineText)) return;

    // 双语：`日本語<small>English</small>`
    const dual = text.match(/^([^<]+)<small>([^<]+)<\/small>$/);
    const line = src.slice(0, node.start).split("\n").length;
    const key = dual
      ? `${module}.${slug(dual[2]) || `t${line}`}`
      : `${module}.t${line}`;
    addEntry(key, dual ? dual[1].trim() : text, dual ? dual[2].trim() : "", dual ? "dual" : "text", {
      file,
      start: lit.start,
      end: lit.end,
      raw: src.slice(lit.start, lit.end),
    });
  }
}

/* kit/manifest.json 里的名字（有些 id 只在清单里出现） */
const manifest = JSON.parse(fs.readFileSync(path.join(ORIGIN, "kit/manifest.json"), "utf8"));
for (const [id, item] of Object.entries(manifest.items)) {
  const n = item.name || {};
  const key = `names.${id}`;
  const cur = entries.get(key);
  if (cur) {
    if (!cur.en && n.en) cur.en = n.en;
    if (!cur.ja && n.ja) cur.ja = n.ja;
    continue;
  }
  entries.set(key, { key, ja: n.ja || "", en: n.en || "", kind: "named", sites: [], from: "kit/manifest.json" });
}

const out = [...entries.values()].sort((a, b) => a.key.localeCompare(b.key));
fs.mkdirSync("src/i18n", { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out, null, 2));

const named = out.filter((e) => e.key.startsWith("names.")).length;
const text = out.filter((e) => !e.key.startsWith("names."));
const noEn = text.filter((e) => !e.en);
console.log(`共 ${out.length} 条：names.* ${named} 条，UI 文案 ${text.length} 条（其中缺英文 ${noEn.length} 条）`);
console.log(`→ ${OUT}`);
