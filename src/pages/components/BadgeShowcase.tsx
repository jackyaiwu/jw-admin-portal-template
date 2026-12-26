import { useMemo, useState } from "react";
import { Badge, DataBadge, Label, Modal, Transfer } from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

interface RelationOption {
  id: string;
  name: string;
  code: string;
  group: string;
}

const ALL_API_OPTIONS: RelationOption[] = [
  { id: "api-1", name: "查询用户列表", code: "GET /api/v1/users", group: "用户中心" },
  { id: "api-2", name: "更新用户状态", code: "PATCH /api/v1/users/:id", group: "用户中心" },
  { id: "api-3", name: "查询角色列表", code: "GET /api/v1/roles", group: "权限治理" },
  { id: "api-4", name: "分配角色策略", code: "PUT /api/v1/roles/:id/apis", group: "权限治理" },
  { id: "api-5", name: "导出审计流水", code: "POST /api/v1/audits/export", group: "安全合规" },
  { id: "api-6", name: "修改计费配额", code: "PUT /api/v1/quotas/:id", group: "商业计费" },
];

const ALL_ROLE_OPTIONS: RelationOption[] = [
  { id: "role-1", name: "平台管理员", code: "platform_admin", group: "内置角色" },
  { id: "role-2", name: "架构评审员", code: "arch_reviewer", group: "研发治理" },
  { id: "role-3", name: "安全审计员", code: "sec_auditor", group: "安全合规" },
  { id: "role-4", name: "财务对账员", code: "billing_auditor", group: "商业计费" },
  { id: "role-5", name: "运维值班员", code: "sre_oncall", group: "基础设施" },
];

type ActiveRelationKind = "apis" | "roles" | null;

export default function BadgeShowcase() {
  const { showToast } = useToast();
  const [apiKeys, setApiKeys] = useState<string[]>([
    "api-1",
    "api-2",
    "api-3",
    "api-5",
  ]);
  const [roleKeys, setRoleKeys] = useState<string[]>([
    "role-1",
    "role-2",
    "role-3",
  ]);

  const [activeKind, setActiveKind] = useState<ActiveRelationKind>(null);
  const [draftKeys, setDraftKeys] = useState<string[]>([]);

  const allCurrentOptions =
    activeKind === "apis" ? ALL_API_OPTIONS : ALL_ROLE_OPTIONS;

  const draftSet = useMemo(() => new Set(draftKeys), [draftKeys]);
  const availableItems = useMemo(
    () => allCurrentOptions.filter((item) => !draftSet.has(item.id)),
    [allCurrentOptions, draftSet],
  );
  const selectedItems = useMemo(
    () =>
      draftKeys
        .map((key) => allCurrentOptions.find((item) => item.id === key))
        .filter((item): item is RelationOption => Boolean(item)),
    [allCurrentOptions, draftKeys],
  );

  const openTransferModal = (kind: "apis" | "roles") => {
    setActiveKind(kind);
    setDraftKeys(kind === "apis" ? [...apiKeys] : [...roleKeys]);
  };

  const handleSaveRelation = () => {
    if (activeKind === "apis") {
      setApiKeys(draftKeys);
      showToast({
        variant: "success",
        title: `已更新授权接口（当前共 ${draftKeys.length} 个接口）`,
      });
    } else if (activeKind === "roles") {
      setRoleKeys(draftKeys);
      showToast({
        variant: "success",
        title: `已更新关联角色（当前共 ${draftKeys.length} 个角色）`,
      });
    }
    setActiveKind(null);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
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

        <PropsTable
          title="Badge Props"
          rows={[
            { name: "children", type: "ReactNode", required: true, description: "徽标文字（纯静态状态展示，不可点击）" },
            { name: "variant", type: '"light" | "outline"', defaultValue: '"light"', description: "柔光浅底或纯白细边" },
            { name: "color", type: '"primary" | "neutral" | "success" | "warning" | "error"', defaultValue: '"primary"', description: "五种固定语义颜色" },
          ]}
        />
      </div>

      <div className="space-y-2.5">
        <DemoCard
          title="DataBadge 数据交互胶囊（点击拉起穿梭框弹窗）"
          description="专用于多对多关联计数（如 N 个接口、N 个角色、N 个用户），点击拉起 Modal + Transfer 双栏穿梭框弹窗，保存后实时回写胶囊计数。"
          code={`import { DataBadge, Label, Modal, Transfer } from "@jackyaiwu/admin-portal";

<DataBadge onClick={() => openTransferModal("apis")}>
  {apiKeys.length} 个接口
</DataBadge>
<DataBadge onClick={() => openTransferModal("roles")}>
  {roleKeys.length} 个角色
</DataBadge>

<Modal
  width="lg"
  isOpen={activeKind !== null}
  onClose={() => setActiveKind(null)}
  onSubmit={handleSaveRelation}
  title={activeKind === "apis" ? "授权接口 · 安全审计员" : "关联角色 · 陈思远"}
>
  <div>
    <Label>已选 {draftKeys.length} 项</Label>
    <Transfer
      availableItems={availableItems}
      selectedItems={selectedItems}
      getKey={(item) => item.id}
      filterOption={(item, kw) => {
        const q = kw.trim().toLowerCase();
        return !q || item.name.toLowerCase().includes(q) || item.code.toLowerCase().includes(q);
      }}
      onChange={setDraftKeys}
      leftTitle={activeKind === "apis" ? "待授权接口" : "待分配角色"}
      rightTitle={activeKind === "apis" ? "已授权接口" : "已关联角色"}
      renderItem={(item, side) => (
        <div className="min-w-0">
          <div className={\`text-body-sm truncate \${side === "right" ? "font-medium text-ink" : "font-normal text-ink-secondary"}\`}>
            {item.name}
          </div>
          <div className="mt-0.5 text-caption text-ink-muted truncate">
            {item.group} · <span className="font-mono">{item.code}</span>
          </div>
        </div>
      )}
    />
  </div>
</Modal>`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <DataBadge onClick={() => openTransferModal("apis")}>
              {apiKeys.length} 个接口
            </DataBadge>
            <DataBadge onClick={() => openTransferModal("roles")}>
              {roleKeys.length} 个角色
            </DataBadge>
          </div>

          <Modal
            width="lg"
            isOpen={activeKind !== null}
            onClose={() => setActiveKind(null)}
            onSubmit={handleSaveRelation}
            title={
              activeKind === "apis"
                ? "授权接口 · 安全审计员"
                : "关联角色 · 陈思远"
            }
          >
            <div>
              <Label>
                {activeKind === "apis" ? "授权接口" : "关联角色"}（已选{" "}
                {draftKeys.length} 项）
              </Label>
              <Transfer<RelationOption>
                availableItems={availableItems}
                selectedItems={selectedItems}
                getKey={(item) => item.id}
                filterOption={(item, kw) => {
                  const q = kw.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    item.name.toLowerCase().includes(q) ||
                    item.code.toLowerCase().includes(q) ||
                    item.group.toLowerCase().includes(q)
                  );
                }}
                onChange={setDraftKeys}
                leftTitle={activeKind === "apis" ? "待授权接口" : "待分配角色"}
                rightTitle={activeKind === "apis" ? "已授权接口" : "已关联角色"}
                leftPlaceholder="按名称、编码或分组搜索..."
                rightPlaceholder="筛选已选项..."
                renderItem={(item, side) => (
                  <div className="min-w-0">
                    <div
                      className={`text-body-sm truncate ${
                        side === "right"
                          ? "font-medium text-ink"
                          : "font-normal text-ink-secondary"
                      }`}
                    >
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-caption text-ink-muted truncate">
                      {item.group} · <span className="font-mono">{item.code}</span>
                    </div>
                  </div>
                )}
              />
            </div>
          </Modal>
        </DemoCard>

        <PropsTable
          title="DataBadge Props"
          rows={[
            { name: "children", type: "ReactNode", required: true, description: "关联计数胶囊文案（如“4 个接口”、“3 个角色”，内置右侧 > 箭头与等宽数字对齐）" },
            { name: "onClick", type: "MouseEventHandler<HTMLButtonElement>", description: "点击回调（标准范式为拉起 Modal + Transfer 双栏穿梭框弹窗）" },
          ]}
        />
      </div>
    </div>
  );
}
