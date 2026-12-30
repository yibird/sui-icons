import type { JSX } from "@solidjs/web";
import type { AbstractNode } from "./types";

const SVG_NS = "http://www.w3.org/2000/svg";

export function cx(...values: Array<string | false | null | undefined>): string {
  let out = "";
  for (let i = 0; i < values.length; i++) {
    const v = values[i];
    if (!v) continue;
    out = out ? `${out} ${v}` : v;
  }
  return out;
}

function parseStyleString(raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of raw.split(";")) {
    const idx = part.indexOf(":");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key && val) out[key] = val;
  }
  return out;
}

export function mergeSvgStyle(
  rotate?: number,
  extra?: JSX.CSSProperties
): JSX.CSSProperties | undefined {
  if (!rotate && !extra) return undefined;
  const rotateStyle: JSX.CSSProperties | undefined = rotate
    ? { transform: `rotate(${rotate}deg)` }
    : undefined;
  if (!rotateStyle) return extra;
  if (!extra) return rotateStyle;
  return { ...rotateStyle, ...extra };
}

export function mergeRootStyle(
  style?: JSX.CSSProperties | string
): JSX.CSSProperties | string | undefined {
  if (!style) return undefined;
  if (typeof style === "string") return parseStyleString(style);
  return style;
}

export function normalizeAriaHidden(
  value?: boolean | "true" | "false"
): "true" | "false" | undefined {
  if (value === undefined) return undefined;
  return value === true || value === "true" ? "true" : "false";
}

export function buildSvgElement(node: AbstractNode, attrs?: Record<string, string>): SVGElement {
  const el = document.createElementNS(SVG_NS, node.tag);
  for (const [k, v] of Object.entries(node.attrs)) {
    el.setAttribute(k, v);
  }
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
  }
  if (node.children) {
    for (const child of node.children) {
      if (child.tag === "style" && child.attrs.content) {
        const styleEl = document.createElementNS(SVG_NS, "style");
        styleEl.textContent = child.attrs.content;
        el.appendChild(styleEl);
      } else {
        el.appendChild(buildSvgElement(child));
      }
    }
  }
  return el;
}
