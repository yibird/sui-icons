import { createContext, createMemo, useContext } from "solid-js";
import type { JSX } from "@solidjs/web";
import type { IconContextValue } from "./types";

export const IconContext = createContext<() => IconContextValue>(() => ({}));

export interface IconContextProviderProps extends IconContextValue {
  children?: JSX.Element;
}

export function IconContextProvider(props: IconContextProviderProps) {
  const parent = useContext(IconContext);
  const value = createMemo<IconContextValue>(() => {
    const base = parent();
    return {
      prefixCls: props.prefixCls ?? base.prefixCls,
      rootClass: props.rootClass ?? base.rootClass,
      csp: props.csp ?? base.csp,
      layer: props.layer ?? base.layer,
      zeroRuntime: props.zeroRuntime ?? base.zeroRuntime,
    };
  });

  return <IconContext value={value}>{props.children}</IconContext>;
}

export function useIconContext(): () => IconContextValue {
  return useContext(IconContext);
}
