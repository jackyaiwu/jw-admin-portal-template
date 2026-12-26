import { useMemo, useState } from "react";
import {
  Badge,
  DataBadge,
  DataButton,
  Label,
  Modal,
  Table,
  TableBody,
  TableCell,
  type TableCellSubTextVariant,
  TableContainer,
  TableHeader,
  TableRow,
  type TableSelection,
  Transfer,
} from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

interface RoleItem {
  id: string;
  name: string;
  code: string;
  module: string;
}

const ALL_ROLES: RoleItem[] = [
  { id: "r-admin", name: "平台管理员", code: "platform_admin", module: "内置角色" },
  { id: "r-arch", name: "架构评审员", code: "arch_reviewer", module: "研发治理" },
  { id: "r-sec", name: "安全审计员", code: "sec_auditor", module: "安全合规" },
  { id: "r-bill", name: "财务对账员", code: "billing_auditor", module: "商业计费" },
  { id: "r-sre", name: "运维值班员", code: "sre_oncall", module: "基础设施" },
  { id: "r-guest", name: "只读访客", code: "readonly_viewer", module: "通用访问" },
];

interface MockMember {
  id: string;
  name: string;
  email: string;
  roleIds: string[];
  status: "active" | "pending" | "disabled";
  quota: number;
  quotaSubText: string;
  quotaSubVariant?: TableCellSubTextVariant;
}

const INITIAL_ROWS: MockMember[] = [
  {
    id: "U-1001",
    name: "陈思远",
    email: "siyuan.chen@uiux.local",
    roleIds: ["r-admin", "r-arch", "r-sec"],
    status: "active",
    quota: 1280,
    quotaSubText: "总额度 2,000 分钟",
    quotaSubVariant: "info",
  },
  {
    id: "U-1002",
    name: "林嘉欣",
    email: "jiaxin.lin@uiux.local",
    roleIds: ["r-arch", "r-sre"],
    status: "active",
    quota: 640,
    quotaSubText: "总额度 1,000 分钟",
    quotaSubVariant: "info",
  },
  {
    id: "U-1003",
    name: "周明宇",
    email: "mingyu.zhou@uiux.local",
    roleIds: ["r-bill"],
    status: "pending",
    quota: 80,
    quotaSubText: "额度即将耗尽",
    quotaSubVariant: "warning",
  },
  {
    id: "U-1004",
    name: "赵安琪",
    email: "anqi.zhao@uiux.local",
    roleIds: ["r-guest"],
    status: "disabled",
    quota: 0,
    quotaSubText: "额度已用尽",
    quotaSubVariant: "error",
  },
];

const STATUS_MAP = {
  active: { label: "正常", color: "success" as const },
  pending: { label: "待激活", color: "warning" as const },
  disabled: { label: "已禁用", color: "error" as const },
};

interface ClusterNode {
  id: string;
  name: string;
  zone: string;
  latency: string;
  status: "normal" | "high";
  quota: string;
}

interface ServiceCluster {
  id: string;
  name: string;
  subText: string;
  code: string;
  status: "running" | "standby";
  quota: string;
  nodes: ClusterNode[];
}

const SERVICE_CLUSTERS: ServiceCluster[] = [
  {
    id: "GRP-01",
    name: "语音识别网关集群",
    subText: "包含 2 个专线实例",
    code: "asr-gateway",
    status: "running",
    quota: "3,200 并发",
    nodes: [
      {
        id: "N-101",
        name: "华东电信专线节点",
        zone: "上海可用区 A",
        latency: "14 ms",
        status: "normal",
        quota: "2,000 并发",
      },
      {
        id: "N-102",
        name: "华南联通容灾节点",
        zone: "广州可用区 B",
        latency: "29 ms",
        status: "high",
        quota: "1,200 并发",
      },
    ],
  },
  {
    id: "GRP-02",
    name: "智能体编排引擎",
    subText: "包含 2 个推理工作流",
    code: "agent-runtime",
    status: "running",
    quota: "1,500 并发",
    nodes: [
      {
        id: "N-201",
        name: "在线客服路由流",
        zone: "北京可用区 C",
        latency: "42 ms",
        status: "normal",
        quota: "1,000 并发",
      },
      {
        id: "N-202",
        name: "质检录音归档流",
        zone: "北京可用区 A",
        latency: "68 ms",
        status: "normal",
        quota: "500 并发",
      },
    ],
  },
  {
    id: "GRP-03",
    name: "审计日志归档服务",
    subText: "独立单例节点（无子表）",
    code: "audit-logger",
    status: "standby",
    quota: "200 并发",
    nodes: [],
  },
];

export default function TableShowcase() {
  const { showToast } = useToast();
  const [rows, setRows] = useState<MockMember[]>(INITIAL_ROWS);
  const [selectedKeys, setSelectedKeys] = useState<string[]>(["U-1001"]);
  const [expandedClusterId, setExpandedClusterId] = useState<string | null>(
    "GRP-01",
  );
  const [roleModalMemberId, setRoleModalMemberId] = useState<string | null>(
    null,
  );
  const [draftRoleIds, setDraftRoleIds] = useState<string[]>([]);

  const roleModalMember = useMemo(
    () => rows.find((row) => row.id === roleModalMemberId) ?? null,
    [rows, roleModalMemberId],
  );

  const draftRoleSet = useMemo(() => new Set(draftRoleIds), [draftRoleIds]);
  const availableRoles = useMemo(
    () => ALL_ROLES.filter((role) => !draftRoleSet.has(role.id)),
    [draftRoleSet],
  );
  const selectedRoles = useMemo(
    () =>
      draftRoleIds
        .map((id) => ALL_ROLES.find((role) => role.id === id))
        .filter((role): role is RoleItem => Boolean(role)),
    [draftRoleIds],
  );

  const openRoleModal = (member: MockMember) => {
    setRoleModalMemberId(member.id);
    setDraftRoleIds([...member.roleIds]);
  };

  const handleSaveRoles = () => {
    if (!roleModalMember) return;
    setRows((prev) =>
      prev.map((row) =>
        row.id === roleModalMember.id
          ? { ...row, roleIds: draftRoleIds }
          : row,
      ),
    );
    showToast({
      variant: "success",
      title: `已更新 ${roleModalMember.name} 的关联角色（当前共 ${draftRoleIds.length} 个）`,
    });
    setRoleModalMemberId(null);
  };

  const toggleStatus = (id: string) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const nextStatus = row.status === "active" ? "disabled" : "active";
        showToast({
          variant: nextStatus === "active" ? "success" : "warning",
          title: `已更新 ${row.name} 状态为${STATUS_MAP[nextStatus].label}`,
        });
        return { ...row, status: nextStatus };
      }),
    );
  };

  function renderMemberTable(
    ariaLabel: string,
    selection?: TableSelection<string>,
  ) {
    return (
      <TableContainer ariaLabel={ariaLabel}>
        <Table aria-label={ariaLabel} selection={selection}>
          <TableHeader sticky>
            <TableRow>
              <TableCell isHeader>编号</TableCell>
              <TableCell isHeader>成员信息</TableCell>
              <TableCell isHeader>关联角色</TableCell>
              <TableCell isHeader>状态</TableCell>
              <TableCell isHeader>可用额度</TableCell>
              <TableCell isHeader align="right">
                操作
              </TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => {
              const st = STATUS_MAP[row.status];
              return (
                <TableRow key={row.id} rowKey={selection ? row.id : undefined}>
                  <TableCell tabular tone="muted">
                    <span className="font-mono">{row.id}</span>
                  </TableCell>
                  <TableCell subText={row.email}>{row.name}</TableCell>
                  <TableCell>
                    <DataBadge
                      aria-label={`${row.name}：${row.roleIds.length} 个角色`}
                      onClick={() => openRoleModal(row)}
                    >
                      {row.roleIds.length} 个角色
                    </DataBadge>
                  </TableCell>
                  <TableCell>
                    <Badge color={st.color}>{st.label}</Badge>
                  </TableCell>
                  <TableCell
                    tabular
                    subText={row.quotaSubText}
                    subTextVariant={row.quotaSubVariant}
                  >
                    {row.quota.toLocaleString()} 分钟
                  </TableCell>
                  <TableCell align="right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <DataButton
                        color="primary"
                        aria-label={`编辑 ${row.name}`}
                        onClick={() =>
                          showToast({
                            variant: "info",
                            title: `编辑 ${row.name}`,
                          })
                        }
                      >
                        编辑
                      </DataButton>
                      <DataButton
                        color={row.status === "active" ? "error" : "success"}
                        aria-label={`${row.status === "active" ? "禁用" : "启用"} ${row.name}`}
                        onClick={() => toggleStatus(row.id)}
                      >
                        {row.status === "active" ? "禁用" : "启用"}
                      </DataButton>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    );
  }

  return (
    <div className="space-y-6">
      {/* 1. 标准数据表格 */}
      <div className="space-y-2.5">
        <DemoCard
          title="标准数据表格"
          description="表格行内三件套各司其职：纯状态展示使用 Badge，多对多关联计数使用 DataBadge（点击拉起 Modal + Transfer 双栏穿梭框），行尾操作使用 DataButton。"
          code={`import {
  TableContainer, Table, TableHeader, TableBody, TableRow, TableCell,
  Badge, DataBadge, DataButton,
} from "@jackyaiwu/admin-portal";

<TableContainer ariaLabel="空间成员列表">
  <Table aria-label="空间成员列表">
    <TableHeader sticky>
      <TableRow>
        <TableCell isHeader>编号</TableCell>
        <TableCell isHeader>成员信息</TableCell>
        <TableCell isHeader>关联角色</TableCell>
        <TableCell isHeader>状态</TableCell>
        <TableCell isHeader>可用额度</TableCell>
        <TableCell isHeader align="right">操作</TableCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map((row) => (
        <TableRow key={row.id}>
          <TableCell tabular tone="muted">
            <span className="font-mono">{row.id}</span>
          </TableCell>
          <TableCell subText={row.email}>{row.name}</TableCell>
          <TableCell>
            <DataBadge onClick={() => openRoleModal(row)}>
              {row.roleIds.length} 个角色
            </DataBadge>
          </TableCell>
          <TableCell>
            <Badge color={STATUS_MAP[row.status].color}>
              {STATUS_MAP[row.status].label}
            </Badge>
          </TableCell>
          <TableCell
            tabular
            subText={row.quotaSubText}
            subTextVariant={row.quotaSubVariant}
          >
            {row.quota.toLocaleString()} 分钟
          </TableCell>
          <TableCell align="right">
            <div className="inline-flex items-center justify-end gap-1.5">
              <DataButton color="primary">编辑</DataButton>
              <DataButton
                color={row.status === "active" ? "error" : "success"}
                onClick={() => toggleStatus(row.id)}
              >
                {row.status === "active" ? "禁用" : "启用"}
              </DataButton>
            </div>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>`}
        >
          {renderMemberTable("标准成员数据表")}
        </DemoCard>

        <PropsTable
          title="TableContainer / TableCell Props"
          rows={[
            { name: "TableContainer.ariaLabel", type: "string", defaultValue: '"数据表格滚动区域"', description: "横向滚动容器无障碍区域名称" },
            { name: "TableHeader.sticky", type: "boolean", defaultValue: "false", description: "纵向滚动时吸顶固定表头" },
            { name: "children", type: "ReactNode", required: true, description: "单元格主数据内容" },
            { name: "subText", type: "ReactNode", description: "主数据下方的辅助副数据" },
            { name: "subTextVariant", type: '"info" | "warning" | "error"', defaultValue: '"info"', description: "副数据文字颜色（info 为常规次要灰，warning / error 对齐对应 Badge 字体色）" },
            { name: "isHeader", type: "boolean", defaultValue: "false", description: "为 true 时渲染为 <th> 表头单元格" },
            { name: "stickyStart", type: "boolean", defaultValue: "false", description: "横向滚动时固定在起始列" },
            { name: "tone", type: '"default" | "muted"', defaultValue: '"default"', description: "单行单元格文字颜色层级" },
            { name: "tabular", type: "boolean", defaultValue: "false", description: "启用等宽数字纵向对齐" },
            { name: "align", type: '"left" | "center" | "right"', defaultValue: '"left"', description: "单元格内容对齐方向" },
            { name: "colSpan", type: "number", description: "合并列数" },
          ]}
        />
      </div>

      {/* 2. 可勾选表格 */}
      <div className="space-y-2.5">
        <DemoCard
          title="可勾选表格"
          description="通过 Table.selection 与 TableRow.rowKey 启用本页多选与半选（indeterminate）联动，勾选框点击自动阻断行事件冒泡。"
          code={`import { useState } from "react";
import {
  TableContainer, Table, TableHeader, TableBody, TableRow, TableCell,
} from "@jackyaiwu/admin-portal";

const [selectedKeys, setSelectedKeys] = useState<string[]>(["U-1001"]);

<TableContainer ariaLabel="可勾选成员表格">
  <Table
    aria-label="可勾选成员表格"
    selection={{
      rowKeys: rows.map((row) => row.id),
      value: selectedKeys,
      onChange: setSelectedKeys,
    }}
  >
    <TableHeader sticky>
      <TableRow>
        <TableCell isHeader>编号</TableCell>
        <TableCell isHeader>成员信息</TableCell>
        {/* ... */}
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map((row) => (
        <TableRow key={row.id} rowKey={row.id}>
          <TableCell tabular tone="muted">
            <span className="font-mono">{row.id}</span>
          </TableCell>
          <TableCell subText={row.email}>{row.name}</TableCell>
          {/* ... */}
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>`}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-end">
              <p
                role="status"
                className="text-body-sm text-ink-muted tabular-nums"
              >
                当前已勾选 <span className="font-semibold text-ink">{selectedKeys.length}</span> / {rows.length} 行
              </p>
            </div>
            {renderMemberTable("可勾选成员数据表", {
              rowKeys: rows.map((row) => row.id),
              value: selectedKeys,
              onChange: setSelectedKeys,
            })}
          </div>
        </DemoCard>

        <PropsTable
          title="Table.selection 行勾选 Props"
          rows={[
            { name: "Table.selection", type: "TableSelection<Key>", description: "启用首列复选框列，自动处理本页全选与半选（indeterminate）状态" },
            { name: "selection.rowKeys", type: "readonly Key[]", required: true, description: "当前页所有可参与勾选的行唯一键集合" },
            { name: "selection.value", type: "readonly Key[]", required: true, description: "当前已勾选的行键数组" },
            { name: "selection.onChange", type: "(value: Key[]) => void", required: true, description: "勾选状态变更回调" },
            { name: "TableRow.rowKey", type: "React.Key", required: true, description: "当前行唯一键，与 selection.rowKeys 对应" },
          ]}
        />
      </div>

      {/* 3. 可展开子表表格（手风琴单开 · 深度锁定为 1） */}
      <div className="space-y-2.5">
        <DemoCard
          title="可展开子表表格（手风琴单开）"
          description="点击主行或首列柔蓝展开按钮拉出跨列二级子表；固定手风琴单开（展开新行自动收起旧行），且物理锁定深度上限为 1（子表行不可继续嵌套展开）。"
          code={`import { useState } from "react";
import {
  TableContainer, Table, TableHeader, TableBody, TableRow, TableCell,
  Badge, DataButton,
} from "@jackyaiwu/admin-portal";

const [expandedId, setExpandedId] = useState<string | null>("GRP-01");

<TableContainer ariaLabel="服务集群与节点明细表">
  <Table
    aria-label="服务集群与节点明细表"
    expansion={{
      expandedKey: expandedId,
      onChange: setExpandedId,
    }}
  >
    <TableHeader>
      <TableRow>
        <TableCell isHeader>服务集群</TableCell>
        <TableCell isHeader>编码</TableCell>
        <TableCell isHeader>状态</TableCell>
        <TableCell isHeader align="right">总并发配额</TableCell>
        <TableCell isHeader align="right">操作</TableCell>
      </TableRow>
    </TableHeader>
    <TableBody>
      {clusters.map((cluster) => (
        <TableRow
          key={cluster.id}
          rowKey={cluster.id}
          expandLabel={cluster.name}
          expandedContent={
            cluster.nodes.length > 0 ? (
              <TableContainer ariaLabel={\`\${cluster.name} 节点子表\`}>
                <Table aria-label={\`\${cluster.name} 节点子表\`}>
                  <TableHeader>
                    <TableRow>
                      <TableCell isHeader>子节点名称</TableCell>
                      <TableCell isHeader>所属可用区</TableCell>
                      <TableCell isHeader>运行状态</TableCell>
                      <TableCell isHeader align="right">平均延迟</TableCell>
                      <TableCell isHeader align="right">节点配额</TableCell>
                      <TableCell isHeader align="right">操作</TableCell>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cluster.nodes.map((node) => (
                      <TableRow key={node.id}>
                        <TableCell>{node.name}</TableCell>
                        <TableCell tone="muted">{node.zone}</TableCell>
                        <TableCell>
                          <Badge color={node.status === "normal" ? "success" : "warning"}>
                            {node.status === "normal" ? "正常" : "高负载"}
                          </Badge>
                        </TableCell>
                        <TableCell align="right" tabular tone="muted">
                          <span className="font-mono">{node.latency}</span>
                        </TableCell>
                        <TableCell align="right" tabular>{node.quota}</TableCell>
                        <TableCell align="right">
                          <DataButton color="neutral">诊断</DataButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : undefined
          }
        >
          <TableCell subText={cluster.subText}>{cluster.name}</TableCell>
          <TableCell tone="muted">
            <span className="font-mono">{cluster.code}</span>
          </TableCell>
          <TableCell>
            <Badge color={cluster.status === "running" ? "success" : "neutral"}>
              {cluster.status === "running" ? "运行中" : "待机"}
            </Badge>
          </TableCell>
          <TableCell align="right" tabular>{cluster.quota}</TableCell>
          <TableCell align="right">
            <DataButton color="primary">配置</DataButton>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>`}
        >
          <TableContainer ariaLabel="服务集群与节点明细表">
            <Table
              aria-label="服务集群与节点明细表"
              expansion={{
                expandedKey: expandedClusterId,
                onChange: setExpandedClusterId,
              }}
            >
              <TableHeader>
                <TableRow>
                  <TableCell isHeader>服务集群</TableCell>
                  <TableCell isHeader>编码</TableCell>
                  <TableCell isHeader>状态</TableCell>
                  <TableCell isHeader align="right">
                    总并发配额
                  </TableCell>
                  <TableCell isHeader align="right">
                    操作
                  </TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SERVICE_CLUSTERS.map((cluster) => (
                  <TableRow
                    key={cluster.id}
                    rowKey={cluster.id}
                    expandLabel={cluster.name}
                    expandedContent={
                      cluster.nodes.length > 0 ? (
                        <TableContainer ariaLabel={`${cluster.name} 节点子表`}>
                          <Table aria-label={`${cluster.name} 节点子表`}>
                            <TableHeader>
                              <TableRow>
                                <TableCell isHeader>子节点名称</TableCell>
                                <TableCell isHeader>所属可用区</TableCell>
                                <TableCell isHeader>运行状态</TableCell>
                                <TableCell isHeader align="right">
                                  平均延迟
                                </TableCell>
                                <TableCell isHeader align="right">
                                  节点配额
                                </TableCell>
                                <TableCell isHeader align="right">
                                  操作
                                </TableCell>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {cluster.nodes.map((node) => (
                                <TableRow key={node.id}>
                                  <TableCell>
                                    <span className="font-medium text-ink">
                                      {node.name}
                                    </span>
                                  </TableCell>
                                  <TableCell tone="muted">
                                    {node.zone}
                                  </TableCell>
                                  <TableCell>
                                    <Badge
                                      color={
                                        node.status === "normal"
                                          ? "success"
                                          : "warning"
                                      }
                                    >
                                      {node.status === "normal"
                                        ? "正常"
                                        : "高负载"}
                                    </Badge>
                                  </TableCell>
                                  <TableCell align="right" tabular tone="muted">
                                    <span className="font-mono">
                                      {node.latency}
                                    </span>
                                  </TableCell>
                                  <TableCell align="right" tabular>
                                    {node.quota}
                                  </TableCell>
                                  <TableCell align="right">
                                    <DataButton
                                      color="neutral"
                                      onClick={() =>
                                        showToast({
                                          variant: "info",
                                          title: `节点诊断：${node.name}`,
                                        })
                                      }
                                    >
                                      诊断
                                    </DataButton>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      ) : undefined
                    }
                  >
                    <TableCell subText={cluster.subText}>
                      {cluster.name}
                    </TableCell>
                    <TableCell tone="muted">
                      <span className="font-mono">{cluster.code}</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        color={
                          cluster.status === "running" ? "success" : "neutral"
                        }
                      >
                        {cluster.status === "running" ? "运行中" : "待机"}
                      </Badge>
                    </TableCell>
                    <TableCell align="right" tabular>
                      <span className="font-medium text-ink">
                        {cluster.quota}
                      </span>
                    </TableCell>
                    <TableCell align="right">
                      <DataButton
                        color="primary"
                        onClick={() =>
                          showToast({
                            variant: "info",
                            title: `配置集群：${cluster.name}`,
                          })
                        }
                      >
                        配置
                      </DataButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </DemoCard>

        <PropsTable
          title="Table.expansion 行展开子表 Props"
          rows={[
            { name: "Table.expansion", type: "TableExpansion<Key>", description: "启用首列柔蓝展开触发器与跨列子表展开能力（固定手风琴单开，内嵌子表物理锁定深度为 1）" },
            { name: "expansion.defaultExpandedKey", type: "Key | null", defaultValue: "null", description: "非受控模式下初始默认展开的主行键" },
            { name: "expansion.expandedKey", type: "Key | null", description: "受控模式下当前展开的主行键" },
            { name: "expansion.onChange", type: "(expandedKey: Key | null) => void", description: "展开行切换回调（展开新行返回新行键，收起当前行返回 null）" },
            { name: "TableRow.rowKey", type: "React.Key", required: true, description: "主行唯一标识键" },
            { name: "TableRow.expandedContent", type: "ReactNode", description: "跨列内嵌子表内容；未传或为空时不渲染展开按钮并保留等宽对齐槽位" },
            { name: "TableRow.expandLabel", type: "string", description: "展开按钮无障碍读屏名称主体（如集群/订单名称，默认回退至 rowKey）" },
          ]}
        />
      </div>

      <Modal
        width="lg"
        isOpen={Boolean(roleModalMember)}
        onClose={() => setRoleModalMemberId(null)}
        onSubmit={handleSaveRoles}
        title={`关联角色 · ${roleModalMember?.name ?? ""}`}
      >
        <div>
          <Label>关联角色（已选 {draftRoleIds.length} 项）</Label>
          <Transfer<RoleItem>
            availableItems={availableRoles}
            selectedItems={selectedRoles}
            getKey={(role) => role.id}
            filterOption={(role, kw) => {
              const q = kw.trim().toLowerCase();
              if (!q) return true;
              return (
                role.name.toLowerCase().includes(q) ||
                role.code.toLowerCase().includes(q) ||
                role.module.toLowerCase().includes(q)
              );
            }}
            onChange={setDraftRoleIds}
            leftTitle="待分配角色"
            rightTitle="已关联角色"
            leftPlaceholder="按角色名称或编码搜索..."
            rightPlaceholder="筛选已关联角色..."
            renderItem={(role, side) => (
              <div className="min-w-0">
                <div
                  className={`text-body-sm truncate ${
                    side === "right"
                      ? "font-medium text-ink"
                      : "font-normal text-ink-secondary"
                  }`}
                >
                  {role.name}
                </div>
                <div className="mt-0.5 text-caption text-ink-muted truncate">
                  {role.module} · <span className="font-mono">{role.code}</span>
                </div>
              </div>
            )}
          />
        </div>
      </Modal>
    </div>
  );
}
