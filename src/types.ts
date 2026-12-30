import type { Component } from "solid-js";
import type { JSX } from "@solidjs/web";

export type TwoToneColor = string | [string, string];

export interface AbstractNode {
  tag: string;
  attrs: Record<string, string>;
  children?: AbstractNode[];
}

export interface IconDefinition {
  name: string;
  theme: "outlined" | "filled" | "twotone";
  icon: AbstractNode | ((primaryColor: string, secondaryColor: string) => AbstractNode);
}

export interface IconContextValue {
  prefixCls?: string;
  rootClass?: string;
  csp?: { nonce?: string };
  layer?: string;
  zeroRuntime?: boolean;
}

export interface CustomIconComponentProps {
  width?: string | number;
  height?: string | number;
  fill?: string;
  viewBox?: string;
  class?: string;
  style?: JSX.CSSProperties | string;
}

export interface IconBaseProps {
  class?: string;
  style?: JSX.CSSProperties | string;
  spin?: boolean;
  rotate?: number;
  tabIndex?: number;
  onClick?: (e: MouseEvent) => void;
  ariaLabel?: string;
  "aria-label"?: string;
  "aria-hidden"?: boolean | "true" | "false";
}

export interface IconProps extends IconBaseProps {
  component?: Component<CustomIconComponentProps>;
  viewBox?: string;
  children?: JSX.Element;
}

export interface AntdIconProps extends IconBaseProps {
  twoToneColor?: TwoToneColor;
}

export interface IconFontOptions {
  scriptUrl?: string | string[];
  extraCommonProps?: Record<string, unknown>;
}

export interface IconFontProps extends IconProps {
  type?: string;
}
