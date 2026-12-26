import { useState } from "react";
import { ChoiceInput } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

export default function ChoiceInputShowcase() {
  const [taskConfirmed, setTaskConfirmed] = useState(true);
  const [updateConfirmed, setUpdateConfirmed] = useState(false);
  const [assignmentEnabled, setAssignmentEnabled] = useState(false);

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <DemoCard
          title="ChoiceInput 复选框 (Checkbox)"
          code={`import { useState } from "react";
import { ChoiceInput } from "@jackyaiwu/admin-portal";

const [taskConfirmed, setTaskConfirmed] = useState(true);
const [updateConfirmed, setUpdateConfirmed] = useState(false);

<ChoiceInput
  type="checkbox"
  name="topics"
  value="tasks"
  label="任务提醒"
  required
  checked={taskConfirmed}
  onChange={(event) => setTaskConfirmed(event.currentTarget.checked)}
  success={taskConfirmed}
  error={!taskConfirmed}
  hint={taskConfirmed ? "校验通过" : "请确认任务提醒"}
/>
<ChoiceInput
  type="checkbox"
  name="topics"
  value="updates"
  label="产品更新"
  required
  checked={updateConfirmed}
  onChange={(event) => setUpdateConfirmed(event.currentTarget.checked)}
  success={updateConfirmed}
  error={!updateConfirmed}
  hint={updateConfirmed ? "校验通过" : "请确认产品更新"}
/>
<ChoiceInput
  type="checkbox"
  name="topics"
  value="security"
  label="安全提醒（禁用）"
  defaultChecked
  disabled
/>`}
        >
          <fieldset className="min-w-0">
            <legend className="sr-only">复选框示例</legend>
            <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
              <ChoiceInput
                type="checkbox"
                name="topics"
                value="tasks"
                label="任务提醒"
                required
                checked={taskConfirmed}
                onChange={(event) =>
                  setTaskConfirmed(event.currentTarget.checked)
                }
                success={taskConfirmed}
                error={!taskConfirmed}
                hint={taskConfirmed ? "校验通过" : "请确认任务提醒"}
              />
              <ChoiceInput
                type="checkbox"
                name="topics"
                value="updates"
                label="产品更新"
                required
                checked={updateConfirmed}
                onChange={(event) =>
                  setUpdateConfirmed(event.currentTarget.checked)
                }
                success={updateConfirmed}
                error={!updateConfirmed}
                hint={updateConfirmed ? "校验通过" : "请确认产品更新"}
              />
              <ChoiceInput
                type="checkbox"
                name="topics"
                value="security"
                label="安全提醒（禁用）"
                defaultChecked
                disabled
              />
            </div>
          </fieldset>
        </DemoCard>

        <PropsTable
          title="ChoiceInput（Checkbox 复选框）Props"
          rows={[
            { name: "type", type: '"checkbox"', required: true, description: "指定为多项复选框模式" },
            { name: "label", type: "string", required: true, description: "可点击的复选框标签文案" },
            { name: "name / value", type: "string", description: "表单提交字段名与勾选值" },
            { name: "checked / defaultChecked", type: "boolean", description: "受控选中状态或非受控初始状态" },
            { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "状态变化时通过 event.currentTarget.checked 读取" },
            { name: "required / disabled", type: "boolean", defaultValue: "false", description: "必填与禁用状态" },
            { name: "success / error", type: "boolean", defaultValue: "false", description: "校验成功与错误状态（错误优先）" },
            { name: "hint", type: "string", description: "底部辅助说明或校验提示" },
          ]}
        />
      </div>

      <div className="space-y-2.5">
        <DemoCard
          title="ChoiceInput 单选框 (Radio)"
          code={`import { ChoiceInput } from "@jackyaiwu/admin-portal";

<fieldset>
  <legend className="sr-only">通知渠道</legend>
  <ChoiceInput type="radio" name="channel" value="inbox" label="站内信" defaultChecked />
  <ChoiceInput type="radio" name="channel" value="email" label="企业邮件" />
  <ChoiceInput type="radio" name="channel" value="sms" label="短信通道（禁用）" disabled />
</fieldset>`}
        >
          <fieldset className="min-w-0">
            <legend className="sr-only">单选框示例</legend>
            <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
              <ChoiceInput
                type="radio"
                name="channel"
                value="inbox"
                label="站内信"
                defaultChecked
              />
              <ChoiceInput
                type="radio"
                name="channel"
                value="email"
                label="企业邮件"
              />
              <ChoiceInput
                type="radio"
                name="channel"
                value="sms"
                label="短信通道（禁用）"
                disabled
              />
            </div>
          </fieldset>
        </DemoCard>

        <PropsTable
          title="ChoiceInput（Radio 单选框）Props"
          rows={[
            { name: "type", type: '"radio"', required: true, description: "指定为互斥单选框模式" },
            { name: "name", type: "string", required: true, description: "同组互斥单选框必须共享相同的 name" },
            { name: "value", type: "string", required: true, description: "当前单选项对应的提交值" },
            { name: "label", type: "string", required: true, description: "可点击的单选项标签文案" },
            { name: "checked / defaultChecked", type: "boolean", description: "受控选中态或非受控默认选中项" },
            { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "选中切换回调" },
            { name: "disabled", type: "boolean", defaultValue: "false", description: "是否禁用该单选项" },
          ]}
        />
      </div>

      <div className="space-y-2.5">
        <DemoCard
          title="ChoiceInput 开关 (Switch)"
          code={`import { useState } from "react";
import { ChoiceInput } from "@jackyaiwu/admin-portal";

const [assignmentEnabled, setAssignmentEnabled] = useState(false);

<ChoiceInput
  type="switch"
  name="assignment"
  label="自动分配任务"
  checked={assignmentEnabled}
  onChange={(event) => setAssignmentEnabled(event.currentTarget.checked)}
  success={assignmentEnabled}
  hint={assignmentEnabled ? "新任务将自动分配" : undefined}
/>
<ChoiceInput type="switch" name="email" label="接收邮件提醒" defaultChecked />
<ChoiceInput type="switch" name="audit" label="记录审计日志（锁定）" defaultChecked disabled />`}
        >
          <fieldset className="min-w-0">
            <legend className="sr-only">开关示例</legend>
            <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
              <ChoiceInput
                type="switch"
                name="assignment"
                label="自动分配任务"
                checked={assignmentEnabled}
                onChange={(event) =>
                  setAssignmentEnabled(event.currentTarget.checked)
                }
                success={assignmentEnabled}
                hint={assignmentEnabled ? "新任务将自动分配" : undefined}
              />
              <ChoiceInput
                type="switch"
                name="email"
                label="接收邮件提醒"
                defaultChecked
              />
              <ChoiceInput
                type="switch"
                name="audit"
                label="记录审计日志（锁定）"
                defaultChecked
                disabled
              />
            </div>
          </fieldset>
        </DemoCard>

        <PropsTable
          title="ChoiceInput（Switch 开关）Props"
          rows={[
            { name: "type", type: '"switch"', required: true, description: "指定为即时布尔开关模式（自动注入 role=\"switch\"）" },
            { name: "label", type: "string", required: true, description: "开关右侧可点击标签" },
            { name: "checked / defaultChecked", type: "boolean", description: "受控开关状态或非受控初始状态" },
            { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "开关切换回调，通过 event.currentTarget.checked 读取" },
            { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用锁定开关" },
            { name: "success / error", type: "boolean", defaultValue: "false", description: "校验反馈状态" },
            { name: "hint", type: "string", description: "底部辅助提示文案" },
          ]}
        />
      </div>
    </div>
  );
}
