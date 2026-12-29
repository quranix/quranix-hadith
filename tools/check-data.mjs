// Validates hadith data with the same parsing rules as the Quranix app.
import { readFileSync } from "node:fs";

const BOOKS = { bukhari: [98, 0], muslim: [57, 0], abudawud: [43, 1], tirmidhi: [49, 1], nasai: [52, 1], ibnmajah: [38, 0] };
const errors = [];
let total = 0;

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

function parseRows(text) {
  const m = text.match(/hadiths\s*=\s*/);
  if (!m) throw new Error("hadiths declaration not found");
  const start = text.indexOf("[", m.index + m[0].length - 1);
  const rows = JSON.parse(text.slice(start, text.lastIndexOf("]") + 1));
  if (!Array.isArray(rows) || !rows.length || rows.length > 10000) throw new Error("bad hadith list");
  rows.forEach((row, i) => {
    const ar = row.ar ?? row.arabic;
    const bn = row.bn ?? row.text ?? row.translation;
    const ok = typeof ar === "string" && ar.length <= 30000 &&
      typeof bn === "string" && bn.trim() && bn.length <= 50000 &&
      (row.en === undefined || (typeof row.en === "string" && row.en.length <= 30000));
    if (!ok) throw new Error(`bad text in row ${i + 1}`);
  });
  return rows;
}

for (const [book, [chapters, first]] of Object.entries(BOOKS)) {
  const dir = `data/hadith/${book}`;
  let count = 0;
  let failed = false;
  for (let id = first; id < first + chapters; id++) {
    const file = `${dir}/chapter-${id}.js`;
    try {
      count += parseRows(read(file)).length;
    } catch (e) {
      failed = true;
      errors.push(`${file}: ${e.message}`);
    }
  }
  for (const name of ["meta.json", "chapters.json"]) {
    try {
      const data = JSON.parse(read(`${dir}/${name}`));
      if (name !== "meta.json") continue;
      if (data.chapters?.length !== chapters) errors.push(`${dir}/${name}: expected ${chapters} chapters`);
      if (!failed && data.totalHadith !== count) errors.push(`${book}: meta says ${data.totalHadith}, found ${count}`);
    } catch (e) {
      errors.push(`${dir}/${name}: ${e.message}`);
    }
  }
  total += count;
  console.log(`${book}: ${count}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${total} hadith`);
