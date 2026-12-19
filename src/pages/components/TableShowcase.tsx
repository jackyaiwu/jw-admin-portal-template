import { useState } from "react";
import {
  Badge,
  DataBadge,
  DataButton,
  Table,
  TableBody,
  TableCell,
  type TableCellSubTextVariant,
  TableContainer,
  TableHeader,
  TableRow,
  type TableSelection,
} from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

interface MockMember {
  id: string;
  name: string;
  email: string;
  roleCount: number;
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
    roleCount: 3,
    status: "active",
    quota: 1280,
    quotaSubText: "总额度 2,000 分钟",
    quotaSubVariant: "info",
  },
  {
    id: "U-1002",
    name: "林嘉欣",
    email: "jiaxin.lin@uiux.local",
    roleCount: 2,
    status: "active",
    quota: 640,
    quotaSubText: "总额度 1,000 分钟",
    quotaSubVariant: "info",
  },
  {
    id: "U-1003",
    name: "周明宇",
    email: "mingyu.zhou@uiux.local",
    roleCount: 1,
    status: "pending",
    quota: 80,
    quotaSubText: "额度即将耗尽",
    quotaSubVariant: "warning",
  },
  {
    id: "U-1004",
    name: "赵安琪",
    email: "anqi.zhao@uiux.local",
    roleCount: 1,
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

export default function TableShowcase() {
  const { showToast } = useToast();
  const [rows, setRows] = useState<MockMember[]>(INITIAL_ROWS);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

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

  function renderMemberTable(labelId: string, selection?: TableSelection<string>) {
    return (
      <TableContainer ariaLabelledBy={labelId}>
        <Table aria-labelledby={labelId} selection={selection}>
          <TableHeader sticky>
            <TableRow>
              <TableCell isHeader>编号</TableCell>
              <TableCell isHeader>成员信息</TableCell>
              <TableCell isHeader>角色</TableCell>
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
                      onClick={() =>
                        showToast({
                          variant: "info",
                          title: `${row.name} 关联了 ${row.roleCount} 个角色`,
                        })
                      }
                    >
                      {row.roleCount} 个角色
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
    <div className="space-y-5">
      <DemoCard
        title="标准数据表格"
        code={`import { useState } from "react";
import {
  TableContainer, Table, TableHeader, TableBody, TableRow, TableCell,
  Badge, DataBadge, DataButton, type TableSelection,
} from "@jackyaiwu/admin-portal";

function MemberTables() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);

  function renderMemberTable(labelId: string, selection?: TableSelection<string>) {
    return (
      <TableContainer ariaLabelledBy={labelId}>
        <Table aria-labelledby={labelId} selection={selection}>
          <TableHeader sticky>
            <TableRow>
              <TableCell isHeader>编号</TableCell>
              <TableCell isHeader>成员信息</TableCell>
              <TableCell isHeader>角色</TableCell>
              <TableCell isHeader>状态</TableCell>
              <TableCell isHeader>可用额度</TableCell>
              <TableCell isHeader align="right">操作</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id} rowKey={selection ? row.id : undefined}>
                <TableCell tabular tone="muted">
                  <span className="font-mono">{row.id}</span>
                </TableCell>
                <TableCell subText={row.email}>{row.name}</TableCell>
                <TableCell>
                  <DataBadge onClick={() => {}}>{row.roleCount} 个角色</DataBadge>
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
      </TableContainer>
    );
  }

  return (
    <>
      <h3 id="standard-table-title">普通表格</h3>
      {renderMemberTable("standard-table-title")}

      <h3 id="selectable-table-title">可勾选表格</h3>
      {renderMemberTable("selectable-table-title", {
        rowKeys: rows.map((row) => row.id),
        value: selectedKeys,
        onChange: setSelectedKeys,
      })}
    </>
  );
}`}
      >
        <div className="space-y-5">
          <section className="space-y-2">
            <h3 id="standard-table-title" className="text-title-card font-semibold text-ink">
              普通表格
            </h3>
            {renderMemberTable("standard-table-title")}
          </section>

          <section className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 id="selectable-table-title" className="text-title-card font-semibold text-ink">
                可勾选表格
              </h3>
              <p role="status" className="text-body-sm text-ink-muted tabular-nums">
                已勾选 {selectedKeys.length} 行
              </p>
            </div>
            {renderMemberTable("selectable-table-title", {
              rowKeys: rows.map((row) => row.id),
              value: selectedKeys,
              onChange: setSelectedKeys,
            })}
          </section>
        </div>
      </DemoCard>

      <PropsTable
        title="行勾选配置"
        rows={[
          { name: "Table.selection", type: "TableSelection", description: "启用勾选。rowKeys 是当前页可勾选行键，value 是已选行键，onChange 接收变更后的行键。全选只操作当前页" },
          { name: "TableRow.rowKey", type: "React.Key", description: "行的唯一键，与 selection.rowKeys 对应" },
        ]}
      />

      <PropsTable
        title="TableCell Props"
        rows={[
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
  );
}
