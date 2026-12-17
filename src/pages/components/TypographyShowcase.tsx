import { useToast } from "../../context/ToastContext";
import { DemoCard } from "../../showcase/ShowcaseComponents";

interface TypeRoleRow {
  token: string;
  weightClass: string;
  sizeSpec: string;
  scenario: string;
  sample: string;
}

const TYPE_ROLES: TypeRoleRow[] = [
  {
    token: "text-display",
    weightClass: "font-semibold",
    sizeSpec: "28px / 1.75rem",
    scenario: "视觉大标题 / 核心数字",
    sample: "互联网产品设计标准 · 12,840",
  },
  {
    token: "text-title-page",
    weightClass: "font-semibold",
    sizeSpec: "22px / 1.375rem",
    scenario: "页面主标题",
    sample: "成员与权限管理",
  },
  {
    token: "text-title-section",
    weightClass: "font-semibold",
    sizeSpec: "17px / 1.0625rem",
    scenario: "分区标题 / 中大型弹窗标题",
    sample: "基础组件与交互规范",
  },
  {
    token: "text-title-card",
    weightClass: "font-semibold",
    sizeSpec: "15px / 0.9375rem",
    scenario: "卡片标题 / 确认框与通知标题",
    sample: "数据表格与二次确认弹窗",
  },
  {
    token: "text-body",
    weightClass: "font-normal",
    sizeSpec: "14px / 0.875rem",
    scenario: "默认正文 / 输入框 / 标准按钮",
    sample: "采用原生 SF Pro 与苹方字体栈，中英混排清晰利落。",
  },
  {
    token: "text-body-sm",
    weightClass: "font-normal",
    sizeSpec: "13px / 0.8125rem",
    scenario: "表格内容 / 侧边栏菜单 / 表单标签",
    sample: "siyuan.chen@company.com",
  },
  {
    token: "text-caption",
    weightClass: "font-medium",
    sizeSpec: "12px / 0.75rem",
    scenario: "徽标 / 表格操作按钮 / 底部提示",
    sample: "已输入 42 个字符",
  },
];

const WEIGHT_RULES = [
  {
    token: "font-normal",
    value: "400",
    usage: "正文、输入框、表格数据",
    sample: "常规阅读字重 Regular",
  },
  {
    token: "font-medium",
    value: "500",
    usage: "表单标签、常规菜单、轮廓按钮、徽标",
    sample: "交互控件字重 Medium",
  },
  {
    token: "font-semibold",
    value: "600",
    usage: "各级标题、实心主/危险按钮白字、激活菜单、表头",
    sample: "强调封顶字重 Semibold",
  },
];

export default function TypographyShowcase() {
  const { showToast } = useToast();

  const copyClass = async (cls: string) => {
    try {
      await navigator.clipboard.writeText(cls);
      showToast({
        variant: "info",
        title: `已复制：${cls}`,
      });
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <div className="space-y-5">
      <DemoCard
        title="字体族"
        code={`className="font-sans"         /* 默认界面字体 */
className="font-mono"         /* 代码与技术标识 */
className="tabular-nums"      /* 数字列纵向对齐 */`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => copyClass("font-sans")}
            className="text-left rounded-xl border border-line bg-surface p-4 hover:border-brand-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <code className="px-2 py-0.5 rounded bg-brand-soft text-brand-ink font-mono text-caption font-medium">
                font-sans
              </code>
              <span className="text-caption text-ink-muted">默认界面字体 (SF Pro / 苹方)</span>
            </div>
            <div className="text-title-section font-semibold text-ink font-sans">
              清晰利落的界面体验 · Crisp UI 0123456789
            </div>
          </button>

          <button
            type="button"
            onClick={() => copyClass("font-mono")}
            className="text-left rounded-xl border border-line bg-surface p-4 hover:border-brand-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <code className="px-2 py-0.5 rounded bg-brand-soft text-brand-ink font-mono text-caption font-medium">
                font-mono
              </code>
              <span className="text-caption text-ink-muted">代码与编号 (SF Mono)</span>
            </div>
            <div className="text-title-section font-semibold text-ink font-mono tabular-nums">
              USR-2026-8842 · 99.98%
            </div>
          </button>
        </div>
      </DemoCard>

      <DemoCard
        title="7 档场景字阶"
        code={TYPE_ROLES.map(
          (r) => `/* ${r.scenario} */\nclassName="${r.token} ${r.weightClass}"`,
        ).join("\n\n")}
      >
        <div className="divide-y divide-line-subtle rounded-xl border border-line bg-surface overflow-hidden">
          {TYPE_ROLES.map((row) => {
            const combo = `${row.token} ${row.weightClass}`;
            return (
              <button
                key={row.token}
                type="button"
                onClick={() => copyClass(combo)}
                className="w-full text-left px-4 py-3.5 hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/30 transition flex flex-col lg:flex-row lg:items-center justify-between gap-2"
              >
                <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                  <code className="px-2 py-0.5 rounded bg-brand-soft text-brand-ink font-mono text-caption font-medium">
                    {combo}
                  </code>
                  <span className="text-caption font-mono text-ink-muted">
                    {row.sizeSpec}
                  </span>
                  <span className="text-body-sm text-ink-secondary">
                    {row.scenario}
                  </span>
                </div>

                <div
                  className={`${row.token} ${row.weightClass} text-ink lg:text-right lg:max-w-[50%] truncate`}
                >
                  {row.sample}
                </div>
              </button>
            );
          })}
        </div>
      </DemoCard>

      <DemoCard
        title="3 档字重"
        code={`className="font-normal"   /* 400 */
className="font-medium"   /* 500 */
className="font-semibold" /* 600 */`}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {WEIGHT_RULES.map((w) => (
            <button
              key={w.token}
              type="button"
              onClick={() => copyClass(w.token)}
              className="text-left rounded-xl border border-line bg-surface p-4 hover:border-brand-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <code className="px-2 py-0.5 rounded bg-brand-soft text-brand-ink font-mono text-caption font-medium">
                  {w.token}
                </code>
                <span className="text-caption font-mono text-ink-muted">
                  {w.value}
                </span>
              </div>
              <div className={`text-title-card ${w.token} text-ink`}>
                {w.sample}
              </div>
              <p className="text-caption text-ink-muted">{w.usage}</p>
            </button>
          ))}
        </div>
      </DemoCard>
    </div>
  );
}
