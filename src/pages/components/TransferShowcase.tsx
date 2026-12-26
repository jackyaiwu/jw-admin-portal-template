import { useMemo, useState } from "react";
import { Badge, DataButton, Transfer } from "../../components";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

interface MockPermissionItem {
  id: string;
  name: string;
  code: string;
  module: string;
}

const ALL_MOCK_ITEMS: MockPermissionItem[] = [
  { id: "p-1", name: "用户列表查看", code: "user:read", module: "用户中心" },
  { id: "p-2", name: "用户资料编辑", code: "user:write", module: "用户中心" },
  { id: "p-3", name: "角色权限分配", code: "role:assign", module: "权限治理" },
  { id: "p-4", name: "审计日志导出", code: "audit:export", module: "安全合规" },
  { id: "p-5", name: "订单流水对账", code: "order:reconcile", module: "商业计费" },
  { id: "p-6", name: "退款工单审批", code: "refund:approve", module: "商业计费" },
  { id: "p-7", name: "系统参数热更", code: "config:update", module: "系统配置" },
  { id: "p-8", name: "模型路由切换", code: "model:route", module: "AI 引擎" },
];

export default function TransferShowcase() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([
    "p-1",
    "p-3",
    "p-5",
  ]);
  const [primaryKey, setPrimaryKey] = useState<string>("p-1");

  const selectedSet = useMemo(() => new Set(selectedKeys), [selectedKeys]);
  const availableItems = useMemo(
    () => ALL_MOCK_ITEMS.filter((item) => !selectedSet.has(item.id)),
    [selectedSet],
  );
  const selectedItems = useMemo(
    () =>
      selectedKeys
        .map((k) => ALL_MOCK_ITEMS.find((i) => i.id === k))
        .filter((i): i is MockPermissionItem => Boolean(i)),
    [selectedKeys],
  );

  const handleChange = (nextKeys: string[]) => {
    setSelectedKeys(nextKeys);
    if (!nextKeys.includes(primaryKey)) {
      setPrimaryKey(nextKeys[0] ?? "");
    }
  };

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="双栏权限分配穿梭框"
        code={`import { Badge, DataButton, Transfer } from "@jackyaiwu/admin-portal";

<Transfer
  availableItems={availableItems}
  selectedItems={selectedItems}
  getKey={(item) => item.id}
  filterOption={(item, kw) => {
    const q = kw.trim().toLowerCase();
    return (
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.module.toLowerCase().includes(q)
    );
  }}
  onChange={handleChange}
  leftTitle="待分配权限"
  rightTitle="已授予权限"
  leftPlaceholder="按名称、编码或模块搜索..."
  rightPlaceholder="筛选已授予权限..."
  renderItem={(item, side) => (
    <div className="min-w-0">
      <div
        className={\`text-body-sm truncate \${
          side === "right"
            ? "font-medium text-ink"
            : "font-normal text-ink-secondary"
        }\`}
      >
        {item.name}
      </div>
      <div className="mt-0.5 text-caption text-ink-muted truncate">
        {item.module} · <span className="font-mono">{item.code}</span>
      </div>
    </div>
  )}
  renderRightExtra={(item) =>
    primaryKey === item.id ? (
      <Badge color="success">主项</Badge>
    ) : (
      <DataButton color="primary" onClick={() => setPrimaryKey(item.id)}>
        设为主项
      </DataButton>
    )
  }
/>`}
      >
        <Transfer<MockPermissionItem>
          availableItems={availableItems}
          selectedItems={selectedItems}
          getKey={(item) => item.id}
          filterOption={(item, kw) => {
            const q = kw.trim().toLowerCase();
            if (!q) return true;
            return (
              item.name.toLowerCase().includes(q) ||
              item.code.toLowerCase().includes(q) ||
              item.module.toLowerCase().includes(q)
            );
          }}
          onChange={handleChange}
          leftTitle="待分配权限"
          rightTitle="已授予权限"
          leftPlaceholder="按名称、编码或模块搜索..."
          rightPlaceholder="筛选已授予权限..."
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
                {item.module} · <span className="font-mono">{item.code}</span>
              </div>
            </div>
          )}
          renderRightExtra={(item) =>
            primaryKey === item.id ? (
              <Badge color="success">主项</Badge>
            ) : (
              <DataButton
                color="primary"
                onClick={() => setPrimaryKey(item.id)}
              >
                设为主项
              </DataButton>
            )
          }
        />
      </DemoCard>

      <PropsTable
        title="Transfer<T> Props"
        rows={[
          { name: "availableItems", type: "T[]", required: true, description: "左栏待选条目列表" },
          { name: "selectedItems", type: "T[]", required: true, description: "右栏已选条目列表" },
          { name: "getKey", type: "(item: T) => string", required: true, description: "提取条目唯一标识" },
          { name: "filterOption", type: "(item: T, keyword: string) => boolean", required: true, description: "左右栏搜索过滤函数" },
          { name: "onChange", type: "(nextSelectedKeys: string[]) => void", required: true, description: "选中键集合变更回调" },
          { name: "renderItem", type: "(item: T, side: 'left' | 'right') => ReactNode", required: true, description: "条目主体渲染函数" },
          { name: "renderRightExtra", type: "(item: T) => ReactNode", description: "右栏条目右侧额外操作区插槽" },
          { name: "leftTitle / rightTitle", type: "string", required: true, description: "左右栏标题" },
          { name: "leftPlaceholder / rightPlaceholder", type: "string", defaultValue: '"搜索待选项..." / "搜索已选项..."', description: "左右栏搜索框占位文案" },
          { name: "disabled", type: "boolean", defaultValue: "false", description: "是否禁用穿梭操作" },
        ]}
      />
    </div>
  );
}
