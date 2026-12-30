import { afterEach, describe, expect, it } from "vitest";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import Icon, {
  CheckCircleTwoTone,
  createFromIconfontCN,
  getTwoToneColor,
  HomeOutlined,
  IconContextProvider,
  LoadingOutlined,
  SettingFilled,
  setTwoToneColor,
  SmileTwoTone,
  SuiOutlined,
  SyncOutlined,
  type CustomIconComponentProps,
} from "../src";

let dispose: (() => void) | undefined;
let host: HTMLDivElement | undefined;

function mount(node: () => unknown) {
  host = document.createElement("div");
  document.body.appendChild(host);
  dispose = render(node as never, host);
  flush();
  return host;
}

afterEach(() => {
  dispose?.();
  dispose = undefined;
  host?.remove();
  host = undefined;
  setTwoToneColor("#1677ff");
});

const HeartSvg = (props: CustomIconComponentProps) => (
  <svg width={props.width} height={props.height} fill={props.fill} viewBox="0 0 24 24">
    <path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z" />
  </svg>
);

describe("sui-icons", () => {
  it("renders outlined, filled, spinning, rotated, and brand icons", () => {
    const el = mount(() => (
      <div>
        <HomeOutlined />
        <SettingFilled rotate={90} />
        <SyncOutlined spin />
        <LoadingOutlined />
        <SuiOutlined />
      </div>
    ));

    expect(el.querySelector(".anticon-home svg path")).not.toBeNull();
    expect(el.querySelector(".anticon-setting svg")?.getAttribute("style")).toContain(
      "rotate(90deg)"
    );
    expect(el.querySelector(".anticon-sync.anticon-spin")).not.toBeNull();
    expect(el.querySelector(".anticon-loading.anticon-spin")).not.toBeNull();
    expect(el.querySelector(".anticon-sui svg")).not.toBeNull();
  });

  it("updates TwoTone icons reactively with setTwoToneColor and respects per-instance overrides", () => {
    const el = mount(() => (
      <div>
        <SmileTwoTone />
        <CheckCircleTwoTone twoToneColor="#52c41a" />
      </div>
    ));

    expect(getTwoToneColor()).toBe("#1677ff");
    expect(el.querySelector(".anticon-smile svg path")?.getAttribute("fill")).toBe("#1677ff");

    setTwoToneColor("#eb2f96");
    flush();

    expect(getTwoToneColor()).toBe("#eb2f96");
    expect(el.querySelector(".anticon-smile svg path")?.getAttribute("fill")).toBe("#eb2f96");
    expect(el.querySelector(".anticon-check-circle svg path")?.getAttribute("fill")).toBe(
      "#52c41a"
    );
  });

  it("supports custom Icon component, inline children, createFromIconfontCN, and IconContextProvider", () => {
    const IconFont = createFromIconfontCN({
      scriptUrl: [],
      extraCommonProps: { class: "demo-iconfont" },
    });

    const el = mount(() => (
      <div>
        <Icon component={HeartSvg} class="heart-icon" onClick={() => {}} />
        <Icon viewBox="0 0 24 24" class="inline-icon">
          <circle cx="12" cy="12" r="10" />
        </Icon>
        <IconFont type="icon-star" />
        <IconContextProvider prefixCls="sicon" rootClass="custom-icon-root" csp={{ nonce: "abc" }}>
          <HomeOutlined />
        </IconContextProvider>
      </div>
    ));

    const heart = el.querySelector(".heart-icon")!;
    expect(heart.getAttribute("tabindex")).toBe("-1");
    expect(heart.querySelector("svg path")).not.toBeNull();
    expect(el.querySelector(".inline-icon svg circle")).not.toBeNull();
    expect(el.querySelector(".demo-iconfont svg use")?.getAttribute("href")).toBe("#icon-star");
    expect(el.querySelector(".sicon.custom-icon-root.sicon-home")).not.toBeNull();
    const injected = document.head.querySelector('style[data-sui-icon="sicon"]');
    expect(injected?.getAttribute("nonce")).toBe("abc");
  });
});
