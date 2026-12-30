import { AntdIcon } from "../components/AntdIcon";
import type { AntdIconProps, IconDefinition } from "../types";

const iconDef: IconDefinition = {
  name: "borderless-table",
  theme: "outlined",
  icon: {"tag":"svg","attrs":{"viewBox":"64 64 896 896","focusable":"false"},"children":[{"tag":"path","attrs":{"d":"M117 368h231v64H117zm559 0h241v64H676zm-264 0h200v64H412zm0 224h200v64H412zm264 0h241v64H676zm-559 0h231v64H117zm295-160V179h-64v666h64V592zm264-64V179h-64v666h64V432z"}}]},
};

export function BorderlessTableOutlined(props: AntdIconProps) {
  return <AntdIcon {...props} icon={iconDef} />;
}

export default BorderlessTableOutlined;
