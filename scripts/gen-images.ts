/**
 * Tarz Furniture — AI image generation for all site + catalogue assets.
 * Style locked to Tarz palette: dark charcoal studio, warm gold lighting,
 * walnut/oak/brass/linen materials, luxury catalogue photography look.
 * Skips already-generated files so it can be safely re-run.
 */
import ZAI from "z-ai-web-dev-sdk";
import fs from "fs";
import path from "path";

const OUT = "/home/z/my-project/public/images";

const STYLE =
  "luxury furniture catalogue product photography, deep warm charcoal studio backdrop, dramatic golden rim lighting, " +
  "photorealistic high-end 3D render quality, rich walnut wood and natural fabric textures, ultra detailed, " +
  "no text, no watermark, no people, centered composition";

type Job = { file: string; prompt: string; size: string };

const jobs: Job[] = [
  // ---------- PRODUCTS (square 1024) ----------
  { file: "products/aura-sofa.jpg", size: "1024x1024", prompt: `elegant three-seater sofa with solid walnut wood frame and cream boucle upholstery, low profile, tapered legs, architectural minimal design, ${STYLE}` },
  { file: "products/meridian-sectional.jpg", size: "1024x1024", prompt: `luxurious L-shaped sectional sofa with deep seats, taupe linen upholstery, walnut wood base, brass feet, modern architectural design, ${STYLE}` },
  { file: "products/kyoto-chair.jpg", size: "1024x1024", prompt: `sculptural accent armchair with curved walnut plywood shell and cream boucle seat, mid-century modern architectural silhouette, ${STYLE}` },
  { file: "products/rossa-chair.jpg", size: "1024x1024", prompt: `dining chair with solid oak frame, natural cane back weave and terracotta linen seat cushion, elegant slender silhouette, ${STYLE}` },
  { file: "products/nordic-lounge.jpg", size: "1024x1024", prompt: `leather lounge chair with matching ottoman, cognac tan full-grain leather, bent walnut wood frame, mid-century modern icon, ${STYLE}` },
  { file: "products/diplomat-office.jpg", size: "1024x1024", prompt: `executive high-back office chair in dark chestnut leather with polished brass base details, swivel, luxurious classic design, ${STYLE}` },
  { file: "products/celeste-bed.jpg", size: "1024x1024", prompt: `luxury king size bed with tall ivory linen upholstered headboard and solid walnut base frame, crisp white bedding, elegant low footboard, ${STYLE}` },
  { file: "products/monolith-bed.jpg", size: "1024x1024", prompt: `modern queen platform bed with floating walnut headboard panel and charcoal upholstered mattress base, minimalist luxury, crisp linens, ${STYLE}` },
  { file: "products/aurora-bedside.jpg", size: "1024x1024", prompt: `nightstand bedside table in solid walnut with two drawers and round brass pulls, tapered legs, small clock on top, ${STYLE}` },
  { file: "products/regency-dresser.jpg", size: "1024x1024", prompt: `six-drawer dresser chest in walnut veneer with brass hardware, mid-century modern luxury, elegant styling, ${STYLE}` },
  { file: "products/vista-wardrobe.jpg", size: "1024x1024", prompt: `tall four-door wardrobe cabinet in smoked oak with fluted door panels and long brass handles, luxury walk-in closet setting, ${STYLE}` },
  { file: "products/atlas-dining.jpg", size: "1024x1024", prompt: `six-seater dining table with live-edge walnut slab top and matte black steel legs, architectural statement piece, ${STYLE}` },
  { file: "products/asher-coffee.jpg", size: "1024x1024", prompt: `oval coffee table with travertine stone top and sculptural walnut base, luxury modern living room centerpiece, ${STYLE}` },
  { file: "products/linea-console.jpg", size: "1024x1024", prompt: `slim half-moon console table with fluted walnut apron and brass legs, entryway luxury furniture, vase styling, ${STYLE}` },
  { file: "products/studio-desk.jpg", size: "1024x1024", prompt: `writing desk with solid oak top, dark leather inlay, single drawer with brass pull, tapered legs, classic modern study, ${STYLE}` },
  { file: "products/bastion-tv.jpg", size: "1024x1024", prompt: `low TV console media cabinet in black oak with tambour sliding doors and brass details, modern minimalist, ${STYLE}` },
  { file: "products/grange-shelf.jpg", size: "1024x1024", prompt: `open five-tier bookshelf in walnut with brass vertical rods, styled with books and ceramic objects, ${STYLE}` },
  { file: "products/ember-sideboard.jpg", size: "1024x1024", prompt: `sideboard buffet cabinet with reeded ebonized oak doors, travertine stone top and brass legs, luxury modern, ${STYLE}` },
  { file: "products/halo-lamp.jpg", size: "1024x1024", prompt: `arched floor lamp with brass stem, natural linen drum shade glowing warmly, round marble base, luxury lighting, ${STYLE}` },
  { file: "products/monarch-mirror.jpg", size: "1024x1024", prompt: `large arched wall mirror with thin brass frame, leaning against dark plaster wall, warm reflection, luxury decor, ${STYLE}` },

  // ---------- COLLECTION HEROES (portrait 864x1152) ----------
  { file: "site/col-seating.jpg", size: "864x1152", prompt: `moody luxury living room scene with cream boucle sofa grouping and walnut furniture, warm lamplight, dark architectural interior photography, ${STYLE}` },
  { file: "site/col-bedroom.jpg", size: "864x1152", prompt: `serene luxury bedroom scene with tall upholstered bed, walnut nightstands, warm bedside lamps, moody warm architectural interior, ${STYLE}` },
  { file: "site/col-dining.jpg", size: "864x1152", prompt: `elegant moody dining room with walnut dining table and six chairs, brass pendant light, dark luxury architectural interior, ${STYLE}` },
  { file: "site/col-storage.jpg", size: "864x1152", prompt: `styled dark library wall with walnut shelving, books, ceramics and warm picture lights, architectural interior, ${STYLE}` },

  // ---------- PORTFOLIO (portrait 3:4) ----------
  { file: "site/p1.jpg", size: "864x1152", prompt: `luxury minimalist living room interior, cream sofas, walnut furniture, floor-to-ceiling windows, warm evening light, architectural digest photography, ${STYLE}` },
  { file: "site/p2.jpg", size: "864x1152", prompt: `modern luxury lounge interior with carved wooden screens and warm tones, elegant low seating, evening ambiance, architectural photography, ${STYLE}` },
  { file: "site/p3.jpg", size: "864x1152", prompt: `sculptural double-height interior with curated furniture, dramatic warm spot lighting, luxury villa, architectural photography, ${STYLE}` },
  { file: "site/p4.jpg", size: "864x1152", prompt: `warm luxury master bedroom interior, wood panel headboard wall, layered lighting, boutique hotel style, architectural photography, ${STYLE}` },
  { file: "site/p5.jpg", size: "864x1152", prompt: `long dining room interior with walnut table, sculptural pendant lights, stone and wood materials, luxury residence, ${STYLE}` },
  { file: "site/p6.jpg", size: "864x1152", prompt: `moody home library interior with walnut bookshelves, leather club chair and warm lamp glow, luxury study, ${STYLE}` },

  // ---------- CRAFT (landscape) ----------
  { file: "site/craft-joinery.jpg", size: "1152x864", prompt: `close-up of craftsman hands joining wooden furniture pieces with a chisel in a warm workshop, sawdust in light beams, artisanal craftsmanship, ${STYLE}` },
  { file: "site/craft-wood.jpg", size: "1152x864", prompt: `macro detail of walnut wood grain surface with brass inlay strip, warm raking light, luxury material study, ${STYLE}` },
  { file: "site/craft-finishing.jpg", size: "1152x864", prompt: `furniture maker applying hand oil finish to a walnut chair in a moody workshop, warm task lighting, craftsmanship, ${STYLE}` },

  // ---------- CATALOGUE COVER ART ----------
  { file: "site/cover-hero.jpg", size: "1024x1024", prompt: `dramatic hero shot of sculptural walnut armchair with cream boucle seat under single warm spotlight in a dark studio, deep shadows, architectural furniture art, ${STYLE}` },

  // ---------- MATERIALS FLAT-LAY (landscape) ----------
  { file: "site/materials.jpg", size: "1344x768", prompt: `flat lay of furniture material swatches: walnut wood, oak wood, brushed brass, natural linen, cream boucle, travertine stone, cognac leather, arranged elegantly on dark surface, luxury catalogue, ${STYLE}` },
];

async function generateOne(zai: any, job: Job): Promise<boolean> {
  const outPath = path.join(OUT, job.file);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 20000) {
    console.log(`↷ skip (exists): ${job.file}`);
    return true;
  }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await zai.images.generations.create({
        prompt: job.prompt,
        size: job.size,
      });
      const b64 = response?.data?.[0]?.base64;
      if (!b64) throw new Error("empty base64");
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
      console.log(`✓ ${job.file}`);
      return true;
    } catch (e: any) {
      console.error(`  ✗ attempt ${attempt} ${job.file}: ${e.message}`);
      if (attempt < 3) await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
  return false;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const zai = await ZAI.create();
  const failed: string[] = [];

  // concurrency pool of 3
  const queue = [...jobs];
  const workers = Array.from({ length: 3 }, async () => {
    while (queue.length) {
      const job = queue.shift();
      if (!job) break;
      const ok = await generateOne(zai, job);
      if (!ok) failed.push(job.file);
    }
  });
  await Promise.all(workers);

  console.log(`\nDONE. success=${jobs.length - failed.length}/${jobs.length}`);
  if (failed.length) {
    console.log("FAILED:", failed.join(", "));
    process.exitCode = 1;
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
