# @s-design/sui-icons

面向 **SolidJS 2.x** 与 **SUI** 的 Ant Design 图标库，基于 `@ant-design/icons-svg` 生成（内置 848+ 个线框、实底与双色图标）。

[English](./README.md) | 简体中文

## 特性

- **848+ 图标**：基于 `@ant-design/icons-svg` 自动生成 Outlined、Filled 与 TwoTone 全量图标，并内置 `SuiOutlined` 品牌图标。
- **SolidJS 2.x 原生**：基于 `solid-js` 与 `@solidjs/web` 构建，支持双色主色响应式更新。
- **按需加载**：声明 `"sideEffects": false`，支持命名导入与子路径导入（`@s-design/sui-icons/icons/*`）。
- **完整 API**：提供 `Icon`、`createFromIconfontCN`、`setTwoToneColor` / `getTwoToneColor` 与 `IconContextProvider`。

## 安装

```bash
pnpm add @s-design/sui-icons solid-js @solidjs/web
```

> Peer 依赖：`solid-js >= 2.0.0` 与 `@solidjs/web >= 2.0.0`。

## 使用

### 基础用法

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

### 子路径按需引入

```tsx
import HomeOutlined from "@s-design/sui-icons/icons/HomeOutlined";
```

### 使用 iconfont.cn

```tsx
import { createFromIconfontCN } from "@s-design/sui-icons";

const IconFont = createFromIconfontCN({
  scriptUrl: "//at.alicdn.com/t/font_1788044_0dwu4guekcwr.js",
});

export function Demo() {
  return <IconFont type="icon-example" />;
}
```

### 全局前缀与上下文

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

## 常用脚本

- `pnpm generate` — 从 `@ant-design/icons-svg` 重新生成 `src/icons/*`
- `pnpm typecheck` — 运行 TypeScript 类型检查
- `pnpm test` — 运行 Vitest 单元测试
- `pnpm check` — 运行 lint 与格式化检查
- `pnpm build` — 构建 ESM 模块与 `.d.ts` 类型声明到 `es/`
- `pnpm check:pkg` — 使用 `publint` 校验包导出配置

## 开源协议

[MIT](./LICENSE) © 2026 zchengfeng
