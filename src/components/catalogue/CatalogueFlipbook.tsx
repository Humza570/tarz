"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Flipbook, type FlipbookPage } from "react-3d-flipbook";
import "react-3d-flipbook/dist/styles.css";

/**
 * Tarz catalogue — drop-in A4 flipbook.
 *
 * Place any images (png / jpg / jpeg / webp / avif — any aspect ratio,
 * original filenames kept) inside `public/catalogue/source/` and they
 * become the catalogue. Each image is composited in the browser onto a
 * true A4 page (1240 x 1754, 210 x 297 mm @ 150 dpi) with the brand ink
 * background, a gold plate frame and a page-number badge, so nothing
 * ever distorts inside the book.
 *
 * Page order = filename order (natural sort). To pin an order, prefix
 * files with numbers (01-…, 02-…, 03-…). If the folder is empty the
 * book falls back to the pre-rendered pages in /catalogue/pages/.
 *
 * NOTE on sizing: react-3d-flipbook ignores percentage strings for
 * width/height (falls back to a fixed 800x600), so we measure the
 * wrapper with a ResizeObserver and pass explicit pixel dimensions
 * that respect the A4 page aspect ratio. Mobile switches to
 * single-page mode automatically.
 */
const LEGACY_PAGES = 25;
const PAGE_W = 1240;
const PAGE_H = 1754;
const SINGLE_ASPECT = PAGE_W / PAGE_H; // 0.707
const SPREAD_ASPECT = (2 * PAGE_W) / PAGE_H; // 1.414

const INK = "#14110d";
const GOLD = "#c2a278";
const JPEG_QUALITY = 0.92;
const DECODE_CONCURRENCY = 4;

/* roundRect polyfill — Safari < 16.4 / older browsers */
if (
  typeof CanvasRenderingContext2D !== "undefined" &&
  !CanvasRenderingContext2D.prototype.roundRect
) {
  (CanvasRenderingContext2D.prototype as unknown as {
    roundRect: (x: number, y: number, w: number, h: number, r: number) => CanvasRenderingContext2D;
  }).roundRect = function (
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ) {
    const rad = Math.min(r, w / 2, h / 2);
    this.moveTo(x + rad, y);
    this.arcTo(x + w, y, x + w, y + h, rad);
    this.arcTo(x + w, y + h, x, y + h, rad);
    this.arcTo(x, y + h, x, y, rad);
    this.arcTo(x, y, x + w, y, rad);
    this.closePath();
    return this;
  };
}

/* ---------- A4 compositor ---------- */

const loadImage = (src: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`failed: ${src}`));
    img.src = src;
  });

/** Fit any image onto a true A4 canvas and return a blob URL. */
async function compositeA4(src: string, index: number, total: number): Promise<string> {
  const img = await loadImage(src);
  const canvas = document.createElement("canvas");
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext("2d")!;

  try {
    await document.fonts.load('500 22px "IBM Plex Mono"');
  } catch {
    /* fall back to system monospace */
  }

  // ink page — letterbox bars melt into the dark photography
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);

  // contain-fit the artwork, centred
  const scale = Math.min(PAGE_W / img.naturalWidth, PAGE_H / img.naturalHeight);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const x = Math.round((PAGE_W - w) / 2);
  const y = Math.round((PAGE_H - h) / 2);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, x, y, w, h);

  // gold plate frame — same inset on every page, like a print margin
  ctx.strokeStyle = "rgba(194, 162, 120, 0.38)";
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, PAGE_W - 52, PAGE_H - 52);

  // page-number badge, bottom-right
  const label = `${String(index + 1).padStart(2, "0")} / ${total}`;
  ctx.font = '500 22px "IBM Plex Mono", ui-monospace, monospace';
  const tw = ctx.measureText(label).width;
  const bw = tw + 40;
  const bh = 48;
  const bx = PAGE_W - 26 - 22 - bw;
  const by = PAGE_H - 26 - 22 - bh;
  ctx.fillStyle = "rgba(20, 17, 13, 0.72)";
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(194, 162, 120, 0.55)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(bx + 0.5, by + 0.5, bw - 1, bh - 1, 24);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, bx + bw / 2, by + bh / 2 + 1);

  const blob = await new Promise<Blob | null>((res) =>
    canvas.toBlob(res, "image/jpeg", JPEG_QUALITY),
  );
  if (!blob) throw new Error(`encode failed: ${src}`);
  return URL.createObjectURL(blob);
}

/** Placeholder page for an image that failed to load. */
async function compositeMissing(src: string, index: number, total: number): Promise<string> {
  const canvas = document.createElement("canvas");
  canvas.width = PAGE_W;
  canvas.height = PAGE_H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, PAGE_W, PAGE_H);
  ctx.strokeStyle = "rgba(194, 162, 120, 0.38)";
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, PAGE_W - 52, PAGE_H - 52);
  ctx.fillStyle = "#6b6457";
  ctx.textAlign = "center";
  ctx.font = '400 26px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText("IMAGE COULD NOT BE READ", PAGE_W / 2, PAGE_H / 2 - 18);
  ctx.font = '400 20px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText(src.split("/").pop() || "", PAGE_W / 2, PAGE_H / 2 + 24);
  ctx.fillStyle = GOLD;
  ctx.font = '500 22px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText(`${String(index + 1).padStart(2, "0")} / ${total}`, PAGE_W / 2, PAGE_H - 74);
  const blob = await new Promise<Blob | null>((res) =>
    canvas.toBlob(res, "image/jpeg", 0.85),
  );
  return blob ? URL.createObjectURL(blob) : src;
}

/* ---------- page source loading ---------- */

interface SourceState {
  pages: FlipbookPage[];
  total: number;
  loading: boolean;
}

async function loadDropInPages(): Promise<string[]> {
  const res = await fetch("/api/catalogue-pages", { cache: "no-store" });
  if (!res.ok) throw new Error("catalogue list unavailable");
  const data: { pages?: string[] } = await res.json();
  return data.pages ?? [];
}

/* ---------- component ---------- */

export default function CatalogueFlipbook() {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  const wrapRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [state, setState] = useState<SourceState>({
    pages: [],
    total: 0,
    loading: true,
  });
  const [bound, setBound] = useState(0); // pages composited so far

  // 1) list the drop-in folder, 2) composite each image to A4
  useEffect(() => {
    let cancelled = false;
    const created: string[] = [];

    (async () => {
      try {
        const urls = await loadDropInPages();

        if (urls.length === 0) {
          // fall back to the pre-rendered pages
          setState({
            pages: Array.from({ length: LEGACY_PAGES }, (_, i) => ({
              src: `/catalogue/pages/page-${String(i + 1).padStart(2, "0")}.jpg`,
              title: `Page ${i + 1}`,
            })),
            total: LEGACY_PAGES,
            loading: false,
          });
          return;
        }

        const total = urls.length;
        const results: string[] = new Array(total).fill("");
        let cursor = 0;
        let done = 0;

        const worker = async () => {
          while (cursor < total) {
            const i = cursor++;
            try {
              results[i] = await compositeA4(urls[i], i, total);
            } catch {
              results[i] = await compositeMissing(urls[i], i, total);
            }
            done += 1;
            if (!cancelled) setBound(done);
          }
        };

        await Promise.all(
          Array.from({ length: Math.min(DECODE_CONCURRENCY, total) }, worker),
        );

        if (cancelled) {
          results.forEach((u) => u && URL.revokeObjectURL(u));
          return;
        }

        created.push(...results.filter(Boolean));
        setState({
          pages: results.map((src, i) => ({ src, title: `Page ${i + 1}` })),
          total,
          loading: false,
        });
      } catch {
        if (!cancelled) {
          // network failure — fall back to the pre-rendered pages
          setState({
            pages: Array.from({ length: LEGACY_PAGES }, (_, i) => ({
              src: `/catalogue/pages/page-${String(i + 1).padStart(2, "0")}.jpg`,
              title: `Page ${i + 1}`,
            })),
            total: LEGACY_PAGES,
            loading: false,
          });
        }
      }
    })();

    return () => {
      cancelled = true;
      created.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  // measure the wrapper
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      // snap to 8px steps to avoid re-initialising the book on every pixel
      const w = Math.floor(r.width / 8) * 8;
      const h = Math.floor(r.height / 8) * 8;
      setBox((prev) =>
        prev && Math.abs(prev.w - w) < 9 && Math.abs(prev.h - h) < 9
          ? prev
          : { w, h },
      );
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const size = useMemo(() => {
    if (!box || box.w < 40 || box.h < 40) return null;
    const single = box.w < 768;
    const aspect = single ? SINGLE_ASPECT : SPREAD_ASPECT;
    let w = box.w;
    let h = w / aspect;
    if (h > box.h) {
      h = box.h;
      w = h * aspect;
    }
    return { w: Math.round(w), h: Math.round(h), single };
  }, [box]);

  const progressText = state.loading
    ? state.total > 0 && bound > 0
      ? `Binding the catalogue… ${bound} / ${state.total}`
      : "Binding the catalogue…"
    : null;

  return (
    <div
      ref={wrapRef}
      className="mx-auto h-[74vh] w-full max-w-5xl md:h-[84vh]"
    >
      {size && !state.loading && state.pages.length > 0 ? (
        <Flipbook
          key={`${size.w}x${size.h}-${state.pages.length}`}
          pages={state.pages}
          width={size.w}
          height={size.h}
          skin={isLight ? "light" : "dark"}
          backgroundColor={isLight ? "#ece6d9" : "#14110d"}
          lightColor={0xc2a278}
          lightIntensity={0.6}
          pageRoughness={0.55}
          pageMetalness={0.05}
          shadows
          shadowOpacity={0.35}
          cameraFov={42}
          singlePageMode={size.single}
          singlePageModeIfMobile
          sound={false}
          cover
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center border border-line bg-surface">
          <p className="animate-pulse font-mono text-xs tracking-[0.3em] text-bone-dim uppercase">
            {progressText ?? "Binding the catalogue…"}
          </p>
        </div>
      )}
    </div>
  );
}