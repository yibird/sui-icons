import { AntdIcon } from "../components/AntdIcon";
import type { AntdIconProps, IconDefinition } from "../types";

const iconDef: IconDefinition = {
  name: "eleven-labs",
  theme: "filled",
  icon: {"tag":"svg","attrs":{"viewBox":"64 64 896 896","focusable":"false"},"children":[{"tag":"path","attrs":{"d":"M235.86 64v896h184.12V64zm368.16 0v896h184.12V64z"}}]},
};

export function ElevenLabsFilled(props: AntdIconProps) {
  return <AntdIcon {...props} icon={iconDef} />;
}

export default ElevenLabsFilled;
