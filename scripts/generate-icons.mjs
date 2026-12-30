import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const allIcons = require("@ant-design/icons-svg");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "src", "icons");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const names = Object.keys(allIcons).toSorted();

function serializeTwoTone(fn) {
  const sentinelPrimary = "__SUI_PRIMARY__";
  const sentinelSecondary = "__SUI_SECONDARY__";
  const tree = fn(sentinelPrimary, sentinelSecondary);
  const raw = JSON.stringify(tree);
  return `(primaryColor, secondaryColor) => (${raw
    .replaceAll(`"${sentinelPrimary}"`, "primaryColor")
    .replaceAll(`"${sentinelSecondary}"`, "secondaryColor")})`;
}

const exportsLines = [];

for (const name of names) {
  const def = allIcons[name];
  const iconExpr =
    typeof def.icon === "function" ? serializeTwoTone(def.icon) : JSON.stringify(def.icon);

  const code = `import { AntdIcon } from "../components/AntdIcon";
import type { AntdIconProps, IconDefinition } from "../types";

const iconDef: IconDefinition = {
  name: ${JSON.stringify(def.name)},
  theme: ${JSON.stringify(def.theme)},
  icon: ${iconExpr},
};

export function ${name}(props: AntdIconProps) {
  return <AntdIcon {...props} icon={iconDef} />;
}

export default ${name};
`;
  fs.writeFileSync(path.join(outDir, `${name}.tsx`), code, "utf8");
  exportsLines.push(`export { ${name} } from "./${name}";`);
}

fs.writeFileSync(path.join(outDir, "index.ts"), `${exportsLines.join("\n")}\n`, "utf8");
console.log(`Generated ${names.length} icon components into src/icons/`);
