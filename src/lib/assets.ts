import { promises as fs } from "node:fs";
import path from "node:path";
import { cache } from "react";

export type AssetRecord = {
  id: number;
  category: string;
  semantic_label: string;
  relative_path: string;
  width: number;
  height: number;
  new_filename: string;
};

const assetsImagesRoot = path.join(process.cwd(), "assets_bundle_png", "images");
const summaryPath = path.join(
  process.cwd(),
  "assets_bundle_png",
  "index",
  "bundle_summary.json",
);

async function walk(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        return walk(fullPath);
      }
      return [fullPath];
    }),
  );

  return files.flat();
}

function parseSemanticLabel(filename: string) {
  const baseName = path.basename(filename, path.extname(filename));
  const parts = baseName.split("__");
  return parts.length > 1 ? parts.at(-1) ?? null : null;
}

export const getAssetsIndex = cache(async (): Promise<AssetRecord[]> => {
  const files = await walk(assetsImagesRoot);

  return files
    .filter((file) => /\.(png|jpg|jpeg|webp)$/i.test(file))
    .map((file, index) => {
      const relativeFromImages = path.relative(assetsImagesRoot, file).replaceAll("\\", "/");
      const semanticLabel = parseSemanticLabel(file) ?? path.basename(file);
      const category = relativeFromImages.split("/")[0] ?? "unknown";

      return {
        id: index,
        category,
        semantic_label: semanticLabel,
        relative_path: `images/${relativeFromImages}`,
        width: 0,
        height: 0,
        new_filename: path.basename(file),
      };
    });
});

export const getBundleSummary = cache(async () => {
  const raw = await fs.readFile(summaryPath, "utf8");
  return JSON.parse(raw) as {
    unique_files_kept: number;
    duplicates_removed: number;
    categories: Record<string, number>;
  };
});

export function buildAssetUrl(relativePath: string) {
  return `/api/assets/${relativePath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/")}`;
}

export async function getAssetBySemanticLabel(label: string) {
  const assets = await getAssetsIndex();
  return (
    assets.find(
      (asset) =>
        asset.semantic_label === label && !asset.semantic_label.endsWith("_2x"),
    ) ?? null
  );
}
