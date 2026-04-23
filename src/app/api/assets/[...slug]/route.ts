import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const assetsRoot = path.join(process.cwd(), "assets_bundle_png");

function getContentType(filePath: string) {
  if (filePath.endsWith(".png")) return "image/png";
  if (filePath.endsWith(".jpg") || filePath.endsWith(".jpeg")) return "image/jpeg";
  if (filePath.endsWith(".webp")) return "image/webp";
  return "application/octet-stream";
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string[] }> },
) {
  const { slug } = await params;
  const requestedPath = path.join(assetsRoot, ...slug);
  const normalizedRoot = path.resolve(assetsRoot);
  const normalizedPath = path.resolve(requestedPath);

  if (!normalizedPath.startsWith(normalizedRoot)) {
    return new NextResponse("Invalid path", { status: 400 });
  }

  try {
    const file = await fs.readFile(normalizedPath);
    return new NextResponse(file, {
      headers: {
        "Content-Type": getContentType(normalizedPath),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
