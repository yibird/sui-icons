import type { IconContextValue } from "./types";

const injectedKeys = new Set<string>();

function buildCss(prefixCls: string, layer?: string): string {
  const rules = [
    `.${prefixCls}{display:inline-flex;align-items:center;color:inherit;font-style:normal;line-height:0;text-align:center;text-transform:none;vertical-align:-0.125em;text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;}`,
    `.${prefixCls} svg{display:inline-block;}`,
    `.${prefixCls}-spin,.${prefixCls}-spin svg{animation:suiLoadingCircle 1s infinite linear;}`,
    `@keyframes suiLoadingCircle{100%{transform:rotate(360deg);}}`,
  ].join("");
  return layer ? `@layer ${layer}{${rules}}` : rules;
}

export function ensureIconStyles(ctx: IconContextValue): void {
  if (ctx.zeroRuntime || typeof document === "undefined") return;
  const prefixCls = ctx.prefixCls || "anticon";
  const layer = ctx.layer;
  const key = layer ? `${prefixCls}@${layer}` : prefixCls;
  if (injectedKeys.has(key)) return;
  injectedKeys.add(key);

  if (document.querySelector(`style[data-sui-icon="${key}"]`)) return;

  const style = document.createElement("style");
  style.setAttribute("data-sui-icon", key);
  if (ctx.csp?.nonce) {
    style.setAttribute("nonce", ctx.csp.nonce);
  }
  style.textContent = buildCss(prefixCls, layer);
  document.head.appendChild(style);
}
