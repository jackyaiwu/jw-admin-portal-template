import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button, Input, Label, Modal, TextArea } from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

type ProjectField = "name" | "owner";

export default function ModalShowcase() {
  const { showToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [owner, setOwner] = useState("");
  const [remark, setRemark] = useState("");
  const [errors, setErrors] = useState<Partial<Record<ProjectField, string>>>({});
  const submitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const openCreateModal = () => {
    setMode("create");
    setName("");
    setOwner("");
    setRemark("");
    setErrors({});
    setIsOpen(true);
  };

  const openEditModal = () => {
    setMode("edit");
    setName("统一设计系统规范");
    setOwner("siyuan.chen@uiux.local");
    setRemark("收敛企业级互联网产品统一组件与色彩字体标准。");
    setErrors({});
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
      setErrors((current) => current[field] ? { ...current, [field]: undefined } : current);
    }
  }

  const handleSubmit = () => {
    setSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      setSubmitting(false);
      setIsOpen(false);
      showToast({
        variant: "success",
        title: mode === "create" ? `已创建：${name}` : `已保存修改：${name}`,
      });
    }, 500);
  };

  return (
    <div className="space-y-5">
      <DemoCard
        title="新建 / 编辑标准表单弹窗"
        code={`import { Button, Input, Label, Modal, TextArea } from "@jackyaiwu/admin-portal";

<Button variant="primary" onClick={openCreateModal}>新建项目</Button>
<Button variant="outline" onClick={openEditModal}>编辑项目</Button>

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onSubmit={handleSubmit}
  title={mode === "create" ? "新建项目" : "编辑项目"}
  submitText={mode === "create" ? "创建" : "保存"}
  submitting={submitting}
>
  <div>
    <Label htmlFor="proj-name" required>项目名称</Label>
    <Input
      id="proj-name"
      placeholder="请输入项目名称"
      value={name}
      required
      pattern=".*\\S.*"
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
    <Label htmlFor="proj-owner" required>负责人邮箱</Label>
    <Input
      id="proj-owner"
      type="email"
      placeholder="name@company.com"
      value={owner}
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
      placeholder="请输入项目用途与背景..."
      value={remark}
      onChange={setRemark}
    />
  </div>
</Modal>`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary" onClick={openCreateModal}>
            新建项目
          </Button>
          <Button variant="outline" onClick={openEditModal}>
            编辑项目
          </Button>
        </div>

        <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          onSubmit={handleSubmit}
          title={mode === "create" ? "新建项目" : "编辑项目"}
          submitText={mode === "create" ? "创建" : "保存"}
          submitting={submitting}
        >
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
              placeholder="请输入项目用途与背景..."
              value={remark}
              onChange={setRemark}
            />
          </div>
        </Modal>
      </DemoCard>

      <PropsTable
        title="Modal Props"
        rows={[
          { name: "isOpen", type: "boolean", required: true, description: "是否打开弹窗" },
          { name: "onClose", type: "() => void", required: true, description: "取消或关闭弹窗回调" },
          { name: "onSubmit", type: "(e: FormEvent<HTMLFormElement>) => void", required: true, description: "表单提交回调（内部已自动执行 preventDefault）" },
          { name: "title", type: "string", required: true, description: "弹窗顶部固定标题" },
          { name: "children", type: "ReactNode", required: true, description: "表单字段内容（直接放置 Label + Input / TextArea 等控件）" },
          { name: "submitText", type: "string", defaultValue: '"保存"', description: "底部主提交按钮文案" },
          { name: "cancelText", type: "string", defaultValue: '"取消"', description: "底部取消按钮文案" },
          { name: "submitting", type: "boolean", defaultValue: "false", description: "提交中状态（自动锁定按钮与关闭操作防连点）" },
        ]}
      />
    </div>
  );
}
