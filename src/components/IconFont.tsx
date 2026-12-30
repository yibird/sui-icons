import { Show } from "solid-js";
import { useIconContext } from "../context";
import type { IconFontOptions, IconFontProps } from "../types";
import { cx } from "../utils";
import { Icon } from "./Icon";

const loadedScripts = new Set<string>();

function loadScriptUrls(urls: string[], nonce?: string): void {
  if (typeof document === "undefined") return;
  for (const raw of urls) {
    const url = raw.trim();
    if (!url || loadedScripts.has(url)) continue;
    loadedScripts.add(url);
    const script = document.createElement("script");
    script.src = url;
    script.setAttribute("data-namespace", url);
    if (nonce) script.setAttribute("nonce", nonce);
    document.body.appendChild(script);
  }
}

export function createFromIconfontCN(options: IconFontOptions = {}) {
  const urls = Array.isArray(options.scriptUrl)
    ? options.scriptUrl
    : options.scriptUrl
      ? [options.scriptUrl]
      : [];

  if (urls.length > 0) {
    loadScriptUrls(urls);
  }

  return function IconFont(props: IconFontProps) {
    const ctx = useIconContext();
    if (urls.length > 0 && ctx().csp?.nonce) {
      loadScriptUrls(urls, ctx().csp?.nonce);
    }

    const common = options.extraCommonProps ?? {};
    const mergedClass = () => cx(common.class as string | undefined, props.class);
    const mergedViewBox = () => props.viewBox ?? (common.viewBox as string | undefined);

    return (
      <Icon
        viewBox={mergedViewBox()}
        class={mergedClass()}
        style={props.style ?? (common.style as IconFontProps["style"])}
        spin={props.spin ?? (common.spin as boolean | undefined)}
        rotate={props.rotate ?? (common.rotate as number | undefined)}
        tabIndex={props.tabIndex}
        ariaLabel={props.ariaLabel ?? props["aria-label"] ?? props.type}
        aria-hidden={props["aria-hidden"]}
        onClick={props.onClick}
      >
        <Show when={props.children} fallback={props.type ? <use href={`#${props.type}`} /> : null}>
          {props.children}
        </Show>
      </Icon>
    );
  };
}
