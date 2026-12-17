import { Checkbox } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

export default function CheckboxShowcase() {
  return (
    <div className="space-y-5">
      <DemoCard
        title="独立勾选"
        code={`import { Checkbox } from "@/components";

<fieldset>
  <legend>通知内容</legend>
  <Checkbox name="topics" value="tasks" label="任务提醒" defaultChecked />
  <Checkbox name="topics" value="updates" label="产品更新" />
  <Checkbox name="topics" value="security" label="安全提醒" defaultChecked disabled />
</fieldset>`}
      >
        <fieldset>
          <legend className="text-body-sm font-medium text-ink">通知内容</legend>
          <div className="flex flex-wrap gap-x-5">
            <Checkbox name="topics" value="tasks" label="任务提醒" defaultChecked />
            <Checkbox name="topics" value="updates" label="产品更新" />
            <Checkbox name="topics" value="security" label="安全提醒" defaultChecked disabled />
          </div>
        </fieldset>
      </DemoCard>

      <PropsTable
        title="Checkbox Props"
        rows={[
          { name: "label", type: "string", required: true, description: "复选框名称，点击标签即可切换" },
          { name: "name / value", type: "string", description: "字段名和勾选时提交的值" },
          { name: "checked / defaultChecked", type: "boolean", description: "受控勾选状态或非受控初始状态" },
          { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "勾选变化时触发" },
          { name: "required / disabled", type: "boolean", defaultValue: "false", description: "必填与禁用状态" },
        ]}
      />
    </div>
  );
}
