import { Switch } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

export default function SwitchShowcase() {
  return (
    <div className="space-y-5">
      <DemoCard
        title="设置开关"
        code={`import { Switch } from "@/components";

<Switch name="assignment" label="自动分配任务" />
<Switch name="email" label="接收邮件提醒" defaultChecked />
<Switch name="audit" label="记录审计日志" defaultChecked disabled />`}
      >
        <div className="flex flex-wrap gap-x-5">
          <Switch name="assignment" label="自动分配任务" />
          <Switch name="email" label="接收邮件提醒" defaultChecked />
          <Switch name="audit" label="记录审计日志" defaultChecked disabled />
        </div>
      </DemoCard>

      <PropsTable
        title="Switch Props"
        rows={[
          { name: "label", type: "string", required: true, description: "开关对应的设置名称" },
          { name: "name / value", type: "string", description: "字段名和开启时提交的值" },
          { name: "checked / defaultChecked", type: "boolean", description: "受控开关状态或非受控初始状态" },
          { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "通过事件的 target.checked 读取开关状态" },
          { name: "disabled", type: "boolean", defaultValue: "false", description: "禁止切换" },
        ]}
      />
    </div>
  );
}
