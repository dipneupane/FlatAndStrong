import type { CSSProperties } from "react";

export type DashRevealProps = {
  className: string;
  style: CSSProperties;
};

export function dashRevealProps(index: number, stepMs = 52): DashRevealProps {
  return {
    className: "dash-reveal",
    style: { "--dash-delay": `${index * stepMs}ms` } as CSSProperties,
  };
}
