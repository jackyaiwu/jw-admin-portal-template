import { useState } from "react";
import { Label, MultiSelect, Select } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

const TEAMS = [
  { value: "design", label: "设计团队" },
  { value: "engineering", label: "研发团队" },
  { value: "operations", label: "运营团队" },
  { value: "audit", label: "审计团队", disabled: true },
];

const LOCKED_TEAMS = ["design", "engineering"];

export default function SelectShowcase() {
  const [teams, setTeams] = useState<string[]>(["design"]);

  return (
    <div className="space-y-5">
      <DemoCard
        title="单选下拉框"
        code={`import { Label, Select } from "@/components";

<Label htmlFor="demo-select-status">项目状态</Label>
<Select id="demo-select-status" name="status" defaultValue="active">
  <option value="active">进行中</option>
  <option value="paused">已暂停</option>
  <option value="archived" disabled>已归档</option>
</Select>`}
      >
        <div className="grid max-w-xl gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="demo-select-status">项目状态</Label>
            <Select id="demo-select-status" name="status" defaultValue="active">
              <option value="active">进行中</option>
              <option value="paused">已暂停</option>
              <option value="archived" disabled>已归档</option>
            </Select>
          </div>
          <div>
            <Label htmlFor="demo-select-ownership">项目归属</Label>
            <Select id="demo-select-ownership" defaultValue="internal" disabled>
              <option value="internal">内部项目</option>
            </Select>
          </div>
        </div>
      </DemoCard>

      <DemoCard
        title="多选下拉框"
        code={`import { useState } from "react";
import { MultiSelect } from "@/components";

function TeamPicker() {
  const [teams, setTeams] = useState<string[]>(["design"]);

  return (
    <MultiSelect
      label="项目团队"
      name="teams"
      options={[
        { value: "design", label: "设计团队" },
        { value: "engineering", label: "研发团队" },
        { value: "operations", label: "运营团队" },
        { value: "audit", label: "审计团队", disabled: true },
      ]}
      value={teams}
      onChange={setTeams}
    />
  );
}`}
      >
        <div className="grid max-w-xl items-start gap-5 sm:grid-cols-2">
          <MultiSelect label="项目团队" name="teams" options={TEAMS} value={teams} onChange={setTeams} />
          <MultiSelect label="归档团队" options={TEAMS} value={LOCKED_TEAMS} onChange={setTeams} disabled />
        </div>
      </DemoCard>

      <PropsTable
        title="Select Props"
        rows={[
          { name: "id / name", type: "string", description: "关联标签与设置表单字段名" },
          { name: "children", type: "ReactNode", description: "使用 option 提供选项，使用 optgroup 分组" },
          { name: "value / defaultValue", type: "string", description: "受控值或非受控初始值" },
          { name: "onChange", type: "ChangeEventHandler<HTMLSelectElement>", description: "选择变化时触发" },
          { name: "required / disabled", type: "boolean", defaultValue: "false", description: "必填与禁用状态" },
        ]}
      />

      <PropsTable
        title="MultiSelect Props"
        rows={[
          { name: "label", type: "string", required: true, description: "多选控件的字段标签" },
          { name: "options", type: "readonly MultiSelectOption[]", required: true, description: "选项的唯一 value、名称 label 和可选 disabled" },
          { name: "value", type: "readonly string[]", required: true, description: "已勾选的选项值" },
          { name: "onChange", type: "(value: string[]) => void", required: true, description: "勾选或取消时返回更新后的选项值" },
          { name: "name", type: "string", description: "表单字段名，以同名字段提交各个勾选值" },
          { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用多选控件" },
        ]}
      />
    </div>
  );
}
