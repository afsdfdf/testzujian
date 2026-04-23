import type { CSSProperties, ReactNode } from "react";

import { FixedSliceFrame } from "@/components/fixed-slice-frame";

type BorderPreset = {
  description: string;
  fill?: string;
  height: number;
  label: string;
  slice: number;
  src: string;
  title: string;
  width: number | string;
};

type ShowcaseProps = {
  presets: {
    orangeMedium: string;
    purpleMedium: string;
    tabOutline: string;
    tabSelected: string;
    sourceBox10: string;
    sourceBox11: string;
    sourceRect36: string;
  };
};

type SourceFrameCardProps = {
  centerFill?: string;
  children: ReactNode;
  description: string;
  fill?: string;
  frameSize: number;
  generatedKey: string;
  height: number;
  label: string;
  sourceFile: string;
  title: string;
  width: number | string;
};

function BorderImageFrame({
  children,
  fill = "#0b0b0f",
  height,
  slice,
  src,
  width,
}: BorderPreset & { children: ReactNode }) {
  const style = {
    width,
    height,
    border: `${slice}px solid transparent`,
    borderImageSource: `url("${src}")`,
    borderImageSlice: `${slice} fill`,
    borderImageWidth: `${slice}px`,
    borderImageRepeat: "stretch",
    background: fill,
  } as CSSProperties;

  return (
    <div style={style} className="flex items-center justify-center overflow-hidden">
      {children}
    </div>
  );
}

function PresetCard({ preset }: { preset: BorderPreset }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-[#111111] p-4">
      <div className="mb-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-white">{preset.title}</h3>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-zinc-500">
            slice {preset.slice}px
          </span>
        </div>
        <p className="mt-1 text-sm text-zinc-500">{preset.description}</p>
        <p className="mt-2 text-xs text-zinc-600">{preset.label}</p>
      </div>

      <BorderImageFrame {...preset}>
        <div className="text-center text-sm text-zinc-300">
          <div className="font-medium text-white">{preset.title}</div>
          <div className="mt-1 text-zinc-500">
            {typeof preset.width === "number"
              ? `${preset.width} x ${preset.height}`
              : `full x ${preset.height}`}
          </div>
        </div>
      </BorderImageFrame>
    </div>
  );
}

function getGeneratedSlices(key: string) {
  const base = `/source-slices-8/generated/${key}`;
  return {
    bottom: `${base}/bottom.png`,
    bottomLeft: `${base}/bottom-left.png`,
    bottomRight: `${base}/bottom-right.png`,
    left: `${base}/left.png`,
    right: `${base}/right.png`,
    top: `${base}/top.png`,
    topLeft: `${base}/top-left.png`,
    topRight: `${base}/top-right.png`,
  };
}

function SourceFrameCard({
  centerFill,
  children,
  description,
  fill = "#0b0b0f",
  frameSize,
  generatedKey,
  height,
  label,
  sourceFile,
  title,
  width,
}: SourceFrameCardProps) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-[#111111] p-4">
      <div className="mb-4">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-zinc-500">
            slice {frameSize}px
          </span>
        </div>
        <p className="mt-1 text-sm text-zinc-500">{description}</p>
        <p className="mt-2 text-xs text-zinc-600">{label}</p>
        <p className="mt-1 text-xs text-zinc-600">{sourceFile}</p>
      </div>

      <div className="relative">
        <FixedSliceFrame
          fill={fill}
          frameSize={frameSize}
          slices={getGeneratedSlices(generatedKey)}
          centerFill={centerFill ? { image: centerFill, mode: "stretch" } : undefined}
          style={{ width, height }}
        >
          {children}
        </FixedSliceFrame>
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-0 right-0 border-t border-dashed border-white/15"
            style={{ top: frameSize }}
          />
          <div
            className="absolute left-0 right-0 border-t border-dashed border-white/15"
            style={{ bottom: frameSize }}
          />
          <div
            className="absolute top-0 bottom-0 border-l border-dashed border-white/15"
            style={{ left: frameSize }}
          />
          <div
            className="absolute top-0 bottom-0 border-l border-dashed border-white/15"
            style={{ right: frameSize }}
          />
        </div>
      </div>
    </div>
  );
}

export function BorderFrameShowcase({ presets }: ShowcaseProps) {
  const commonSizes: BorderPreset[] = [
    {
      title: "Panel Frame / 320 x 180",
      description:
        "From the tab outline asset in the reference board. Good for cards and small dialog shells.",
      label: "tab_outline_wide_dark",
      src: presets.tabOutline,
      slice: 18,
      width: 320,
      height: 180,
      fill: "#08080a",
    },
    {
      title: "Selected Tab Frame / 420 x 180",
      description:
        "Uses the selected tab frame as a stretchable border shell for compact feature panels.",
      label: "tab_home_selected_frame",
      src: presets.tabSelected,
      slice: 18,
      width: 420,
      height: 180,
      fill: "#12110f",
    },
    {
      title: "Purple Frame / 640 x 220",
      description:
        "Mapped from the dark purple button family and turned into a fixed-thickness medium panel frame.",
      label: "button_purple_medium_state_01",
      src: presets.purpleMedium,
      slice: 14,
      width: 640,
      height: 220,
      fill: "#0b0b0f",
    },
    {
      title: "Orange Frame / 960 x 540",
      description:
        "Uses the orange frame language from the screenshots for a 16:9 hero-size border demo.",
      label: "button_orange_medium_state_01",
      src: presets.orangeMedium,
      slice: 14,
      width: 960,
      height: 540,
      fill: "#120d09",
    },
  ];

  return (
    <section className="rounded-[28px] border border-white/10 bg-[#0f0f0f] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.24)] md:p-5">
      <div className="mb-4">
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
          Sliceable Borders
        </p>
        <h2 className="mt-1 text-2xl font-semibold text-white">
          Resizable Border Components
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          These border demos are built from the current asset bundle and the raw
          source files. The goal is stretchable containers with fixed border
          thickness.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {commonSizes.map((preset) => (
          <PresetCard key={preset.title} preset={preset} />
        ))}
      </div>

      <div className="mt-6">
        <div className="mb-4">
          <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
            Source Slices (8)
          </p>
          <h3 className="mt-1 text-xl font-semibold text-white">Raw Slice Analysis</h3>
          <p className="mt-2 text-sm text-zinc-400">
            These three frames now use real cropped slice PNGs exported from the original
            square source files instead of repeating the full image as a background.
          </p>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <SourceFrameCard
            generatedKey="button-box-10"
            frameSize={20}
            width={360}
            height={180}
            fill="#0b0b0e"
            title="Button Box Backup 10 / Line Frame"
            description="Square source frame rebuilt from 4 corners and 4 middle edge slices."
            label="generated/button-box-10/*.png"
            sourceFile="PC端-网站设计_slices (8)/按钮盒子备份 10.png"
          >
            <div className="grid h-full w-full grid-cols-[1fr_1fr]">
              <div className="flex items-center justify-center border-r border-white/10 text-sm text-zinc-300">
                Left Slot
              </div>
              <div className="flex items-center justify-center text-sm text-zinc-300">
                Right Slot
              </div>
            </div>
          </SourceFrameCard>

          <SourceFrameCard
            generatedKey="button-box-11"
            centerFill="/source-slices-8/generated/button-box-11/center.png"
            frameSize={22}
            width={420}
            height={240}
            fill="#09090c"
            title="Button Box Backup 11 / Border"
            description="Dialog-style frame rebuilt from real corner and edge crops, with the source center fill preserved."
            label="generated/button-box-11/*.png"
            sourceFile="PC端-网站设计_slices (8)/按钮盒子备份 11.png"
          >
            <div className="p-6 text-center text-sm text-zinc-300">
              Panel border with inner decorative lines
            </div>
          </SourceFrameCard>

          <div className="rounded-[24px] border border-white/10 bg-[#111111] p-4">
            <div className="mb-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-white">
                  Rectangle 36 / Compact Border
                </h3>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-zinc-500">
                  slice 14px
                </span>
              </div>
              <p className="mt-1 text-sm text-zinc-500">
                Compact shield border rebuilt from real cropped slices, suitable for badge and small card sizes.
              </p>
              <p className="mt-2 text-xs text-zinc-600">generated/rectangle-36/*.png</p>
              <p className="mt-1 text-xs text-zinc-600">
                PC端-网站设计_slices (8)/矩形 36.png
              </p>
            </div>

            <div className="space-y-3">
              <div className="relative">
                <FixedSliceFrame
                  fill="#09090c"
                  frameSize={14}
                  slices={getGeneratedSlices("rectangle-36")}
                  centerFill={{ image: "/source-slices-8/generated/rectangle-36/center.png", mode: "stretch" }}
                  style={{ width: 180, height: 72 }}
                >
                  <div className="flex h-full items-center justify-center text-sm text-zinc-300">
                    Badge
                  </div>
                </FixedSliceFrame>
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-0 right-0 border-t border-dashed border-white/15" style={{ top: 14 }} />
                  <div className="absolute left-0 right-0 border-t border-dashed border-white/15" style={{ bottom: 14 }} />
                  <div className="absolute top-0 bottom-0 border-l border-dashed border-white/15" style={{ left: 14 }} />
                  <div className="absolute top-0 bottom-0 border-l border-dashed border-white/15" style={{ right: 14 }} />
                </div>
              </div>

              <div className="relative">
                <FixedSliceFrame
                  fill="#09090c"
                  frameSize={14}
                  slices={getGeneratedSlices("rectangle-36")}
                  centerFill={{ image: "/source-slices-8/generated/rectangle-36/center.png", mode: "stretch" }}
                  style={{ width: 240, height: 110 }}
                >
                  <div className="flex h-full items-center justify-center text-sm text-zinc-300">
                    Small Card
                  </div>
                </FixedSliceFrame>
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute left-0 right-0 border-t border-dashed border-white/15" style={{ top: 14 }} />
                  <div className="absolute left-0 right-0 border-t border-dashed border-white/15" style={{ bottom: 14 }} />
                  <div className="absolute top-0 bottom-0 border-l border-dashed border-white/15" style={{ left: 14 }} />
                  <div className="absolute top-0 bottom-0 border-l border-dashed border-white/15" style={{ right: 14 }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
