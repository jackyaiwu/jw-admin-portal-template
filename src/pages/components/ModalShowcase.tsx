import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Badge,
  Button,
  Input,
  Label,
  Modal,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHeader,
  TableRow,
  TextArea,
  type ModalWidth,
} from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

type ProjectField = "name" | "owner";
type DemoKind = "create" | "edit" | "auto-table" | "lg-grid" | "xl-table";

interface CandidateMember {
  id: string;
  name: string;
  department: string;
  email: string;
  role: string;
  status: "在岗" | "轮值";
}

const CANDIDATE_MEMBERS: CandidateMember[] = [
  {
    id: "USR-1024",
    name: "陈思远",
    department: "平台架构部 / 基础组件组",
    email: "siyuan.chen@uiux.local",
    role: "架构负责人",
    status: "在岗",
  },
  {
    id: "USR-1048",
    name: "林知夏",
    department: "企业应用部 / 控制台产品组",
    email: "zhixia.lin@uiux.local",
    role: "产品设计师",
    status: "在岗",
  },
  {
    id: "USR-1092",
    name: "周明轩",
    department: "云原生研发部 / 网关安全组",
    email: "mingxuan.zhou@uiux.local",
    role: "安全工程师",
    status: "轮值",
  },
];

export default function ModalShowcase() {
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [demoKind, setDemoKind] = useState<DemoKind>("create");
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [env, setEnv] = useState("prod");
  const [quota, setQuota] = useState("1000");
  const [remark, setRemark] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>(["USR-1024"]);
  const [errors, setErrors] = useState<Partial<Record<ProjectField, string>>>({});
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const openDemo = (kind: DemoKind) => {
    setDemoKind(kind);
    setErrors({});
    if (kind === "create") {
      setName("");
      setOwner("");
      setRemark("");
    } else {
      setName("统一设计系统规范");
      setOwner("siyuan.chen@uiux.local");
      setEnv("prod");
      setQuota("2000");
      setRemark("收敛企业级互联网产品统一组件与色彩字体标准。");
    }
    setIsOpen(true);
  };

  function showFieldError(field: ProjectField, event: FormEvent<HTMLInputElement>) {
    event.preventDefault();
    const input = event.currentTarget;
    const message = field === "name" ? "请输入项目名称" : "请输入包含 @ 的有效邮箱";
    setErrors((current) => ({ ...current, [field]: message }));

    if (input.form?.querySelector("input:invalid") === input) {
      requestAnimationFrame(() => input.focus());
    }
  }

  function clearFieldError(field: ProjectField, input: HTMLInputElement) {
    if (input.validity.valid) {
      setErrors((current) =>
        current[field] ? { ...current, [field]: undefined } : current,
      );
    }
  }

  const modalConfig: Record<
    DemoKind,
    { title: string; submitText: string; width: ModalWidth }
  > = {
    create: { title: "新建项目", submitText: "创建", width: "auto" },
    edit: { title: "编辑项目", submitText: "保存", width: "auto" },
    "auto-table": {
      title: "关联项目成员（width=\"auto\" 随表格内容自动撑宽）",
      submitText: "确认关联",
      width: "auto",
    },
    "lg-grid": {
      title: "服务配额配置（width=\"lg\" · 768px 双列表单）",
      submitText: "保存配置",
      width: "lg",
    },
    "xl-table": {
      title: "批量授权成员（width=\"xl\" · 1024px 宽版表格）",
      submitText: "确认授权",
      width: "xl",
    },
  };

  const activeConfig = modalConfig[demoKind];

  const handleSubmit = () => {
    setSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      setSubmitting(false);
      setIsOpen(false);
      showToast({
        variant: "success",
        title:
          demoKind === "auto-table" || demoKind === "xl-table"
            ? `已关联 ${selectedIds.length} 名成员`
            : demoKind === "create"
              ? `已创建：${name}`
              : `已保存修改：${name}`,
      });
    }, 500);
  };

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="标准表单弹窗（自适应撑宽与预设宽度档位）"
        description="默认 width=&quot;auto&quot; 保底 512px 并随内部表格或宽布局自动撑大（上限 1152px），TextArea 输入长文本保持稳定不抖动；同时提供 md / lg / xl 档位适配流式双列表单与宽表，顶部标题栏与底部操作栏固定不随内容滚动。"
        code={`import { Button, Input, Label, Modal, TextArea } from "@jackyaiwu/admin-portal";

{/* 1. 默认 width="auto"：常规单列表单保持 512px，放入宽表格/宽面板时自动撑大（上限 1152px） */}
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onSubmit={handleSubmit}
  title="新建项目"
  submitText="创建"
  submitting={submitting}
>
  <div>
    <Label htmlFor="proj-name" required>项目名称</Label>
    <Input id="proj-name" value={name} onChange={(e) => setName(e.currentTarget.value)} required />
  </div>
  <div>
    <Label htmlFor="proj-remark">项目描述</Label>
    <TextArea id="proj-remark" value={remark} onChange={setRemark} />
  </div>
</Modal>

{/* 2. 预设档位 width="lg" (768px 双列 / 穿梭框) 或 width="xl" (1024px 宽表格) */}
<Modal
  isOpen={isGridOpen}
  onClose={() => setIsGridOpen(false)}
  onSubmit={handleSaveConfig}
  width="lg"
  title="服务配额配置"
>
  <div className="grid gap-4 sm:grid-cols-2">
    {/* w-full 双列流式表单控件 */}
  </div>
</Modal>`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary" onClick={() => openDemo("create")}>
            新建项目（默认 auto · 512px）
          </Button>
          <Button variant="outline" onClick={() => openDemo("edit")}>
            编辑项目
          </Button>
          <Button variant="outline" onClick={() => openDemo("auto-table")}>
            宽内容自动撑开（auto）
          </Button>
          <Button variant="outline" onClick={() => openDemo("lg-grid")}>
            双列表单（lg · 768px）
          </Button>
          <Button variant="outline" onClick={() => openDemo("xl-table")}>
            宽版表格（xl · 1024px）
          </Button>
        </div>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          onSubmit={handleSubmit}
          width={activeConfig.width}
          title={activeConfig.title}
          submitText={activeConfig.submitText}
          submitting={submitting}
        >
          {demoKind === "create" || demoKind === "edit" ? (
            <>
              <div>
                <Label htmlFor="proj-name" required>
                  项目名称
                </Label>
                <Input
                  id="proj-name"
                  placeholder="请输入项目名称"
                  value={name}
                  required
                  pattern=".*\S.*"
                  error={Boolean(errors.name)}
                  hint={errors.name}
                  onInvalid={(event) => showFieldError("name", event)}
                  onChange={(event) => {
                    setName(event.currentTarget.value);
                    clearFieldError("name", event.currentTarget);
                  }}
                />
              </div>
              <div>
                <Label htmlFor="proj-owner" required>
                  负责人邮箱
                </Label>
                <Input
                  id="proj-owner"
                  type="email"
                  placeholder="name@company.com"
                  value={owner}
                  required
                  error={Boolean(errors.owner)}
                  hint={errors.owner}
                  onInvalid={(event) => showFieldError("owner", event)}
                  onChange={(event) => {
                    setOwner(event.currentTarget.value);
                    clearFieldError("owner", event.currentTarget);
                  }}
                />
              </div>
              <div>
                <Label htmlFor="proj-remark">项目描述</Label>
                <TextArea
                  id="proj-remark"
                  placeholder="请输入项目用途与背景（连续输入长文本将自动折行增高，不会横向撑晃弹窗）..."
                  value={remark}
                  onChange={setRemark}
                />
              </div>
            </>
          ) : demoKind === "lg-grid" ? (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="cfg-name" required>
                    服务名称
                  </Label>
                  <Input
                    id="cfg-name"
                    value={name}
                    required
                    onChange={(event) => setName(event.currentTarget.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="cfg-owner" required>
                    负责人邮箱
                  </Label>
                  <Input
                    id="cfg-owner"
                    type="email"
                    value={owner}
                    required
                    onChange={(event) => setOwner(event.currentTarget.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="cfg-env">部署环境</Label>
                  <Select
                    id="cfg-env"
                    value={env}
                    onChange={(value) => setEnv(String(value))}
                    options={[
                      { value: "prod", label: "生产环境（Production）" },
                      { value: "staging", label: "预发环境（Staging）" },
                    ]}
                  />
                </div>
                <div>
                  <Label htmlFor="cfg-quota">并发配额上限（QPS）</Label>
                  <Input
                    id="cfg-quota"
                    type="number"
                    value={quota}
                    onChange={(event) => setQuota(event.currentTarget.value)}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="cfg-remark">变更说明</Label>
                <TextArea
                  id="cfg-remark"
                  value={remark}
                  onChange={setRemark}
                />
              </div>
            </>
          ) : (
            <TableContainer ariaLabel="候选项目成员列表">
              <Table
                selection={{
                  rowKeys: CANDIDATE_MEMBERS.map((item) => item.id),
                  value: selectedIds,
                  onChange: setSelectedIds,
                }}
              >
                <TableHeader>
                  <TableRow>
                    <TableCell isHeader>工号</TableCell>
                    <TableCell isHeader>姓名</TableCell>
                    <TableCell isHeader>所属部门</TableCell>
                    <TableCell isHeader>企业邮箱</TableCell>
                    <TableCell isHeader>项目角色</TableCell>
                    <TableCell isHeader>状态</TableCell>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {CANDIDATE_MEMBERS.map((member) => (
                    <TableRow key={member.id} rowKey={member.id}>
                      <TableCell tone="muted" tabular>
                        <span className="whitespace-nowrap font-mono">
                          {member.id}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="whitespace-nowrap font-medium">
                          {member.name}
                        </span>
                      </TableCell>
                      <TableCell tone="muted">
                        <span className="whitespace-nowrap">
                          {member.department}
                        </span>
                      </TableCell>
                      <TableCell tone="muted">
                        <span className="whitespace-nowrap font-mono">
                          {member.email}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="whitespace-nowrap">{member.role}</span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="light"
                          color={member.status === "在岗" ? "success" : "primary"}
                        >
                          {member.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Modal>
      </DemoCard>

      <PropsTable
        title="Modal Props"
        rows={[
          { name: "isOpen", type: "boolean", required: true, description: "是否打开弹窗" },
          { name: "onClose", type: "() => void", required: true, description: "取消或关闭弹窗回调" },
          { name: "onSubmit", type: "(e: FormEvent<HTMLFormElement>) => void", required: true, description: "表单提交回调（内部已自动执行 preventDefault）" },
          { name: "title", type: "string", required: true, description: "弹窗顶部固定标题" },
          { name: "children", type: "ReactNode", required: true, description: "弹窗主体内容（顶部标题栏与底部按钮栏固定，超出高度或最大宽度时仅主体区独立滚动）" },
          { name: "width", type: '"auto" | "md" | "lg" | "xl"', defaultValue: '"auto"', description: "弹窗宽度策略：auto 保底 512px 并随宽内容自动撑开（上限 1152px）；md 固定 512px；lg 固定 768px（双列表单/穿梭框）；xl 固定 1024px（宽版表格）" },
          { name: "submitText", type: "string", defaultValue: '"保存"', description: "底部主提交按钮文案" },
          { name: "cancelText", type: "string", defaultValue: '"取消"', description: "底部取消按钮文案" },
          { name: "submitting", type: "boolean", defaultValue: "false", description: "提交中状态（自动锁定按钮与关闭操作防连点）" },
        ]}
      />
    </div>
  );
}
