import { AntdIcon } from "./AntdIcon";
import type { AntdIconProps, IconDefinition } from "../types";

const suiOutlinedDef: IconDefinition = {
  name: "sui",
  theme: "outlined",
  icon: {
    tag: "svg",
    attrs: { viewBox: "0 0 1024 1024", focusable: "false" },
    children: [
      {
        tag: "path",
        attrs: {
          d: "M352 320L672 704",
          stroke: "currentColor",
          "stroke-width": "148",
          "stroke-linecap": "round",
          fill: "none",
          opacity: "0.65",
        },
      },
      {
        tag: "rect",
        attrs: { x: "240", y: "208", width: "544", height: "160", rx: "80" },
      },
      {
        tag: "rect",
        attrs: { x: "240", y: "656", width: "544", height: "160", rx: "80" },
      },
    ],
  },
};

export function SuiOutlined(props: AntdIconProps) {
  return <AntdIcon {...props} icon={suiOutlinedDef} />;
}

export default SuiOutlined;
