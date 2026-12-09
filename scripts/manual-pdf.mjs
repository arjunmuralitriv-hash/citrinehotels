/**
 * The client's PDFs, each from its one Markdown source: node scripts/manual-pdf.mjs → docs/manual/Citrine-Website-Manual.pdf
 * (docs/sanity-manual.md); node scripts/manual-pdf.mjs handover → docs/audit/Citrine-Website-Handover.pdf (docs/HANDOVER.md). Set in the proposal's look (Newsreader, Source Serif 4, Outfit; white, grey,
 * ink, graphite). Pictures: a line "![Figure N: caption](manual/img/file.jpg)" (path relative to docs/) becomes a
 * captioned figure. Printed by the installed Chrome (CHROME=path to override).
 * Handles only the Markdown the manual uses: headings, paragraphs, lists, tables, quotes, bold, italic, code, links.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const docs = {
  manual: { src: "docs/sanity-manual.md", dir: "docs/manual", html: "manual", file: "Citrine-Website-Manual", name: "Website manual", sub: "How to change the words and photos of the website, publish them, and give people access", audience: "For the Citrine team · editors and administrators", foot: "<p>Written in ASD-STE100 Simplified Technical English:<br>short sentences, one instruction in each step.</p><p><b>Studio</b> citrinehotels.vercel.app/studio<br><b>Users</b> sanity.io/manage</p>" },
  handover: { src: "docs/HANDOVER.md", dir: "docs/audit", html: "handover", file: "Citrine-Website-Handover", name: "Website handover", sub: "Every test and how it passed, the scores and how they are worked out, and the steps to launch", audience: "For Citrine · the website administrator", foot: "<p>Scores are this audit's own rubric, set out in section 5,<br>so that each number can be worked out again.</p><p><b>Site</b> citrinehotels.vercel.app<br><b>Code</b> github.com/arjunmuralitriv-hash/citrinehotels</p>" },
};
const doc = docs[process.argv[2] ?? "manual"];
if (!doc) throw new Error(`unknown document: ${process.argv[2]} (${Object.keys(docs).join(", ")})`);
const md = readFileSync(doc.src, "utf8").replace(/\r\n/g, "\n");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) =>
  esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/(^|[^*])\*([^*]+)\*/g, "$1<i>$2</i>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, h) => `<a href="${h.endsWith(".md") ? "#" : h}">${t}</a>`);
const slug = (s) => s.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");

// split into blocks on blank lines, keeping list items and table rows together
const lines = md.split("\n");
const out = [];
const toc = [];
let i = 0;
const isList = (l) => /^(\d+\.|-) /.test(l);
while (i < lines.length) {
  const l = lines[i];
  if (!l.trim() || l.trim() === "---") { i++; continue; }
  const h = l.match(/^(#{1,4}) (.*)/);
  if (h) {
    const n = h[1].length, text = h[2];
    if (n === 1) { i++; continue; } // the cover carries the title
    if (n === 2 && text === "Contents") { while (i + 1 < lines.length && !lines[i + 1].startsWith("## ")) i++; i++; continue; }
    if (n === 2) toc.push(text);
    out.push(`<h${n} id="${slug(text)}"${n === 2 ? ' class="chapter"' : ""}>${inline(text)}</h${n}>`);
    i++; continue;
  }
  if (l.startsWith("|")) {
    const rows = [];
    while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
    const cells = (r) => r.slice(1, -1).split("|").map((c) => c.trim());
    const [head, , ...body] = rows;
    if (cells(head).every((c) => !c)) continue; // the metadata table: shown on the cover instead
    out.push(`<table><thead><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
    continue;
  }
  if (l.startsWith(">")) {
    const q = [];
    while (i < lines.length && lines[i].startsWith(">")) q.push(lines[i++].replace(/^> ?/, ""));
    const text = q.join(" ");
    const kind = (text.match(/^\*\*(CAUTION|WARNING|NOTE|TIP):\*\*/) || [])[1]?.toLowerCase() ?? "note";
    out.push(`<aside class="call call--${kind}">${inline(text)}</aside>`);
    continue;
  }
  const fig = l.match(/^!\[Figure (\d+): (.*)\]\((.*)\)$/);
  if (fig) {
    const file = resolve("docs", fig[3]);
    if (!existsSync(file)) throw new Error(`missing picture ${file}`);
    out.push(`<figure><img src="${pathToFileURL(file).href}" alt=""><figcaption><b>Figure ${fig[1]}</b> ${inline(fig[2])}</figcaption></figure>`);
    i++; continue;
  }
  if (isList(l)) {
    const ordered = /^\d+\./.test(l);
    const items = [];
    while (i < lines.length && (isList(lines[i]) || (/^ {2,}\S/.test(lines[i]) && items.length))) {
      if (isList(lines[i])) items.push(lines[i].replace(/^(\d+\.|-) /, ""));
      else items[items.length - 1] += "\n" + lines[i].trim();
      i++;
    }
    const li = (t) => {
      const [first, ...rest] = t.split("\n");
      const sub = rest.filter((r) => r.startsWith("- ")), more = rest.filter((r) => !r.startsWith("- "));
      return `<li>${inline([first, ...more].join(" "))}${sub.length ? `<ul>${sub.map((s) => `<li>${inline(s.slice(2))}</li>`).join("")}</ul>` : ""}</li>`;
    };
    out.push(ordered ? `<ol class="steps" style="counter-reset:s ${parseInt(l) - 1}">${items.map(li).join("")}</ol>` : `<ul>${items.map(li).join("")}</ul>`);
    continue;
  }
  const p = [];
  while (i < lines.length && lines[i].trim() && !/^(#|\||>|!\[|\d+\. |- )/.test(lines[i])) p.push(lines[i++]);
  out.push(`<p>${inline(p.join(" "))}</p>`);
}

const meta = Object.fromEntries([...md.matchAll(/^\| (Status|Last updated) \| (.*) \|$/gm)].map((m) => [m[1], m[2]]));
const dated = [meta.Status, meta["Last updated"] ?? md.match(/^Audited (\d+ \w+ \d{4})/m)?.[1]].filter(Boolean).join(" · ");
const logo = pathToFileURL(resolve("public/logo.png")).href;
const cover = pathToFileURL(resolve("docs/manual/img/cover.jpg")).href;
const coverImg = existsSync(new URL(cover)) ? cover : "";

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Citrine Hotels and Resorts · ${doc.name}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300;6..72,400&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=Outfit:wght@400;500;600&display=swap">
<style>
:root{--band:#f5f5f7;--stone:#e8e8ed;--ink:#1d1d1f;--ink-2:#424245;--muted:#6e6e73;--line:#d2d2d7;--line-soft:#e5e5ea;
--display:"Newsreader",Georgia,serif;--read:"Source Serif 4",Georgia,serif;--ui:"Outfit","Segoe UI",sans-serif}
@page{size:A4;margin:18mm 18mm 20mm;
 @bottom-left{content:"Citrine Hotels and Resorts · ${doc.name}";font:400 8pt var(--ui);color:#6e6e73}
 @bottom-right{content:"Page " counter(page) " of " counter(pages);font:400 8pt var(--ui);color:#6e6e73}}
@page cover{margin:14mm;@bottom-left{content:none}@bottom-right{content:none}}
*{box-sizing:border-box}
body{margin:0;color:var(--ink);font:400 10.5pt/1.55 var(--read);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cover{page:cover;height:269mm;display:flex;flex-direction:column;gap:7mm;break-after:page}
.cover .top{display:flex;justify-content:space-between;font:400 8pt var(--ui);color:var(--muted)}
.cover .logo{width:62mm}
.cover .title{font:300 30pt/1.05 var(--display);margin:0}
.cover .sub{font:300 15pt/1.3 var(--display);color:var(--ink-2);margin:0}
.cover .photo{flex:1;border-radius:6mm;background:var(--band) center/cover no-repeat ${coverImg ? `url("${coverImg}")` : ""}}
.cover .foot{display:flex;justify-content:space-between;align-items:end;gap:10mm}
.cover .foot p{margin:0;font:400 9pt/1.5 var(--ui);color:var(--muted)}
.cover .foot b{color:var(--ink);font-weight:500}
.toc{break-after:page}
.toc h2{font:300 26pt/1.05 var(--display);margin:0 0 8mm}
.toc ol{list-style:none;margin:0;padding:0;border-top:1px solid var(--line);counter-reset:t}
.toc li{counter-increment:t;display:flex;gap:6mm;padding:3.2mm 0;border-bottom:1px solid var(--line-soft);font:400 11pt var(--ui)}
.toc li::before{content:counter(t);width:8mm;color:var(--muted)}
.toc a{color:var(--ink);text-decoration:none}
h2,h3,h4{font-family:var(--display);font-weight:300;letter-spacing:-.01em;break-after:avoid;margin:0}
h2.chapter{break-before:page;font-size:26pt;line-height:1.05;margin-bottom:7mm;padding-bottom:5mm;border-bottom:1px solid var(--line)}
main>p+h2.chapter{break-before:auto;margin-top:8mm} /* an intro before the first chapter shares its page */
h3{font-size:15pt;font-weight:400;margin:8mm 0 3mm}
h4{font:500 11pt var(--ui);margin:6mm 0 2mm}
p{margin:0 0 3mm}
a{color:var(--ink)}
code{font:400 9pt ui-monospace,Consolas,monospace;background:var(--band);padding:.3mm 1.2mm;border-radius:1.5mm}
b{font-weight:600}
table{width:100%;border-collapse:collapse;margin:3mm 0 5mm;font:400 9.2pt/1.45 var(--ui);break-inside:auto}
tr{break-inside:avoid}
th{text-align:left;font-weight:500;color:var(--muted);padding:2.2mm 3mm 2.2mm 0;border-bottom:1px solid var(--line)}
td{padding:2.4mm 3mm 2.4mm 0;border-bottom:1px solid var(--line-soft);vertical-align:top}
td:first-child{font-weight:500}
ol.steps{list-style:none;counter-reset:s;margin:3mm 0 5mm;padding:0}
ol.steps>li{counter-increment:s;position:relative;padding:1.6mm 0 1.6mm 10mm;break-inside:avoid}
ol.steps>li::before{content:counter(s);position:absolute;left:0;top:1.2mm;width:6.4mm;height:6.4mm;border-radius:50%;background:linear-gradient(#3a3a3c,#1d1d1f);color:#fff;font:500 8.5pt/6.4mm var(--ui);text-align:center}
ul{margin:2mm 0 4mm;padding-left:5mm}ul li{margin:1mm 0}
.call{margin:4mm 0;padding:3.5mm 4.5mm;border-radius:3mm;background:var(--band);font:400 9.6pt/1.5 var(--ui);break-inside:avoid}
.call--caution{background:#fff;border:1px solid var(--line);border-left:1.2mm solid #1d1d1f}
.call--warning{background:linear-gradient(135deg,#2c2c2e,#111113);color:#fff}
.call--warning b{color:#fff}
figure{margin:5mm 0;break-inside:avoid}
figure img{width:100%;border-radius:3mm;border:1px solid var(--line-soft);display:block}
figcaption{font:400 8.5pt/1.4 var(--ui);color:var(--muted);margin-top:2mm}
figcaption b{color:var(--ink);font-weight:500;margin-right:1.5mm}
</style></head><body>
<section class="cover">
  <div class="top"><span>${doc.audience}</span><span>${esc(dated)}</span></div>
  <img class="logo" src="${logo}" alt="Citrine Hotels and Resorts">
  <h1 class="title">${doc.name}</h1>
  <p class="sub">${doc.sub}</p>
  <div class="photo"></div>
  <div class="foot">${doc.foot}</div>
</section>
<section class="toc"><h2>Contents</h2><ol>${toc.map((t) => `<li><a href="#${slug(t)}">${inline(t.replace(/^\d+\.\s*/, ""))}</a></li>`).join("")}</ol></section>
<main>${out.join("\n")}</main></body></html>`;

const htmlPath = `${doc.dir}/${doc.html}.html`;
writeFileSync(htmlPath, html);
const chrome = process.env.CHROME ?? ["C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find(existsSync);
if (!chrome) throw new Error("Chrome not found: set CHROME to its path");
const pdf = resolve(`${doc.dir}/${doc.file}.pdf`);
execFileSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=15000", `--print-to-pdf=${pdf}`, pathToFileURL(resolve(htmlPath)).href], { stdio: "ignore" });
console.log(`${pdf}`);
