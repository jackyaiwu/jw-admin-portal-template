import { useState } from "react";
import {
  Badge,
  Button,
  DataButton,
  Input,
  Label,
  Modal,
  Pagination,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHeader,
  TableRow,
  TabPanel,
  Tabs,
  type TabItem,
} from "../../components";
import { useToast } from "../../context/ToastContext";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

const PERMISSION_TABS: readonly TabItem[] = [
  { value: "members", label: "空间成员" },
  { value: "roles", label: "角色权限" },
  { value: "invites", label: "待接受邀请" },
];

const OVERFLOW_TABS: readonly TabItem[] = [
  { value: "overview", label: "运行监控" },
  { value: "knowledge", label: "知识库绑定" },
  { value: "credentials", label: "访问凭证" },
  { value: "webhooks", label: "事件订阅" },
  { value: "quotas", label: "配额策略" },
  { value: "security", label: "安全护栏" },
  { value: "sso", label: "单点登录" },
  { value: "audit", label: "变更记录" },
];

const MEMBERS = [
  {
    id: "M-01",
    name: "陈琳",
    email: "lin.chen@company.com",
    dept: "AI 应用研发组",
    role: "应用管理员",
    primary: true,
    lastLogin: "2026-12-20 09:51",
  },
  {
    id: "M-02",
    name: "周明远",
    email: "my.zhou@company.com",
    dept: "法务风控组",
    role: "提示词工程师",
    primary: false,
    lastLogin: "2026-12-19 19:20",
  },
  {
    id: "M-03",
    name: "赵思琪",
    email: "siqi.zhao@company.com",
    dept: "合规内审部",
    role: "审计只读",
    primary: false,
    lastLogin: "2026-12-19 16:08",
  },
];

const ROLES = [
  {
    name: "超级管理员",
    scope: "拥有租户空间全部应用发布、密钥签发与账单权限",
    users: 2,
  },
  {
    name: "应用管理员",
    scope: "可创建、发布智能体与挂载知识库，不可管理组织账单",
    users: 8,
  },
  {
    name: "提示词工程师",
    scope: "可调试提示词与评测集，生产发版需管理员审批",
    users: 14,
  },
  {
    name: "审计只读",
    scope: "仅可查阅会话日志与变更流水，不可修改配置",
    users: 4,
  },
];

const INVITES = [
  {
    email: "han.lei@company.com",
    role: "提示词工程师",
    ttl: "剩余 46 小时",
  },
  {
    email: "xu.jia@company.com",
    role: "审计只读",
    ttl: "剩余 18 小时",
  },
];

const ROLE_OPTIONS = [
  { value: "engineer", label: "提示词工程师" },
  { value: "admin", label: "应用管理员" },
  { value: "auditor", label: "审计只读" },
];

export default function TabsShowcase() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState("members");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("engineer");

  const filteredMembers = MEMBERS.filter((m) => {
    const q = keyword.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <DemoCard
          title="标准页面卡片标签页 (Tabs & TabPanel)"
        description="自带一体化白底圆角卡片容器、1px 浅银灰细分割线与三边亮天蓝描边开口连通激活态；右侧操作区通过 actions 插槽按需放入搜索框与主按钮，新建/编辑表单由 Modal 模态阻断承载。"
        code={`import { useState } from "react";
import {
  Button,
  Input,
  Modal,
  Table,
  TableContainer,
  TabPanel,
  Tabs,
} from "@jackyaiwu/admin-portal";

const [activeTab, setActiveTab] = useState("members");
const [keyword, setKeyword] = useState("");
const [inviteOpen, setInviteOpen] = useState(false);

<Tabs
  value={activeTab}
  onValueChange={setActiveTab}
  ariaLabel="成员权限管理"
  items={[
    { value: "members", label: "空间成员" },
    { value: "roles", label: "角色权限" },
    { value: "invites", label: "待接受邀请" },
  ]}
  actions={
    <>
      {activeTab === "members" && (
        <div className="w-52">
          <Input
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.currentTarget.value)}
            placeholder="搜索姓名或企业邮箱…"
            aria-label="搜索成员"
          />
        </div>
      )}
      <Button onClick={() => setInviteOpen(true)}>邀请成员</Button>
    </>
  }
>
  <TabPanel value="members">
    <TableContainer ariaLabel="空间成员列表">
      <Table>{/* ... */}</Table>
    </TableContainer>
  </TabPanel>
  <TabPanel value="roles">
    <TableContainer ariaLabel="角色权限列表">
      <Table>{/* ... */}</Table>
    </TableContainer>
  </TabPanel>
  <TabPanel value="invites">
    <TableContainer ariaLabel="待接受邀请列表">
      <Table>{/* ... */}</Table>
    </TableContainer>
  </TabPanel>
</Tabs>`}
      >
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          ariaLabel="成员权限管理"
          items={PERMISSION_TABS}
          actions={
            <>
              {activeTab === "members" && (
                <div className="w-52">
                  <Input
                    type="search"
                    value={keyword}
                    onChange={(e) => setKeyword(e.currentTarget.value)}
                    placeholder="搜索姓名或企业邮箱…"
                    aria-label="搜索成员"
                  />
                </div>
              )}
              <Button onClick={() => setInviteOpen(true)}>邀请成员</Button>
            </>
          }
        >
          <TabPanel value="members">
            <TableContainer ariaLabel="空间成员列表">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableCell isHeader>成员</TableCell>
                    <TableCell isHeader>所属部门</TableCell>
                    <TableCell isHeader>分配角色</TableCell>
                    <TableCell isHeader>最近登录</TableCell>
                    <TableCell isHeader align="right">
                      操作
                    </TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell subText={member.email}>{member.name}</TableCell>
                      <TableCell>{member.dept}</TableCell>
                      <TableCell>
                        <Badge color={member.primary ? "primary" : "neutral"}>
                          {member.role}
                        </Badge>
                      </TableCell>
                      <TableCell tabular tone="muted">
                        <span className="font-mono">{member.lastLogin}</span>
                      </TableCell>
                      <TableCell align="right">
                        <div className="inline-flex items-center gap-1.5">
                          <DataButton
                            color="neutral"
                            onClick={() => setInviteOpen(true)}
                          >
                            变更角色
                          </DataButton>
                          <DataButton
                            color="error"
                            onClick={() =>
                              showToast({
                                variant: "warning",
                                title: `已触发移除「${member.name}」校验`,
                              })
                            }
                          >
                            移除
                          </DataButton>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <div className="border-t border-line-subtle px-5 py-3">
              <Pagination
                total={28}
                page={page}
                pageSize={10}
                onPageChange={setPage}
              />
            </div>
          </TabPanel>

          <TabPanel value="roles">
            <TableContainer ariaLabel="角色权限列表">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableCell isHeader>角色名称</TableCell>
                    <TableCell isHeader>权限范围说明</TableCell>
                    <TableCell isHeader align="right">
                      关联人数
                    </TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ROLES.map((role) => (
                    <TableRow key={role.name}>
                      <TableCell>
                        <span className="font-medium text-ink">{role.name}</span>
                      </TableCell>
                      <TableCell tone="muted">{role.scope}</TableCell>
                      <TableCell align="right" tabular>
                        <span className="font-mono">{role.users}</span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          <TabPanel value="invites">
            <TableContainer ariaLabel="待接受邀请列表">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableCell isHeader>受邀邮箱</TableCell>
                    <TableCell isHeader>预设角色</TableCell>
                    <TableCell isHeader>邀请有效期</TableCell>
                    <TableCell isHeader align="right">
                      操作
                    </TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {INVITES.map((inv) => (
                    <TableRow key={inv.email}>
                      <TableCell>
                        <span className="font-medium text-ink">{inv.email}</span>
                      </TableCell>
                      <TableCell>
                        <Badge color="neutral">{inv.role}</Badge>
                      </TableCell>
                      <TableCell tabular tone="muted">
                        <span className="font-mono">{inv.ttl}</span>
                      </TableCell>
                      <TableCell align="right">
                        <DataButton
                          color="primary"
                          onClick={() =>
                            showToast({
                              variant: "success",
                              title: `已向 ${inv.email} 重新发送邀请邮件`,
                            })
                          }
                        >
                          重发邮件
                        </DataButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>
        </Tabs>

        <Modal
          isOpen={inviteOpen}
          onClose={() => setInviteOpen(false)}
          title="邀请空间成员"
          submitText="发送邀请"
          onSubmit={() => {
            setInviteOpen(false);
            setInviteEmail("");
            showToast({
              variant: "success",
              title: "邀请已发送，弹窗打开期间已自动阻断背景标签页切换",
            });
          }}
        >
          <div>
            <Label htmlFor="tabs-demo-email" required>
              企业邮箱
            </Label>
            <Input
              id="tabs-demo-email"
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.currentTarget.value)}
              placeholder="name@company.com"
              required
            />
          </div>
          <div>
            <Label htmlFor="tabs-demo-role">分配角色</Label>
            <Select
              id="tabs-demo-role"
              value={inviteRole}
              onChange={(e) => setInviteRole(e.currentTarget.value)}
              options={ROLE_OPTIONS}
            />
          </div>
        </Modal>
        </DemoCard>

        <PropsTable
          title="Tabs Props"
          rows={[
            {
              name: "items",
              type: "readonly { value: string; label: string }[]",
              required: true,
              description: "顶部标签项数组（遵循纯文本单一标准，仅包含 value 与 label）",
            },
            {
              name: "value",
              type: "string",
              description: "受控模式下当前激活的标签值",
            },
            {
              name: "defaultValue",
              type: "string",
              defaultValue: "items[0]?.value",
              description: "非受控模式下初始激活的标签值",
            },
            {
              name: "onValueChange",
              type: "(value: string) => void",
              description: "用户点击或通过键盘方向键切换标签时的回调",
            },
            {
              name: "actions",
              type: "ReactNode",
              description: "顶栏右侧扩展操作区插槽（如按需放置搜索框与页面主按钮）",
            },
            {
              name: "ariaLabel",
              type: "string",
              defaultValue: '"内容视图切换"',
              description: "tablist 无障碍语义标签",
            },
            {
              name: "children",
              type: "ReactNode",
              required: true,
              description: "对应的多个 <TabPanel value=\"...\"> 内容面板",
            },
          ]}
        />
      </div>

      <div className="space-y-2.5">
        <DemoCard
          title="纯标签顶栏与多标签溢出滚动"
        description="不传 actions 时保持紧凑单行顶栏；当标签超出容器宽度时保持单行不折行，支持边缘渐隐遮罩以及键盘左右方向键 / Home / End 焦点联动切换。"
        code={`<Tabs
  defaultValue="overview"
  ariaLabel="应用详情视图"
  items={[
    { value: "overview", label: "运行监控" },
    { value: "knowledge", label: "知识库绑定" },
    { value: "credentials", label: "访问凭证" },
    { value: "webhooks", label: "事件订阅" },
    { value: "quotas", label: "配额策略" },
    { value: "security", label: "安全护栏" },
    { value: "sso", label: "单点登录" },
    { value: "audit", label: "变更记录" },
  ]}
>
  <TabPanel value="overview">
    <div className="p-5 text-body-sm text-ink-secondary">...</div>
  </TabPanel>
</Tabs>`}
      >
        <Tabs
          defaultValue="overview"
          ariaLabel="应用详情视图"
          items={OVERFLOW_TABS}
        >
          {OVERFLOW_TABS.map((item) => (
            <TabPanel key={item.value} value={item.value}>
              <div className="p-5 text-body-sm text-ink-secondary">
                当前挂载面板：
                <span className="ml-1 font-semibold text-ink">
                  {item.label}
                </span>
                （切换至其他标签时自动卸载当前面板，切入时重新挂载加载最新数据）
              </div>
            </TabPanel>
          ))}
        </Tabs>
        </DemoCard>

        <PropsTable
          title="TabPanel Props"
          rows={[
            {
              name: "value",
              type: "string",
              required: true,
              description: "与 items[].value 匹配的面板唯一标识；仅在激活时挂载渲染",
            },
            {
              name: "children",
              type: "ReactNode",
              required: true,
              description: "面板内容（直接嵌套 <TableContainer> 时自动消除内层重复外框）",
            },
          ]}
        />
      </div>
    </div>
  );
}
