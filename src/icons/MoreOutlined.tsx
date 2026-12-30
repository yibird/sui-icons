import { AntdIcon } from "../components/AntdIcon";
import type { AntdIconProps, IconDefinition } from "../types";

const iconDef: IconDefinition = {
  name: "more",
  theme: "outlined",
  icon: {"tag":"svg","attrs":{"viewBox":"64 64 896 896","focusable":"false"},"children":[{"tag":"path","attrs":{"d":"M456 231a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0z"}}]},
};

export function MoreOutlined(props: AntdIconProps) {
  return <AntdIcon {...props} icon={iconDef} />;
}

export default MoreOutlined;
