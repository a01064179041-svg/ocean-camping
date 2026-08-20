import fs from "node:fs/promises";
import path from "node:path";

const inputPath = process.argv[2] ?? ".cache/gear-images.json";
const updates = JSON.parse(await fs.readFile(inputPath, "utf8")).map((item, index) => ({ ...item, gearId: item.gearId ?? index + 1 }));
const sqlDir = path.join(path.dirname(inputPath), "gear-image-sql");
const escapeSql = (value) => value == null ? "null" : `'${String(value).replaceAll("'", "''")}'`;
await fs.mkdir(sqlDir, { recursive: true });
for (let start = 0; start < updates.length; start += 40) {
  const values = updates.slice(start, start + 40).map((item) => `(${item.gearId},${escapeSql(item.imageUrl)},${escapeSql(item.sourceUrl)},${escapeSql(item.attribution)},${escapeSql(item.license)},${escapeSql(item.matchType)})`).join(",\n");
  const sql = `update public.camping_gear_catalog as gear set\n  image_url = data.image_url,\n  image_source_url = data.image_source_url,\n  image_attribution = data.image_attribution,\n  image_license = data.image_license,\n  image_match_type = data.image_match_type\nfrom (values\n${values}\n) as data(gear_id, image_url, image_source_url, image_attribution, image_license, image_match_type)\nwhere gear.gear_id = data.gear_id::integer;`;
  await fs.writeFile(path.join(sqlDir, `${String(start / 40 + 1).padStart(2, "0")}.sql`), sql);
}
console.log(`Created ${Math.ceil(updates.length / 40)} SQL batches for ${updates.length} images.`);
