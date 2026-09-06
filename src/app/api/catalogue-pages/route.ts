import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

/**
 * Tarz — drop-in catalogue images.
 * Lists every image the client places in `public/catalouge/source/`.
 * Order = filename order (natural sort), so numbered prefixes control
 * the page sequence. No renaming or resizing needed — the flipbook
 * composites each image onto an A4 page in the browser.
 */
export const dynamic = "force-dynamic";

const ALLOWED = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);

export async function GET() {
  try {
    const dir = path.join(process.cwd(), "public", "catalogue", "source");
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const files = entries
      .filter(
        (e) =>
          e.isFile() && ALLOWED.has(path.extname(e.name).toLowerCase()),
      )
      .map((e) => e.name)
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }),
      );

    return NextResponse.json({
      pages: files.map((f) => `/catalogue/source/${encodeURIComponent(f)}`),
      names: files,
    });
  } catch {
    // folder missing or unreadable — caller falls back to legacy pages
    return NextResponse.json({ pages: [], names: [] });
  }
}