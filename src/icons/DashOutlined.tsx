import { AntdIcon } from "../components/AntdIcon";
import type { AntdIconProps, IconDefinition } from "../types";

const iconDef: IconDefinition = {
  name: "dash",
  theme: "outlined",
  icon: {"tag":"svg","attrs":{"viewBox":"64 64 896 896","focusable":"false"},"children":[{"tag":"path","attrs":{"d":"M112 476h160v72H112zm320 0h160v72H432zm320 0h160v72H752z"}}]},
};

export function DashOutlined(props: AntdIconProps) {
  return <AntdIcon {...props} icon={iconDef} />;
}

export default DashOutlined;
