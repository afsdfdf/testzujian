import type { CSSProperties, ReactNode } from "react";

import styles from "@/components/fixed-slice-frame.module.css";

type SlicePaths = {
  bottom: string;
  bottomLeft: string;
  bottomRight: string;
  left: string;
  right: string;
  top: string;
  topLeft: string;
  topRight: string;
};

type CenterFill =
  | {
      image: string;
      mode?: "repeat" | "stretch";
    }
  | undefined;

export type FixedSliceFrameProps = {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  contentPadding?: number;
  edgeOverlap?: number;
  fill?: string;
  frameSize: number;
  slices: SlicePaths;
  centerFill?: CenterFill;
  style?: CSSProperties;
};

export function FixedSliceFrame({
  children,
  className,
  contentClassName,
  contentPadding = 0,
  edgeOverlap = 0,
  fill,
  frameSize,
  slices,
  centerFill,
  style,
}: FixedSliceFrameProps) {
  const containerStyle = {
    "--fixed-slice-content-padding": `${contentPadding}px`,
    "--fixed-slice-edge-overlap": `${edgeOverlap}px`,
    "--fixed-slice-size": `${frameSize}px`,
    ...(fill ? { background: fill } : {}),
    ...style,
  } as CSSProperties;

  const centerStyle = centerFill
    ? ({
        backgroundImage: `url('${centerFill.image}')`,
        backgroundRepeat: centerFill.mode === "repeat" ? "repeat" : "no-repeat",
        backgroundSize: centerFill.mode === "repeat" ? `${frameSize}px ${frameSize}px` : "100% 100%",
      } as CSSProperties)
    : undefined;

  return (
    <div className={[styles.frame, className].filter(Boolean).join(" ")} style={containerStyle}>
      {centerFill ? <div aria-hidden="true" className={styles.centerFill} style={centerStyle} /> : null}

      <div aria-hidden="true" className={styles.frameLayer}>
        <span className={[styles.slice, styles.cornerTopLeft].join(" ")} style={{ backgroundImage: `url('${slices.topLeft}')` }} />
        <span className={[styles.slice, styles.cornerTopRight].join(" ")} style={{ backgroundImage: `url('${slices.topRight}')` }} />
        <span className={[styles.slice, styles.cornerBottomLeft].join(" ")} style={{ backgroundImage: `url('${slices.bottomLeft}')` }} />
        <span className={[styles.slice, styles.cornerBottomRight].join(" ")} style={{ backgroundImage: `url('${slices.bottomRight}')` }} />
        <span className={[styles.slice, styles.edgeTop].join(" ")} style={{ backgroundImage: `url('${slices.top}')` }} />
        <span className={[styles.slice, styles.edgeBottom].join(" ")} style={{ backgroundImage: `url('${slices.bottom}')` }} />
        <span className={[styles.slice, styles.edgeLeft].join(" ")} style={{ backgroundImage: `url('${slices.left}')` }} />
        <span className={[styles.slice, styles.edgeRight].join(" ")} style={{ backgroundImage: `url('${slices.right}')` }} />
      </div>

      <div className={[styles.content, contentClassName].filter(Boolean).join(" ")}>{children}</div>
    </div>
  );
}
