import fs from "node:fs/promises";
import path from "node:path";

const csvPath = process.argv[2];
const outputPath = process.argv[3] ?? ".cache/gear-images.json";
if (!csvPath) throw new Error("CSV path is required");

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(field); field = ""; }
    else if (ch === "\n") { row.push(field.replace(/\r$/, "")); rows.push(row); row = []; field = ""; }
    else field += ch;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  const headers = rows.shift().map((header) => header.replace(/^\uFEFF/, ""));
  return rows.filter((r) => r.some(Boolean)).map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i] ?? ""])));
}

const queryMap = {
  "텐트": "camping tents outdoors", "타프/차양": "camping tarp awning outdoors", "텐트 액세서리": "tent camping equipment",
  "매트": "camping sleeping mat", "침구": "camping bedding blanket", "침낭": "camping sleeping bag",
  "의자": "camping chair outdoors", "테이블": "camping table outdoors", "기타": "camping outdoor equipment",
  "버너/연료": "camping stove fuel", "세척/커피": "camping coffee washing", "식기": "camping tableware cookware", "조리도구": "camping cooking tools",
  "보냉/보관": "camping cooler food storage", "수분/정수": "camping water bottle filter",
  "랜턴/조명": "camping lantern lighting", "액세서리": "camping lantern accessories",
  "화로": "campfire fire pit", "난방": "camping heater winter",
  "수납": "camping storage box", "정리": "camping organizer",
  "배낭": "hiking backpack outdoors", "운반": "camping gear transport cart",
  "응급/비상": "camping first aid emergency", "화재/가스": "camping fire safety gas", "야생동물": "camping wildlife safety",
  "위생": "camping hygiene outdoors", "화장실": "camping portable toilet",
  "전원": "camping portable power", "가전": "camping outdoor electronics", "통신/항법": "camping radio navigation",
  "공구": "camping outdoor tools", "수선": "camping repair kit",
  "보온": "winter camping warm gear", "자외선/우천": "camping rain sun protection", "해충": "camping insect protection",
  "차박": "car camping equipment", "RV": "recreational vehicle camping",
  "반려견": "dog camping outdoors", "놀이/휴식": "camping recreation hammock",
  "항법": "hiking compass navigation"
};

const categoryMap = {
  "주거/쉘터": "camping tent shelter", "수면/침구": "camping sleep gear", "가구": "camping furniture",
  "주방/조리": "camping kitchen", "식품보관/수분": "camping food water", "조명": "camping lantern",
  "화기/난방": "campfire winter camping", "수납/정리": "camping storage", "배낭/운반": "hiking backpack camping cart",
  "안전/응급": "camping safety first aid", "위생/화장실": "camping hygiene", "전원/전자기기": "camping portable power electronics",
  "공구/수선": "camping tools repair", "날씨/해충/자외선": "camping weather protection", "차박/RV": "car camping RV",
  "반려동물": "dog camping", "여가/놀이": "camping recreation", "항법/아웃도어": "hiking navigation outdoors"
};

const stripHtml = (value = "") => value.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

async function searchCommons(query, limit = 12) {
  const params = new URLSearchParams({
    action: "query", generator: "search", gsrsearch: query, gsrnamespace: "6", gsrlimit: String(limit),
    prop: "imageinfo", iiprop: "url|extmetadata", iiurlwidth: "900", format: "json", origin: "*"
  });
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { headers: { "User-Agent": "OceanCampingPrototype/1.0 (image research)" } });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const json = await response.json();
      return Object.values(json.query?.pages ?? {}).map((page) => {
        const info = page.imageinfo?.[0];
        if (!info?.thumburl || /\.svg(?:\?|$)/i.test(info.thumburl)) return null;
        const meta = info.extmetadata ?? {};
        return {
          pageId: page.pageid, title: page.title, imageUrl: info.thumburl,
          sourceUrl: info.descriptionurl, attribution: stripHtml(meta.Artist?.value || meta.Credit?.value || "Wikimedia Commons contributor"),
          license: stripHtml(meta.LicenseShortName?.value || meta.UsageTerms?.value || "See source")
        };
      }).filter(Boolean);
    } catch {
      if (attempt === 2) return [];
      await new Promise((resolve) => setTimeout(resolve, 700 * (attempt + 1)));
    }
  }
}

async function pooled(items, worker, concurrency = 10) {
  const results = new Array(items.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await worker(items[index], index);
    }
  }));
  return results;
}

const gear = parseCsv(await fs.readFile(csvPath, "utf8"));
const groups = [...new Set(gear.map((item) => `${item.major_category}\u0000${item.subcategory}`))].map((key) => {
  const [major, sub] = key.split("\u0000");
  return { key, query: queryMap[sub] || categoryMap[major] || "camping equipment outdoors" };
});

console.log(`Collecting category image pools for ${groups.length} groups...`);
const poolResults = await pooled(groups, (group) => searchCommons(group.query, 50), 8);
const pools = new Map(groups.map((group, index) => [group.key, poolResults[index]]));

console.log(`Searching item-level references for ${gear.length} items...`);
const itemResults = await pooled(gear, (item) => searchCommons(`${item.item_name_ko} camping`, 8), 10);
const used = new Set();
const updates = gear.map((item, index) => {
  const key = `${item.major_category}\u0000${item.subcategory}`;
  const exact = itemResults[index].find((image) => !used.has(image.pageId));
  const category = (pools.get(key) || []).find((image) => !used.has(image.pageId));
  const fallback = [...pools.values()].flat().find((image) => !used.has(image.pageId));
  const image = exact || category || fallback || itemResults[index][0] || pools.get(key)?.[0];
  if (!image) throw new Error(`No image found for gear ${item.gear_id}`);
  used.add(image.pageId);
  return { gearId: Number(item.gear_id), ...image, matchType: exact ? "item" : "category" };
});

await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.writeFile(outputPath, JSON.stringify(updates, null, 2));
const sqlDir = path.join(path.dirname(outputPath), "gear-image-sql");
await fs.mkdir(sqlDir, { recursive: true });
const escapeSql = (value) => value == null ? "null" : `'${String(value).replaceAll("'", "''")}'`;
for (let start = 0; start < updates.length; start += 40) {
  const values = updates.slice(start, start + 40).map((item) => `(${item.gearId},${escapeSql(item.imageUrl)},${escapeSql(item.sourceUrl)},${escapeSql(item.attribution)},${escapeSql(item.license)},${escapeSql(item.matchType)})`).join(",\n");
  const sql = `update public.camping_gear_catalog as gear set\n  image_url = data.image_url,\n  image_source_url = data.image_source_url,\n  image_attribution = data.image_attribution,\n  image_license = data.image_license,\n  image_match_type = data.image_match_type\nfrom (values\n${values}\n) as data(gear_id, image_url, image_source_url, image_attribution, image_license, image_match_type)\nwhere gear.gear_id = data.gear_id::integer;`;
  await fs.writeFile(path.join(sqlDir, `${String(start / 40 + 1).padStart(2, "0")}.sql`), sql);
}
console.log(`Saved ${updates.length} references (${new Set(updates.map((x) => x.imageUrl)).size} unique) to ${outputPath}`);
