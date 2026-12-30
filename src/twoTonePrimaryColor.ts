import { createSignal } from "solid-js";
import type { TwoToneColor } from "./types";

const DEFAULT_PRIMARY = "#1677ff";

const [globalPrimary, setGlobalPrimary] = createSignal<string>(DEFAULT_PRIMARY);
const [globalSecondary, setGlobalSecondary] = createSignal<string | undefined>(undefined);

function parseHex(color: string): [number, number, number] | null {
  const hex = color.trim().replace(/^#/, "");
  if (hex.length === 3) {
    const r = Number.parseInt(hex[0] + hex[0], 16);
    const g = Number.parseInt(hex[1] + hex[1], 16);
    const b = Number.parseInt(hex[2] + hex[2], 16);
    return Number.isNaN(r + g + b) ? null : [r, g, b];
  }
  if (hex.length === 6) {
    const r = Number.parseInt(hex.slice(0, 2), 16);
    const g = Number.parseInt(hex.slice(2, 4), 16);
    const b = Number.parseInt(hex.slice(4, 6), 16);
    return Number.isNaN(r + g + b) ? null : [r, g, b];
  }
  return null;
}

function toHex(value: number): string {
  return Math.max(0, Math.min(255, Math.round(value)))
    .toString(16)
    .padStart(2, "0");
}

function mixLight(channel: number): number {
  return channel + (255 - channel) * 0.85;
}

export function deriveSecondaryColor(primary: string): string {
  const rgb = parseHex(primary);
  if (!rgb) return "#e6f4ff";
  return `#${toHex(mixLight(rgb[0]))}${toHex(mixLight(rgb[1]))}${toHex(mixLight(rgb[2]))}`;
}

export function setTwoToneColor(color: TwoToneColor): void {
  if (Array.isArray(color)) {
    setGlobalPrimary(color[0]);
    setGlobalSecondary(color[1]);
  } else {
    setGlobalPrimary(color);
    setGlobalSecondary(undefined);
  }
}

export function getTwoToneColor(): TwoToneColor {
  const primary = globalPrimary();
  const secondary = globalSecondary();
  return secondary ? [primary, secondary] : primary;
}

export function resolveTwoToneColors(override?: TwoToneColor): [string, string] {
  if (Array.isArray(override)) {
    return [override[0], override[1]];
  }
  if (typeof override === "string") {
    return [override, deriveSecondaryColor(override)];
  }
  const primary = globalPrimary();
  return [primary, globalSecondary() ?? deriveSecondaryColor(primary)];
}
