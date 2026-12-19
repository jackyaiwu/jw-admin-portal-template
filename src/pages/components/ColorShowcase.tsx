import type React from "react";
import { Badge, Button, DataButton } from "../../components";
import { useToast } from "../../context/ToastContext";
import { DemoCard } from "../../showcase/ShowcaseComponents";

interface RoleTokenItem {
  scenario: string;
  token: string;
  hex: string;
  preview: React.ReactNode;
}

interface RoleCategory {
  title: string;
  codeOverride?: string;
  items: RoleTokenItem[];
}

const ROLE_CATEGORIES: RoleCategory[] = [
  {
    title: "背景表面",
    items: [
      {
        scenario: "页面背景",
        token: "bg-canvas",
        hex: "#F5F5F7",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-canvas ring-1 ring-inset ring-line" />
        ),
      },
      {
        scenario: "卡片 / 弹窗 / 侧边栏 / 输入框",
        token: "bg-surface",
        hex: "#FFFFFF",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-surface ring-1 ring-inset ring-line shadow-theme-xs" />
        ),
      },
      {
        scenario: "表头 / 代码块 / 菜单悬停弱底",
        token: "bg-surface-muted",
        hex: "#F2F2F7",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-surface-muted ring-1 ring-inset ring-line" />
        ),
      },
      {
        scenario: "次级加深弱底",
        token: "bg-surface-emphasis",
        hex: "#E5E5EA",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-surface-emphasis ring-1 ring-inset ring-line-strong" />
        ),
      },
    ],
  },
  {
    title: "文字层级",
    items: [
      {
        scenario: "标题 / 主要字段",
        token: "text-ink",
        hex: "#1D1D1F",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-surface ring-1 ring-inset ring-line flex items-center justify-center px-2 text-body-sm font-semibold text-ink">
            主要标题 Aa
          </div>
        ),
      },
      {
        scenario: "常规正文 / 表单标签",
        token: "text-ink-secondary",
        hex: "#424245",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-surface ring-1 ring-inset ring-line flex items-center justify-center px-2 text-body-sm font-normal text-ink-secondary">
            常规正文 Aa
          </div>
        ),
      },
      {
        scenario: "辅助小字 / 表头列名 / 时间",
        token: "text-ink-muted",
        hex: "#6E6E73",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-surface ring-1 ring-inset ring-line flex items-center justify-center px-2 text-caption font-normal text-ink-muted">
            辅助说明 Aa
          </div>
        ),
      },
      {
        scenario: "输入框占位符 / 装饰图标",
        token: "text-ink-placeholder",
        hex: "#8E8E93",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-surface ring-1 ring-inset ring-line flex items-center justify-center px-2 text-caption font-normal text-ink-placeholder">
            请输入...
          </div>
        ),
      },
    ],
  },
  {
    title: "边框与遮罩",
    codeOverride: `/* 内部分割细线 */
className="border-line-subtle"

/* 卡片 / 弹窗 / 表格外框 */
className="border-line"

/* 输入框 / 轮廓按钮描边 */
className="border-line-strong"

/* 弹窗与抽屉背景遮罩（原生 <dialog> 使用 backdrop:bg-overlay） */
className="bg-overlay"
className="backdrop:bg-overlay"`,
    items: [
      {
        scenario: "内部分割细线",
        token: "border-line-subtle",
        hex: "#F2F2F7",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-surface ring-1 ring-inset ring-line flex flex-col justify-center px-2.5 gap-1.5">
            <span className="h-1.5 w-10 rounded-full bg-surface-emphasis" />
            <span className="w-full border-b-2 border-line-subtle" />
            <span className="h-1.5 w-14 rounded-full bg-surface-muted" />
          </div>
        ),
      },
      {
        scenario: "卡片 / 弹窗 / 表格外框",
        token: "border-line",
        hex: "#E5E5EA",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-canvas p-2 flex items-center justify-center">
            <div className="w-full h-full rounded-md bg-surface border border-line" />
          </div>
        ),
      },
      {
        scenario: "输入框 / 轮廓按钮描边",
        token: "border-line-strong",
        hex: "#D1D1D6",
        preview: (
          <div className="w-24 h-12 rounded-lg bg-canvas p-2 flex items-center justify-center">
            <div className="w-full h-full rounded-md bg-surface border border-line-strong" />
          </div>
        ),
      },
      {
        scenario: "弹窗与抽屉雾化遮罩",
        token: "bg-overlay",
        hex: "rgba(29,29,31,0.22)",
        preview: (
          <div className="relative w-24 h-12 rounded-lg bg-surface ring-1 ring-inset ring-line overflow-hidden flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-overlay"
            />
            <div className="relative w-12 h-6 rounded bg-surface border border-line shadow-theme-xs" />
          </div>
        ),
      },
    ],
  },
  {
    title: "品牌主色",
    items: [
      {
        scenario: "主操作按钮（单视图最多 1 个）",
        token: "bg-brand text-white font-semibold hover:bg-brand-hover",
        hex: "#007AFF / hover #0066DB",
        preview: (
          <div className="w-24 h-12 flex items-center justify-center">
            <span className="inline-flex min-h-9 items-center justify-center rounded-lg bg-brand px-3.5 py-1.5 text-body leading-snug font-semibold text-white shadow-theme-xs transition-colors group-hover:bg-brand-hover">
              主操作
            </span>
          </div>
        ),
      },
      {
        scenario: "选中激活态 / 信息提示",
        token: "bg-brand-soft border border-brand-border text-brand-ink",
        hex: "#EBF5FF / #BFE0FF / #0062CC",
        preview: (
          <div className="w-24 h-12 flex items-center justify-center">
            <span className="inline-flex items-center justify-center rounded-lg bg-brand-soft border border-brand-border px-3 py-1.5 text-caption font-semibold text-brand-ink">
              选中态
            </span>
          </div>
        ),
      },
      {
        scenario: "柔蓝交互悬停底",
        token: "bg-brand-soft-hover text-brand-ink",
        hex: "#D9ECFF / #0062CC",
        preview: (
          <div className="w-24 h-12 flex items-center justify-center">
            <span className="inline-flex items-center justify-center rounded-full bg-brand-soft border border-brand-border px-3 py-1 text-caption font-medium text-brand-ink transition-colors group-hover:bg-brand-soft-hover">
              悬停态
            </span>
          </div>
        ),
      },
      {
        scenario: "输入框聚焦描边",
        token: "focus:border-brand-focus",
        hex: "#66B2FF",
        preview: (
          <div className="w-24 h-12 flex items-center justify-center">
            <div className="w-full h-9 rounded-lg border border-brand-focus bg-surface ring-3 ring-brand/15 flex items-center px-2.5 text-caption text-ink-muted">
              聚焦态
            </div>
          </div>
        ),
      },
    ],
  },
];

const STATUS_RECIPES = [
  {
    label: "成功",
    recipeToken: "bg-success-soft border border-success-border text-success-ink",
    hex: "#EAFBF0 / #B8F0CC / #007A37",
    dotHex: "#24B84B",
    badgeClass:
      "bg-success-soft border border-success-border text-success-ink",
    dotClass: "bg-success",
  },
  {
    label: "警告",
    recipeToken: "bg-warning-soft border border-warning-border text-warning-ink",
    hex: "#FFF8EB / #FDE2A8 / #AD5700",
    dotHex: "#FF9500",
    badgeClass:
      "bg-warning-soft border border-warning-border text-warning-ink",
    dotClass: "bg-warning",
  },
  {
    label: "危险 / 错误",
    recipeToken: "bg-danger-soft border border-danger-border text-danger-ink",
    hex: "#FFF1F2 / #FFD1D6 / #C41422",
    dotHex: "#E01E2B",
    badgeClass: "bg-danger-soft border border-danger-border text-danger-ink",
    dotClass: "bg-danger",
  },
];

const DANGER_SOLID_TOKEN =
  "bg-danger text-white font-semibold hover:bg-danger-hover";

export default function ColorShowcase() {
  const { showToast } = useToast();

  const copyClass = async (token: string) => {
    try {
      await navigator.clipboard.writeText(token);
      showToast({
        variant: "info",
        title: `已复制：${token}`,
      });
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <div className="space-y-5">
      {ROLE_CATEGORIES.map((cat) => (
        <DemoCard
          key={cat.title}
          title={cat.title}
          code={
            cat.codeOverride ??
            cat.items
              .map((it) => `/* ${it.scenario} */\nclassName="${it.token}"`)
              .join("\n\n")
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {cat.items.map((item) => (
              <button
                key={item.token}
                type="button"
                onClick={() => copyClass(item.token)}
                className="group text-left rounded-xl border border-line bg-surface p-3.5 hover:border-brand-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition flex items-center gap-3.5"
              >
                <div className="shrink-0">{item.preview}</div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <span className="text-body-sm font-semibold text-ink">
                      {item.scenario}
                    </span>
                    <span className="text-caption font-mono text-ink-muted">
                      {item.hex}
                    </span>
                  </div>
                  <code className="inline-block max-w-full px-2 py-0.5 rounded bg-brand-soft text-brand-ink font-mono text-caption font-medium break-words">
                    {item.token}
                  </code>
                </div>
              </button>
            ))}
          </div>
        </DemoCard>
      ))}

      <DemoCard
        title="状态反馈色"
        code={`import { Badge, Button, DataButton } from "@jackyaiwu/admin-portal";

{/* 自定义状态块固定柔底三件套 */}
className="bg-success-soft border border-success-border text-success-ink"
className="bg-warning-soft border border-warning-border text-warning-ink"
className="bg-danger-soft border border-danger-border text-danger-ink"

{/* 实心危险按钮白字固定搭配 font-semibold */}
className="bg-danger text-white font-semibold hover:bg-danger-hover"

{/* 标准组件组合示范 */}
<Button variant="primary">新建项目</Button>
<Button variant="outline">导出配置</Button>
<Button variant="danger">确认删除</Button>
<DataButton color="primary">编辑</DataButton>
<DataButton color="neutral">详情</DataButton>
<DataButton color="error">移除</DataButton>
<Badge color="success">正常</Badge>`}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {STATUS_RECIPES.map((st) => (
              <button
                key={st.label}
                type="button"
                onClick={() => copyClass(st.recipeToken)}
                className="text-left rounded-xl border border-line bg-surface p-4 hover:border-brand-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-body-sm font-semibold text-ink">
                    {st.label}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-caption font-medium inline-flex items-center gap-1.5 ${st.badgeClass}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-1.5 h-1.5 rounded-full ${st.dotClass}`}
                    />
                    {st.label}
                  </span>
                </div>
                <div className="text-caption font-mono text-ink-muted">
                  {st.hex} · 点 {st.dotHex}
                </div>
                <code className="block px-2 py-1 rounded bg-surface-muted font-mono text-caption text-ink-secondary break-words">
                  {st.recipeToken}
                </code>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => copyClass(DANGER_SOLID_TOKEN)}
            className="group w-full text-left rounded-xl border border-line bg-surface p-3.5 hover:border-danger-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/25 transition flex flex-wrap items-center gap-3.5"
          >
            <div className="shrink-0">
              <span className="inline-flex min-h-9 items-center justify-center rounded-lg bg-danger px-3.5 py-1.5 text-body leading-snug font-semibold text-white shadow-theme-xs transition-colors group-hover:bg-danger-hover">
                确认删除
              </span>
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <span className="text-body-sm font-semibold text-ink">
                  实心危险操作按钮
                </span>
                <span className="text-caption font-mono text-ink-muted">
                  #E01E2B / hover #C41622
                </span>
              </div>
              <code className="inline-block max-w-full px-2 py-0.5 rounded bg-danger-soft text-danger-ink font-mono text-caption font-medium break-words">
                {DANGER_SOLID_TOKEN}
              </code>
            </div>
          </button>

          <div className="rounded-xl border border-line bg-surface p-4 flex flex-wrap items-center gap-2">
            <Button variant="primary">新建项目</Button>
            <Button variant="outline">导出配置</Button>
            <Button variant="danger">确认删除</Button>
            <span aria-hidden="true" className="mx-1 h-4 w-px bg-line" />
            <DataButton color="primary">编辑</DataButton>
            <DataButton color="neutral">详情</DataButton>
            <DataButton color="error">移除</DataButton>
            <Badge color="success">正常</Badge>
          </div>
        </div>
      </DemoCard>
    </div>
  );
}
