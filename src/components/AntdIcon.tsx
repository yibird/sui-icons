import { createEffect, createMemo } from "solid-js";
import { useIconContext } from "../context";
import { ensureIconStyles } from "../styles";
import { resolveTwoToneColors } from "../twoTonePrimaryColor";
import type { AntdIconProps, IconDefinition } from "../types";
import { buildSvgElement, cx, mergeRootStyle, mergeSvgStyle, normalizeAriaHidden } from "../utils";

export interface InternalAntdIconProps extends AntdIconProps {
  icon: IconDefinition;
}

export function AntdIcon(props: InternalAntdIconProps) {
  const ctx = useIconContext();
  const prefixCls = () => ctx().prefixCls || "anticon";

  createEffect(ctx, (value) => {
    ensureIconStyles(value);
  });

  const isSpin = () => Boolean(props.spin || props.icon.name === "loading");
  const resolvedTabIndex = () => {
    if (props.tabIndex !== undefined) return props.tabIndex;
    return props.onClick ? -1 : undefined;
  };

  const rootClass = createMemo(() =>
    cx(
      prefixCls(),
      ctx().rootClass,
      `${prefixCls()}-${props.icon.name}`,
      isSpin() && `${prefixCls()}-spin`,
      props.class
    )
  );

  const rootStyle = createMemo(() => mergeRootStyle(props.style));
  const svgNode = createMemo(() => {
    const def = props.icon;
    const abstract =
      typeof def.icon === "function"
        ? def.icon(...resolveTwoToneColors(props.twoToneColor))
        : def.icon;
    const el = buildSvgElement(abstract, {
      width: "1em",
      height: "1em",
      fill: "currentColor",
      "aria-hidden": "true",
      focusable: "false",
    });
    const extraStyle = mergeSvgStyle(props.rotate);
    if (extraStyle?.transform) {
      el.style.transform = String(extraStyle.transform);
    }
    return el;
  });

  return (
    <span
      role="img"
      aria-label={props.ariaLabel ?? props["aria-label"] ?? props.icon.name}
      aria-hidden={normalizeAriaHidden(props["aria-hidden"])}
      tabindex={resolvedTabIndex()}
      class={rootClass()}
      style={rootStyle()}
      onClick={(e) => props.onClick?.(e)}
    >
      {svgNode()}
    </span>
  );
}
