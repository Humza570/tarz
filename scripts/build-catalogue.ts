/**
 * Tarz — 3D flipbook catalogue builder.
 * Renders 25 print-quality pages (1240x1754, A4 ratio) as JPEGs from HTML
 * via Playwright, using the site's own fonts (Instrument Serif / Manrope /
 * IBM Plex Mono from @fontsource) and the AI-generated product imagery.
 *
 * Output: public/catalogue/pages/page-01.jpg ... page-25.jpg
 *
 * Re-run any time after changing src/lib/products.ts — pages regenerate.
 */
import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { PRODUCTS, CATEGORIES, formatPKR, CATEGORY_LABEL, type Product, type CategoryId } from "../src/lib/products";
import { SITE } from "../src/lib/site";

const W = 1240, H = 1754;
const OUT_DIR = "/home/z/my-project/public/catalogue/pages";
const IMG = (p: string) => `file:///home/z/my-project/public${p}`;
const FONT = (p: string) => `file:///home/z/my-project/node_modules/@fontsource/${p}`;

// ---------- palette ----------
const C = {
  ink: "#14110d", surface: "#1e1912", line: "#33291e",
  gold: "#c2a278", goldBright: "#d9bd91",
  bone: "#f3efe6", dim: "#6b6457",
};

const BASE_CSS = `
@font-face { font-family:"Instrument Serif"; src:url("${FONT("instrument-serif/files/instrument-serif-latin-400-normal.woff2")}") format("woff2"); font-weight:400; font-style:normal; }
@font-face { font-family:"Instrument Serif"; src:url("${FONT("instrument-serif/files/instrument-serif-latin-400-italic.woff2")}") format("woff2"); font-weight:400; font-style:italic; }
@font-face { font-family:"Manrope"; src:url("${FONT("manrope/files/manrope-latin-400-normal.woff2")}") format("woff2"); font-weight:400; }
@font-face { font-family:"Manrope"; src:url("${FONT("manrope/files/manrope-latin-500-normal.woff2")}") format("woff2"); font-weight:500; }
@font-face { font-family:"Manrope"; src:url("${FONT("manrope/files/manrope-latin-600-normal.woff2")}") format("woff2"); font-weight:600; }
@font-face { font-family:"IBM Plex Mono"; src:url("${FONT("ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2")}") format("woff2"); font-weight:400; }
@font-face { font-family:"IBM Plex Mono"; src:url("${FONT("ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2")}") format("woff2"); font-weight:500; }
* { margin:0; padding:0; box-sizing:border-box; }
html,body { width:${W}px; height:${H}px; overflow:hidden; }
body { font-family:"Manrope",sans-serif; color:${C.ink}; background:${C.bone}; }
.page { position:relative; width:${W}px; height:${H}px; padding:70px 80px; overflow:hidden; }
.page.dark { background:${C.ink}; color:${C.bone}; }
.serif { font-family:"Instrument Serif",Georgia,serif; font-weight:400; }
.mono { font-family:"IBM Plex Mono",monospace; }
.kicker { font-family:"IBM Plex Mono",monospace; font-size:13px; letter-spacing:.32em; text-transform:uppercase; color:${C.gold}; }
/* bracket corners */
.bk { position:relative; }
.bk::before,.bk::after,.bk>.bk-b::before,.bk>.bk-b::after { content:""; position:absolute; width:26px; height:26px; border:2px solid ${C.gold}; }
.bk::before { top:-8px; left:-8px; border-right:none; border-bottom:none; }
.bk::after { top:-8px; right:-8px; border-left:none; border-bottom:none; }
.bk>.bk-b::before { bottom:-8px; left:-8px; border-right:none; border-top:none; }
.bk>.bk-b::after { bottom:-8px; right:-8px; border-left:none; border-top:none; }
img { display:block; }
`;

const shell = (inner: string, dark = false) =>
  `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head>
   <body><div class="page ${dark ? "dark" : ""}">${inner}</div></body></html>`;

const footer = (num: number, dark = false) => `
  <div style="position:absolute; bottom:34px; left:80px; right:80px; display:flex; justify-content:space-between; align-items:center;
              font-family:'IBM Plex Mono',monospace; font-size:11px; letter-spacing:.28em; text-transform:uppercase;
              color:${dark ? "#8a8272" : "#9a917f"};">
    <span>Tarz · Furniture Catalogue 2025–26</span>
    <span>${String(num).padStart(2, "0")} / 25</span>
  </div>`;

const p = (slug: string): Product => PRODUCTS.find((x) => x.slug === slug)!;

// ---------- page builders ----------

function coverPage(): string {
  return shell(`
    <div style="height:100%; display:flex; flex-direction:column; justify-content:space-between;">
      <div style="text-align:center; padding-top:24px;">
        <div class="mono" style="font-size:12px; letter-spacing:.45em; color:${C.gold};">T A R Z</div>
        <div class="serif" style="font-style:italic; font-size:96px; line-height:1.05; color:${C.bone}; margin-top:26px;">Furniture,<br/>in architectural form.</div>
        <div class="mono" style="font-size:12px; letter-spacing:.35em; color:#8a8272; margin-top:30px;">THE COMPLETE COLLECTION · 2025–26</div>
      </div>
      <div class="bk" style="height:740px;">
        <div class="bk-b" style="position:absolute; inset:0;">
          <img src="${IMG("/images/site/cover-hero.jpg")}" style="width:100%; height:100%; object-fit:cover;"/>
          <div style="position:absolute; inset:0; background:linear-gradient(180deg, rgba(20,17,13,.35), rgba(20,17,13,0) 40%, rgba(20,17,13,.1));"></div>
        </div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:flex-end; padding-bottom:6px;">
        <div class="mono" style="font-size:11px; letter-spacing:.3em; color:#8a8272;">${SITE.city.toUpperCase()}</div>
        <div class="serif" style="font-style:italic; font-size:30px; color:${C.goldBright};">Rs. prices included</div>
        <div class="mono" style="font-size:11px; letter-spacing:.3em; color:#8a8272;">EST. ${SITE.established}</div>
      </div>
    </div>
  `, true);
}

function indexPage(): string {
  const sections = [
    { n: "03", t: "The Studio" },
    { n: "04–09", t: "01 · Sofas & Seating" },
    { n: "10–14", t: "02 · Beds & Bedroom" },
    { n: "15–18", t: "03 · Tables & Dining" },
    { n: "19–22", t: "04 · Storage & Décor" },
    { n: "23", t: "Materials & Finishes" },
    { n: "24", t: "Complete Price List" },
  ];
  const rows = PRODUCTS.map((x, i) => `
    <div style="display:flex; align-items:baseline; gap:14px; padding:7px 0; border-bottom:1px solid rgba(20,17,13,.12);">
      <span class="mono" style="font-size:11px; color:${C.gold}; width:56px;">${x.code}</span>
      <span style="font-size:16px; font-weight:500; flex:1;">${x.name}</span>
      <span class="mono" style="font-size:12px; color:${C.dim};">${formatPKR(x.price)}</span>
    </div>`).join("");
  return shell(`
    <div class="kicker">Contents</div>
    <div class="serif" style="font-style:italic; font-size:58px; line-height:1.08; margin-top:14px;">Every piece,<br/>one page at a time.</div>
    <div style="margin-top:34px;">
      ${sections.map((s) => `
        <div style="display:flex; align-items:baseline; gap:16px; padding:11px 0; border-bottom:1px solid rgba(20,17,13,.16);">
          <span class="mono" style="font-size:12px; color:${C.gold}; width:80px;">${s.n}</span>
          <span class="serif" style="font-size:26px; font-style:italic;">${s.t}</span>
        </div>`).join("")}
    </div>
    <div style="margin-top:40px;">
      <div class="kicker" style="color:${C.ink};">Index of pieces</div>
      <div style="margin-top:12px; column-count:2; column-gap:56px;">${rows}</div>
    </div>
    ${footer(2)}
  `);
}

function studioPage(): string {
  return shell(`
    <div class="kicker">The Studio</div>
    <div class="serif" style="font-style:italic; font-size:52px; line-height:1.1; margin-top:14px; max-width:900px;">Drawn like buildings,<br/>built for rooms.</div>
    <div class="bk" style="margin-top:38px; height:640px;">
      <div class="bk-b" style="position:absolute; inset:0;">
        <img src="${IMG("/images/site/craft-joinery.jpg")}" style="width:100%; height:100%; object-fit:cover;"/>
      </div>
    </div>
    <div style="margin-top:40px; display:grid; grid-template-columns:1fr 1fr; gap:44px; font-size:16.5px; line-height:1.75; color:#3c352b;">
      <p>Tarz began in ${SITE.established} with a simple discipline: every piece is drawn with the precision of a floor plan before a single cut is made. Load, line and proportion are decided on paper — the warmth comes later, from hand-worked walnut, honest brass and cloth that softens with use.</p>
      <p>Each catalogue number you see in this book is built to order in our Lahore workshop, finished by hand and delivered assembled. Prices are listed in Pakistani Rupees and include delivery within Lahore. For other cities, our studio will arrange insured freight on request.</p>
    </div>
    <div style="margin-top:34px; display:flex; gap:60px;">
      ${[["20+","Pieces in collection"],["48h","Response to inquiries"],["9 yrs","Of studio practice"],["5 yr","Frame warranty"]].map(([a,b])=>`
        <div style="border-left:2px solid ${C.gold}; padding-left:18px;">
          <div class="serif" style="font-style:italic; font-size:40px;">${a}</div>
          <div class="mono" style="font-size:10.5px; letter-spacing:.22em; text-transform:uppercase; color:${C.dim}; margin-top:6px;">${b}</div>
        </div>`).join("")}
    </div>
    ${footer(3)}
  `);
}

function dividerPage(cat: CategoryId, num: string, pageNo: number): string {
  const catd = CATEGORIES.find((c) => c.id === cat)!;
  const items = PRODUCTS.filter((x) => x.category === cat);
  return shell(`
    <div style="height:100%; display:grid; grid-template-columns:1fr 430px; gap:64px;">
      <div style="display:flex; flex-direction:column; justify-content:center;">
        <div class="serif" style="font-style:italic; font-size:200px; line-height:.9; color:${C.gold}; opacity:.92;">${num}</div>
        <div class="serif" style="font-style:italic; font-size:64px; line-height:1.05; color:${C.bone}; margin-top:18px;">${catd.name}</div>
        <div style="font-size:17px; line-height:1.7; color:#b9b2a6; margin-top:22px; max-width:440px;">${catd.blurb}</div>
        <div style="margin-top:36px; border-top:1px solid ${C.line}; padding-top:22px;">
          ${items.map((x, i) => `
            <div style="display:flex; align-items:baseline; gap:14px; padding:9px 0; border-bottom:1px solid ${C.line};">
              <span class="mono" style="font-size:11px; color:${C.gold}; width:56px;">${x.code}</span>
              <span style="flex:1; color:${C.bone}; font-size:16.5px;">${x.name}</span>
              <span class="mono" style="font-size:12px; color:#b9b2a6;">${formatPKR(x.price)}</span>
            </div>`).join("")}
        </div>
      </div>
      <div style="display:flex; align-items:center;">
        <div class="bk" style="height:560px; width:100%;">
          <div class="bk-b" style="position:absolute; inset:0;">
            <img src="${IMG(catd.image)}" style="width:100%; height:100%; object-fit:cover;"/>
          </div>
        </div>
      </div>
    </div>
    ${footer(pageNo, true)}
  `, true);
}

const specBlock = (pr: Product) => `
  <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:rgba(20,17,13,.14); border:1px solid rgba(20,17,13,.14); margin-top:26px;">
    ${[
      ["Dimensions", `${pr.dimensions.w} × ${pr.dimensions.d} × ${pr.dimensions.h} cm`],
      ["Materials", pr.materials[0]],
      ["Finish", pr.finish],
      ["Lead time", pr.leadTime],
    ].map(([k, v]) => `
      <div style="background:${C.bone}; padding:14px 16px;">
        <div class="mono" style="font-size:10px; letter-spacing:.22em; text-transform:uppercase; color:${C.gold};">${k}</div>
        <div style="font-size:14.5px; font-weight:600; margin-top:6px; line-height:1.35;">${v}</div>
      </div>`).join("")}
  </div>`;

function productPage(pr: Product, pageNo: number, small = false): string {
  return shell(`
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <span class="kicker" style="color:${C.ink};">${CATEGORY_LABEL[pr.category]}</span>
      <span class="mono" style="font-size:12px; letter-spacing:.2em; color:${C.gold};">${pr.code}</span>
    </div>
    <div class="bk" style="margin-top:26px; height:${small ? 620 : 830}px;">
      <div class="bk-b" style="position:absolute; inset:0;">
        <img src="${IMG(pr.image)}" style="width:100%; height:100%; object-fit:cover;"/>
      </div>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:flex-end; margin-top:34px; gap:40px;">
      <div style="max-width:760px;">
        <div class="serif" style="font-style:italic; font-size:${small ? 44 : 54}px; line-height:1.05;">${pr.name}</div>
        <div class="mono" style="font-size:12px; letter-spacing:.28em; text-transform:uppercase; color:${C.gold}; margin-top:10px;">${pr.tagline}</div>
        <p style="margin-top:18px; font-size:15.5px; line-height:1.7; color:#3c352b;">${pr.description}</p>
      </div>
      <div style="flex-shrink:0; text-align:right;">
        <div class="mono" style="font-size:10.5px; letter-spacing:.24em; color:${C.dim}; text-transform:uppercase;">List price</div>
        <div style="margin-top:6px; background:${C.ink}; color:${C.goldBright}; padding:14px 22px; font-family:'IBM Plex Mono'; font-size:22px; font-weight:500;">${formatPKR(pr.price)}</div>
        <div class="mono" style="font-size:10px; letter-spacing:.14em; color:${C.dim}; margin-top:8px;">INCL. LAHORE DELIVERY</div>
      </div>
    </div>
    ${specBlock(pr)}
    ${footer(pageNo)}
  `);
}

function splitPage(top: Product, bottom: Product, pageNo: number): string {
  const half = (pr: Product) => `
    <div style="display:grid; grid-template-columns:420px 1fr; gap:44px; height:640px;">
      <div class="bk">
        <div class="bk-b" style="position:absolute; inset:0;">
          <img src="${IMG(pr.image)}" style="width:100%; height:100%; object-fit:cover;"/>
        </div>
      </div>
      <div style="display:flex; flex-direction:column; justify-content:center;">
        <div style="display:flex; justify-content:space-between; align-items:baseline;">
          <span class="mono" style="font-size:11px; letter-spacing:.2em; color:${C.gold};">${pr.code}</span>
          <span class="mono" style="font-size:10.5px; letter-spacing:.22em; color:${C.dim}; text-transform:uppercase;">${CATEGORY_LABEL[pr.category]}</span>
        </div>
        <div class="serif" style="font-style:italic; font-size:40px; line-height:1.05; margin-top:10px;">${pr.name}</div>
        <div class="mono" style="font-size:11px; letter-spacing:.26em; text-transform:uppercase; color:${C.gold}; margin-top:8px;">${pr.tagline}</div>
        <p style="margin-top:14px; font-size:14.5px; line-height:1.65; color:#3c352b; max-height:150px; overflow:hidden;">${pr.description}</p>
        <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:rgba(20,17,13,.14); border:1px solid rgba(20,17,13,.14); margin-top:16px;">
          ${[
            ["W×D×H", `${pr.dimensions.w}×${pr.dimensions.d}×${pr.dimensions.h}`],
            ["Material", pr.materials[0]],
            ["Finish", pr.finish.split(" ").slice(0, 2).join(" ")],
            ["Lead", pr.leadTime],
          ].map(([k, v]) => `
            <div style="background:${C.bone}; padding:10px 12px;">
              <div class="mono" style="font-size:9px; letter-spacing:.2em; text-transform:uppercase; color:${C.gold};">${k}</div>
              <div style="font-size:13px; font-weight:600; margin-top:4px;">${v}</div>
            </div>`).join("")}
        </div>
        <div style="display:flex; justify-content:flex-end; margin-top:16px;">
          <div style="background:${C.ink}; color:${C.goldBright}; padding:10px 18px; font-family:'IBM Plex Mono'; font-size:17px;">${formatPKR(pr.price)}</div>
        </div>
      </div>
    </div>`;
  return shell(`
    ${half(top)}
    <div style="height:1px; background:rgba(20,17,13,.16); margin:44px 0;"></div>
    ${half(bottom)}
    ${footer(pageNo)}
  `);
}

function materialsPage(): string {
  const mats = [
    ["Solid Walnut", "Kiln-dried, hand-selected grain, oiled to a soft sheen"],
    ["White Oak", "Quarter-sawn for stability, clear matte lacquer"],
    ["Smoked Oak", "Fumed for depth, hardwax oil finish"],
    ["Natural Linen", "Belgian-woven, 100% flax, washable covers"],
    ["Cream Boucle", "Looped wool-blend, forgiving and warm"],
    ["Cognac Leather", "Full-grain, aniline-dyed, ages with grace"],
    ["Solid Brass", "Unstained living finish, develops patina"],
    ["Travertine", "Sealed open texture, forgiving to spills"],
  ];
  return shell(`
    <div class="kicker">Materials & Finishes</div>
    <div class="serif" style="font-style:italic; font-size:52px; line-height:1.08; margin-top:14px;">Eight materials,<br/>chosen to last.</div>
    <div class="bk" style="margin-top:34px; height:560px;">
      <div class="bk-b" style="position:absolute; inset:0;">
        <img src="${IMG("/images/site/materials.jpg")}" style="width:100%; height:100%; object-fit:cover;"/>
      </div>
    </div>
    <div style="margin-top:40px; display:grid; grid-template-columns:repeat(2,1fr); gap:18px 56px;">
      ${mats.map(([t, d]) => `
        <div style="display:flex; gap:16px; align-items:baseline; border-bottom:1px solid rgba(20,17,13,.12); padding-bottom:12px;">
          <span style="width:14px; height:14px; background:${C.gold}; flex-shrink:0; transform:translateY(1px);"></span>
          <div>
            <span style="font-size:17px; font-weight:600;">${t}</span>
            <span style="font-size:14px; color:${C.dim};"> — ${d}</span>
          </div>
        </div>`).join("")}
    </div>
    <p style="margin-top:36px; font-size:15.5px; line-height:1.7; color:#3c352b; max-width:900px;">
      Every surface in this catalogue is finished by hand in our own workshop. Wood is oiled or hardwaxed rather than thick-lacquered wherever the piece allows, so grain remains touchable and scratches can be repaired at home. Living finishes — unstained brass and oiled walnut — are meant to record the life of the room around them.
    </p>
    ${footer(23)}
  `);
}

function priceListPage(): string {
  const rows = CATEGORIES.map((cat) => {
    const items = PRODUCTS.filter((x) => x.category === cat.id);
    return `
      <div class="mono" style="font-size:11px; letter-spacing:.3em; text-transform:uppercase; color:${C.gold}; margin:22px 0 8px;">${cat.name}</div>
      ${items.map((x) => `
        <div style="display:flex; align-items:baseline; gap:16px; padding:10px 0; border-bottom:1px solid rgba(20,17,13,.12);">
          <span class="mono" style="font-size:11.5px; color:${C.gold}; width:56px;">${x.code}</span>
          <span style="font-size:16.5px; font-weight:500; flex:1;">${x.name}</span>
          <span class="mono" style="font-size:10.5px; color:${C.dim}; width:190px;">${x.dimensions.w}×${x.dimensions.d}×${x.dimensions.h} cm</span>
          <span class="mono" style="font-size:15px; width:130px; text-align:right;">${formatPKR(x.price)}</span>
        </div>`).join("")}`;
  }).join("");
  const total = PRODUCTS.reduce((a, b) => a + b.price, 0);
  return shell(`
    <div class="kicker">Complete Price List</div>
    <div class="serif" style="font-style:italic; font-size:52px; margin-top:14px;">The collection, on one page.</div>
    <div style="margin-top:26px;">${rows}</div>
    <div style="margin-top:26px; display:flex; justify-content:space-between; align-items:center; background:${C.ink}; color:${C.bone}; padding:18px 24px;">
      <span class="mono" style="font-size:11px; letter-spacing:.26em; text-transform:uppercase;">20 pieces · full collection</span>
      <span class="mono" style="font-size:19px; color:${C.goldBright};">${formatPKR(total)}</span>
    </div>
    <p class="mono" style="margin-top:18px; font-size:10.5px; letter-spacing:.14em; color:${C.dim}; line-height:1.8;">
      ALL PRICES IN PAKISTANI RUPEES (PKR), INCLUSIVE OF LAHORE DELIVERY AND ASSEMBLY. FABRIC GRADES AND SIZES MAY BE CUSTOMISED — PRICED ON REQUEST.
      PAYMENT: 50% ADVANCE, 50% ON DELIVERY. E&OE.
    </p>
    ${footer(24)}
  `);
}

function backCover(): string {
  return shell(`
    <div style="height:100%; display:flex; flex-direction:column; justify-content:space-between; align-items:center; text-align:center; padding:40px 0;">
      <div class="mono" style="font-size:12px; letter-spacing:.45em; color:${C.gold};">T A R Z</div>
      <div>
        <div class="serif" style="font-style:italic; font-size:64px; color:${C.bone}; line-height:1.15;">Furnish with<br/>intention.</div>
        <div style="height:2px; width:80px; background:${C.gold}; margin:36px auto;"></div>
        <div class="mono" style="font-size:12.5px; letter-spacing:.2em; color:#b9b2a6; line-height:2.3; text-transform:uppercase;">
          ${SITE.address}<br/>
          ${SITE.phone} · ${SITE.email}<br/>
          ${SITE.hours}
        </div>
        <div style="margin-top:30px; display:inline-block; border:1px solid ${C.gold}; padding:14px 26px;">
          <span class="mono" style="font-size:11px; letter-spacing:.26em; color:${C.goldBright};">WHATSAPP FOR ORDERS &amp; INQUIRIES</span>
        </div>
      </div>
      <div class="mono" style="font-size:10.5px; letter-spacing:.3em; color:#8a8272;">© ${new Date().getFullYear()} TARZ FURNITURE STUDIO · LAHORE</div>
    </div>
  `, true);
}

// ---------- assembly (25 pages) ----------
const pages: (() => string)[] = [
  coverPage,
  indexPage,
  studioPage,
  () => dividerPage("seating", "01", 4),
  () => productPage(p("aura-sofa"), 5),
  () => productPage(p("meridian-sectional"), 6),
  () => productPage(p("kyoto-chair"), 7),
  () => splitPage(p("nordic-lounge"), p("rossa-chair"), 8),
  () => productPage(p("diplomat-office"), 9),
  () => dividerPage("bedroom", "02", 10),
  () => productPage(p("celeste-bed"), 11),
  () => productPage(p("monolith-bed"), 12),
  () => splitPage(p("aurora-bedside"), p("regency-dresser"), 13),
  () => productPage(p("vista-wardrobe"), 14),
  () => dividerPage("dining", "03", 15),
  () => productPage(p("atlas-dining"), 16),
  () => splitPage(p("asher-coffee"), p("linea-console"), 17),
  () => productPage(p("studio-desk"), 18),
  () => dividerPage("storage", "04", 19),
  () => productPage(p("bastion-tv"), 20),
  () => splitPage(p("grange-shelf"), p("ember-sideboard"), 21),
  () => splitPage(p("halo-lamp"), p("monarch-mirror"), 22),
  materialsPage,
  priceListPage,
  backCover,
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const tmp = "/home/z/my-project/scripts/.cat-tmp";
  fs.mkdirSync(tmp, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();

  for (let i = 0; i < pages.length; i++) {
    const file = path.join(tmp, `page-${String(i + 1).padStart(2, "0")}.html`);
    fs.writeFileSync(file, pages[i]());
    await page.goto("file://" + file, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      await (document as any).fonts.ready;
      const imgs = Array.from(document.images);
      await Promise.all(imgs.map((im) => im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = r; })));
    });
    await page.waitForTimeout(120);
    const out = path.join(OUT_DIR, `page-${String(i + 1).padStart(2, "0")}.jpg`);
    await page.screenshot({ path: out, type: "jpeg", quality: 84 });
    console.log(`✓ page-${String(i + 1).padStart(2, "0")}.jpg`);
  }

  await browser.close();
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`\nDONE — ${pages.length} pages → ${OUT_DIR}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
