import { Badge, DataBadge } from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

export default function BadgeShowcase() {
  const { showToast } = useToast();

  return (
    <div className="space-y-5">
      <DemoCard
        title="Badge 状态徽标"
        code={`import { Badge } from "@jackyaiwu/admin-portal";

{/* Light 柔光浅底 */}
<Badge color="primary">进行中</Badge>
<Badge color="neutral">草稿</Badge>
<Badge color="success">已启用</Badge>
<Badge color="warning">待审核</Badge>
<Badge color="error">已停用</Badge>

{/* Outline 纯白细边 */}
<Badge variant="outline" color="primary">进行中</Badge>
<Badge variant="outline" color="neutral">草稿</Badge>
<Badge variant="outline" color="success">已启用</Badge>
<Badge variant="outline" color="warning">待审核</Badge>
<Badge variant="outline" color="error">已停用</Badge>`}
      >
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge color="primary">进行中</Badge>
            <Badge color="neutral">草稿</Badge>
            <Badge color="success">已启用</Badge>
            <Badge color="warning">待审核</Badge>
            <Badge color="error">已停用</Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-3.5 border-t border-line-subtle">
            <Badge variant="outline" color="primary">
              进行中
            </Badge>
            <Badge variant="outline" color="neutral">
              草稿
            </Badge>
            <Badge variant="outline" color="success">
              已启用
            </Badge>
            <Badge variant="outline" color="warning">
              待审核
            </Badge>
            <Badge variant="outline" color="error">
              已停用
            </Badge>
          </div>
        </div>
      </DemoCard>

      <DemoCard
        title="DataBadge 数据交互胶囊"
        code={`import { DataBadge } from "@jackyaiwu/admin-portal";

<DataBadge onClick={() => {}}>12 个接口</DataBadge>
<DataBadge onClick={() => {}}>3 个角色</DataBadge>`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <DataBadge
            onClick={() =>
              showToast({ variant: "info", title: "查看关联接口列表" })
            }
          >
            12 个接口
          </DataBadge>
          <DataBadge
            onClick={() =>
              showToast({ variant: "info", title: "查看关联角色列表" })
            }
          >
            3 个角色
          </DataBadge>
        </div>
      </DemoCard>

      <PropsTable
        title="Badge Props"
        rows={[
          { name: "children", type: "ReactNode", required: true, description: "徽标文字" },
          { name: "variant", type: '"light" | "outline"', defaultValue: '"light"', description: "柔光浅底或纯白细边" },
          { name: "color", type: '"primary" | "neutral" | "success" | "warning" | "error"', defaultValue: '"primary"', description: "五种固定语义颜色" },
        ]}
      />

      <PropsTable
        title="DataBadge Props"
        rows={[
          { name: "children", type: "ReactNode", required: true, description: "胶囊显示文字（固定单一柔蓝可点击模式）" },
          { name: "onClick", type: "MouseEventHandler<HTMLButtonElement>", description: "点击回调" },
        ]}
      />
    </div>
  );
}
