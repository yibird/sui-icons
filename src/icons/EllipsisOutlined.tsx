import { AntdIcon } from "../components/AntdIcon";
import type { AntdIconProps, IconDefinition } from "../types";

const iconDef: IconDefinition = {
  name: "ellipsis",
  theme: "outlined",
  icon: {"tag":"svg","attrs":{"viewBox":"64 64 896 896","focusable":"false"},"children":[{"tag":"path","attrs":{"d":"M176 511a56 56 0 10112 0 56 56 0 10-112 0zm280 0a56 56 0 10112 0 56 56 0 10-112 0zm280 0a56 56 0 10112 0 56 56 0 10-112 0z"}}]},
};

export function EllipsisOutlined(props: AntdIconProps) {
  return <AntdIcon {...props} icon={iconDef} />;
}

export default EllipsisOutlined;
