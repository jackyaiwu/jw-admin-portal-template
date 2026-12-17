import { Radio } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

export default function RadioShowcase() {
  return (
    <div className="space-y-5">
      <DemoCard
        title="互斥选项"
        code={`import { Radio } from "@/components";

<fieldset>
  <legend>通知方式</legend>
  <Radio name="channel" value="inbox" label="站内信" defaultChecked />
  <Radio name="channel" value="email" label="邮件" />
  <Radio name="channel" value="sms" label="短信" disabled />
</fieldset>`}
      >
        <fieldset>
          <legend className="text-body-sm font-medium text-ink">通知方式</legend>
          <div className="flex flex-wrap gap-x-5">
            <Radio name="channel" value="inbox" label="站内信" defaultChecked />
            <Radio name="channel" value="email" label="邮件" />
            <Radio name="channel" value="sms" label="短信" disabled />
          </div>
        </fieldset>
      </DemoCard>

      <PropsTable
        title="Radio Props"
        rows={[
          { name: "label", type: "string", required: true, description: "选项名称，点击标签即可选中" },
          { name: "name", type: "string", required: true, description: "同一组的各选项使用相同字段名" },
          { name: "value", type: "string", description: "此选项在表单提交时的值" },
          { name: "checked / defaultChecked", type: "boolean", description: "受控选中状态或非受控初始状态" },
          { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "选中时触发" },
          { name: "required / disabled", type: "boolean", defaultValue: "false", description: "必填与禁用状态" },
        ]}
      />
    </div>
  );
}
