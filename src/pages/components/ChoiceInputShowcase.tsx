import { useState } from "react";
import { ChoiceInput } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

export default function ChoiceInputShowcase() {
  const [taskConfirmed, setTaskConfirmed] = useState(true);
  const [updateConfirmed, setUpdateConfirmed] = useState(false);
  const [assignmentEnabled, setAssignmentEnabled] = useState(false);

  return (
    <div className="space-y-5">
      <DemoCard
        title="复选、单选与开关"
        code={`import { useState } from "react";
import { ChoiceInput } from "@jackyaiwu/admin-portal";

function NotificationSettings() {
  const [taskConfirmed, setTaskConfirmed] = useState(true);
  const [updateConfirmed, setUpdateConfirmed] = useState(false);
  const [assignmentEnabled, setAssignmentEnabled] = useState(false);

  return (
    <>
      <fieldset>
        <legend>复选框</legend>
        <ChoiceInput
          type="checkbox" name="topics" value="tasks" label="任务提醒" required
          checked={taskConfirmed}
          onChange={(event) => setTaskConfirmed(event.currentTarget.checked)}
          success={taskConfirmed}
          error={!taskConfirmed}
          hint={taskConfirmed ? "校验通过" : "请确认任务提醒"}
        />
        <ChoiceInput
          type="checkbox" name="topics" value="updates" label="产品更新" required
          checked={updateConfirmed}
          onChange={(event) => setUpdateConfirmed(event.currentTarget.checked)}
          success={updateConfirmed}
          error={!updateConfirmed}
          hint={updateConfirmed ? "校验通过" : "请确认产品更新"}
        />
        <ChoiceInput type="checkbox" name="topics" value="security" label="安全提醒" defaultChecked disabled />
      </fieldset>

      <fieldset>
        <legend>单选框</legend>
        <ChoiceInput type="radio" name="channel" value="inbox" label="站内信" defaultChecked />
        <ChoiceInput type="radio" name="channel" value="email" label="邮件" />
        <ChoiceInput type="radio" name="channel" value="sms" label="短信" disabled />
      </fieldset>

      <fieldset>
        <legend>开关</legend>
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
        <ChoiceInput type="switch" name="audit" label="记录审计日志" defaultChecked disabled />
      </fieldset>
    </>
  );
}`}
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <fieldset className="min-w-0">
            <legend className="text-body-sm font-medium text-ink">复选框</legend>
            <div className="flex flex-col items-start">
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
              <ChoiceInput type="checkbox" name="topics" value="security" label="安全提醒" defaultChecked disabled />
            </div>
          </fieldset>
          <fieldset className="min-w-0">
            <legend className="text-body-sm font-medium text-ink">单选框</legend>
            <div className="flex flex-col items-start">
              <ChoiceInput type="radio" name="channel" value="inbox" label="站内信" defaultChecked />
              <ChoiceInput type="radio" name="channel" value="email" label="邮件" />
              <ChoiceInput type="radio" name="channel" value="sms" label="短信" disabled />
            </div>
          </fieldset>
          <fieldset className="min-w-0">
            <legend className="text-body-sm font-medium text-ink">开关</legend>
            <div className="flex flex-col items-start">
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
              <ChoiceInput type="switch" name="audit" label="记录审计日志" defaultChecked disabled />
            </div>
          </fieldset>
        </div>
      </DemoCard>

      <PropsTable
        title="ChoiceInput Props"
        rows={[
          { name: "type", type: '"checkbox" | "radio" | "switch"', required: true, description: "控件类型，分别对应复选框、单选框和开关" },
          { name: "label", type: "string", required: true, description: "可点击的控件标签" },
          { name: "name / value", type: "string", description: "表单字段名和选中时提交的值。同组单选框必须提供相同的 name" },
          { name: "checked / defaultChecked", type: "boolean", description: "受控选中状态或非受控初始状态" },
          { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "选中状态变化时触发，通过 event.currentTarget.checked 读取状态" },
          { name: "required / disabled", type: "boolean", defaultValue: "false", description: "必填与禁用状态" },
          { name: "success / error", type: "boolean", defaultValue: "false", description: "校验成功与错误状态，错误优先" },
          { name: "hint", type: "string", description: "底部辅助说明或校验提示" },
        ]}
      />
    </div>
  );
}
