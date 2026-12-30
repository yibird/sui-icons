import { createEffect, createMemo, Show } from "solid-js";
import { Dynamic } from "@solidjs/web";
import { useIconContext } from "../context";
import { ensureIconStyles } from "../styles";
import type { IconProps } from "../types";
import { cx, mergeRootStyle, mergeSvgStyle, normalizeAriaHidden } from "../utils";

export function Icon(props: IconProps) {
  const ctx = useIconContext();
  const prefixCls = () => ctx().prefixCls || "anticon";

  createEffect(ctx, (value) => {
    ensureIconStyles(value);
  });

  const resolvedTabIndex = () => {
    if (props.tabIndex !== undefined) return props.tabIndex;
    return props.onClick ? -1 : undefined;
  };

  const rootClass = createMemo(() =>
    cx(prefixCls(), ctx().rootClass, props.spin && `${prefixCls()}-spin`, props.class)
  );

  const rootStyle = createMemo(() => mergeRootStyle(props.style));
  const svgStyle = createMemo(() => mergeSvgStyle(props.rotate));
  const ariaLabel = () => props.ariaLabel ?? props["aria-label"];

  const ariaHidden = () =>
    ariaLabel()
      ? normalizeAriaHidden(props["aria-hidden"])
      : (normalizeAriaHidden(props["aria-hidden"]) ?? "true");

  return (
    <span
      role="img"
      aria-label={ariaLabel()}
      aria-hidden={ariaHidden()}
      tabindex={resolvedTabIndex()}
      class={rootClass()}
      style={rootStyle()}
      onClick={(e) => props.onClick?.(e)}
    >
      <Show
        when={props.component}
        fallback={
          <svg
            viewBox={props.viewBox ?? "0 0 1024 1024"}
            width="1em"
            height="1em"
            fill="currentColor"
            aria-hidden="true"
            style={svgStyle()}
          >
            {props.children}
          </svg>
        }
      >
        {(Comp) => (
          <Dynamic
            component={Comp()}
            width="1em"
            height="1em"
            fill="currentColor"
            viewBox={props.viewBox}
            style={svgStyle()}
          />
        )}
      </Show>
    </span>
  );
}

export default Icon;
