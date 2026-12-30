# @s-design/sui-icons

Ant Design icon components for **SolidJS 2.x** and **SUI**, generated from `@ant-design/icons-svg` (848+ Outlined, Filled, and TwoTone icons).

English | [简体中文](./README.zh-CN.md)

## Features

- **848+ Icons**: Full Outlined, Filled, and TwoTone sets generated from `@ant-design/icons-svg`, plus the `SuiOutlined` brand icon.
- **SolidJS 2.x Native**: Built with `solid-js` and `@solidjs/web` with reactive TwoTone colors.
- **Tree-Shakeable**: Declared `"sideEffects": false` with per-icon ESM subpath exports (`@s-design/sui-icons/icons/*`).
- **Complete API**: Includes `Icon`, `createFromIconfontCN`, `setTwoToneColor` / `getTwoToneColor`, and `IconContextProvider`.

## Installation

```bash
pnpm add @s-design/sui-icons solid-js @solidjs/web
```

> Peer dependencies: `solid-js >= 2.0.0` and `@solidjs/web >= 2.0.0`.

## Usage

### Basic

```tsx
import Icon, {
  HomeOutlined,
  LoadingOutlined,
  SettingFilled,
  SmileTwoTone,
  SuiOutlined,
  setTwoToneColor,
} from "@s-design/sui-icons";

setTwoToneColor("#1677ff");

export function App() {
  return (
    <>
      <HomeOutlined />
      <SettingFilled rotate={90} />
      <SmileTwoTone twoToneColor="#eb2f96" />
      <LoadingOutlined />
      <SuiOutlined />
      <Icon viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
      </Icon>
    </>
  );
}
```

### On-Demand Subpath Import

```tsx
import HomeOutlined from "@s-design/sui-icons/icons/HomeOutlined";
```

### iconfont.cn

```tsx
import { createFromIconfontCN } from "@s-design/sui-icons";

const IconFont = createFromIconfontCN({
  scriptUrl: "//at.alicdn.com/t/font_1788044_0dwu4guekcwr.js",
});

export function Demo() {
  return <IconFont type="icon-example" />;
}
```

### Context Configuration

```tsx
import { HomeOutlined, IconContextProvider } from "@s-design/sui-icons";

export function Demo() {
  return (
    <IconContextProvider prefixCls="sicon" rootClass="custom-icon">
      <HomeOutlined />
    </IconContextProvider>
  );
}
```

## Scripts

- `pnpm generate` — regenerate `src/icons/*` from `@ant-design/icons-svg`
- `pnpm typecheck` — run TypeScript type checking
- `pnpm test` — run Vitest unit tests
- `pnpm check` — run lint and format checks
- `pnpm build` — build ESM modules and `.d.ts` files into `es/`
- `pnpm check:pkg` — validate package exports with `publint`

## License

[MIT](./LICENSE) © 2026 zchengfeng
