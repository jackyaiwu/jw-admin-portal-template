import { Button, DataButton } from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

export default function ButtonShowcase() {
  const { showToast } = useToast();

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <DemoCard
          title="Button 标准按钮"
          code={`import { Button } from "@jackyaiwu/admin-portal";

<Button variant="primary">主要按钮</Button>
<Button variant="outline">次要按钮</Button>
<Button variant="danger">危险按钮</Button>

<Button variant="primary" disabled>主要禁用</Button>
<Button variant="outline" disabled>次要禁用</Button>
<Button variant="danger" disabled>危险禁用</Button>`}
        >
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="primary"
                onClick={() =>
                  showToast({ variant: "info", title: "点击了主要按钮" })
                }
              >
                主要按钮
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  showToast({ variant: "info", title: "点击了次要按钮" })
                }
              >
                次要按钮
              </Button>
              <Button
                variant="danger"
                onClick={() =>
                  showToast({ variant: "warning", title: "点击了危险按钮" })
                }
              >
                危险按钮
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3.5 border-t border-line-subtle">
              <Button variant="primary" disabled>
                主要禁用
              </Button>
              <Button variant="outline" disabled>
                次要禁用
              </Button>
              <Button variant="danger" disabled>
                危险禁用
              </Button>
            </div>
          </div>
        </DemoCard>

        <PropsTable
          title="Button Props"
          rows={[
            { name: "children", type: "ReactNode", required: true, description: "按钮文字" },
            { name: "variant", type: '"primary" | "outline" | "danger"', defaultValue: '"primary"', description: "固定三种按钮样式" },
            { name: "disabled", type: "boolean", defaultValue: "false", description: "是否禁用" },
            { name: "type", type: '"button" | "submit" | "reset"', defaultValue: '"button"', description: "普通按钮、表单提交或表单重置" },
          ]}
        />
      </div>

      <div className="space-y-2.5">
        <DemoCard
          title="DataButton 数据操作按钮"
          code={`import { DataButton } from "@jackyaiwu/admin-portal";

<DataButton color="primary">编辑</DataButton>
<DataButton color="neutral">详情</DataButton>
<DataButton color="success">启用</DataButton>
<DataButton color="warning">挂起</DataButton>
<DataButton color="error">删除</DataButton>
<DataButton color="neutral" disabled>禁用</DataButton>`}
        >
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { color: "primary", label: "编辑" },
                { color: "neutral", label: "详情" },
                { color: "success", label: "启用" },
                { color: "warning", label: "挂起" },
                { color: "error", label: "删除" },
              ] as const
            ).map((item) => (
              <DataButton
                key={item.color}
                color={item.color}
                onClick={() =>
                  showToast({
                    variant: item.color === "error" ? "warning" : "info",
                    title: `触发「${item.label}」`,
                  })
                }
              >
                {item.label}
              </DataButton>
            ))}
            <DataButton color="neutral" disabled>
              禁用
            </DataButton>
          </div>
        </DemoCard>

        <PropsTable
          title="DataButton Props"
          rows={[
            { name: "children", type: "ReactNode", required: true, description: "操作按钮文字" },
            { name: "color", type: '"primary" | "neutral" | "success" | "warning" | "error"', defaultValue: '"primary"', description: "与 Badge 一致的五种语义颜色" },
            { name: "disabled", type: "boolean", defaultValue: "false", description: "是否禁用" },
          ]}
        />
      </div>
    </div>
  );
}
