import { useState } from "react";
import { Label, Select } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

const STATUS_OPTIONS = [
  { value: "active", label: "进行中" },
  { value: "paused", label: "已暂停" },
  { value: "archived", label: "已归档", disabled: true },
];

const REVIEW_STATUS_OPTIONS = [
  { value: "", label: "请选择项目状态", disabled: true },
  ...STATUS_OPTIONS,
];

const TEAMS = [
  { value: "design", label: "设计团队" },
  { value: "engineering", label: "研发团队" },
  { value: "operations", label: "运营团队" },
  { value: "audit", label: "审计团队", disabled: true },
];

const INITIAL_TEAMS = ["design"];
const LOCKED_TEAMS = ["design", "engineering"];

export default function SelectShowcase() {
  const [teams, setTeams] = useState(INITIAL_TEAMS);
  const [reviewStatus, setReviewStatus] = useState("");
  const teamError = teams.length === 0 ? "请至少选择一个团队" : undefined;

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <DemoCard
          title="Select 单选下拉框"
          code={`import { useState } from "react";
import { Label, Select } from "@jackyaiwu/admin-portal";

const [reviewStatus, setReviewStatus] = useState("");

<Label htmlFor="project-status">项目状态</Label>
<Select
  id="project-status"
  name="status"
  options={[
    { value: "active", label: "进行中" },
    { value: "paused", label: "已暂停" },
    { value: "archived", label: "已归档", disabled: true },
  ]}
  defaultValue="active"
/>

<Label htmlFor="review-status" required>必填校验</Label>
<Select
  id="review-status"
  options={REVIEW_STATUS_OPTIONS}
  value={reviewStatus}
  onChange={(event) => setReviewStatus(event.currentTarget.value)}
  required
  success={Boolean(reviewStatus)}
  error={!reviewStatus}
  hint={reviewStatus ? "校验通过" : "请选择项目状态"}
/>`}
        >
          <div className="grid max-w-3xl gap-5 sm:grid-cols-3">
            <div>
              <Label htmlFor="demo-select-status">常规单选</Label>
              <Select
                id="demo-select-status"
                name="status"
                options={STATUS_OPTIONS}
                defaultValue="active"
              />
            </div>
            <div>
              <Label htmlFor="demo-select-review-status" required>
                必填校验态
              </Label>
              <Select
                id="demo-select-review-status"
                options={REVIEW_STATUS_OPTIONS}
                value={reviewStatus}
                onChange={(event) => setReviewStatus(event.currentTarget.value)}
                required
                success={Boolean(reviewStatus)}
                error={!reviewStatus}
                hint={reviewStatus ? "校验通过" : "请选择项目状态"}
              />
            </div>
            <div>
              <Label htmlFor="demo-select-ownership">禁用态</Label>
              <Select
                id="demo-select-ownership"
                options={[{ value: "internal", label: "内部项目" }]}
                defaultValue="internal"
                disabled
              />
            </div>
          </div>
        </DemoCard>

        <PropsTable
          title="Select（单选模式）Props"
          rows={[
            { name: "type", type: '"single"', defaultValue: '"single"', description: "默认单选下拉模式" },
            { name: "options", type: "readonly SelectOption[]", required: true, description: "选项列表（{ value, label, disabled? }）" },
            { name: "value / defaultValue", type: "string | number", description: "受控单选值或非受控初始值" },
            { name: "onChange", type: "ChangeEventHandler<HTMLSelectElement>", description: "选项变更回调，从 event.currentTarget.value 读取新值" },
            { name: "name", type: "string", description: "表单提交字段名" },
            { name: "required / disabled", type: "boolean", defaultValue: "false", description: "必填与禁用状态" },
            { name: "success / error", type: "boolean", defaultValue: "false", description: "校验成功与错误状态（错误优先）" },
            { name: "hint", type: "string", description: "底部辅助说明或校验提示" },
          ]}
        />
      </div>

      <div className="space-y-2.5">
        <DemoCard
          title="Select 多选下拉框"
          code={`import { useState } from "react";
import { Label, Select } from "@jackyaiwu/admin-portal";

const [teams, setTeams] = useState(["design"]);
const teamError = teams.length === 0 ? "请至少选择一个团队" : undefined;

<Label htmlFor="project-teams" required>项目团队</Label>
<Select
  type="multiple"
  id="project-teams"
  name="teams"
  required
  options={[
    { value: "design", label: "设计团队" },
    { value: "engineering", label: "研发团队" },
    { value: "operations", label: "运营团队" },
    { value: "audit", label: "审计团队", disabled: true },
  ]}
  value={teams}
  onChange={setTeams}
  error={Boolean(teamError)}
  success={!teamError}
  hint={teamError ?? "校验通过"}
/>`}
        >
          <div className="grid max-w-2xl items-start gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="demo-select-teams" required>
                项目团队（可多选）
              </Label>
              <Select
                type="multiple"
                id="demo-select-teams"
                name="teams"
                required
                options={TEAMS}
                value={teams}
                onChange={setTeams}
                error={Boolean(teamError)}
                success={!teamError}
                hint={teamError ?? "校验通过"}
              />
              <p role="status" className="sr-only">
                {teamError}
              </p>
            </div>
            <div>
              <Label htmlFor="demo-select-archived-teams">禁用态</Label>
              <Select
                type="multiple"
                id="demo-select-archived-teams"
                options={TEAMS}
                value={LOCKED_TEAMS}
                onChange={setTeams}
                disabled
              />
            </div>
          </div>
        </DemoCard>

        <PropsTable
          title="Select（多选模式）Props"
          rows={[
            { name: "type", type: '"multiple"', required: true, description: "启用多选浮层面板模式（原生 Popover + Anchor Positioning 自适应定位）" },
            { name: "options", type: "readonly SelectOption[]", required: true, description: "选项列表（{ value, label, disabled? }）" },
            { name: "value", type: "readonly string[]", required: true, description: "当前已勾选的选项值数组" },
            { name: "onChange", type: "(value: string[]) => void", required: true, description: "勾选项变更回调，返回更新后的选项值数组" },
            { name: "placeholder", type: "string", defaultValue: '"请选择"', description: "未选择任何项时的触发器占位文案" },
            { name: "name", type: "string", description: "表单提交字段名（按同名多字段提交所有勾选值）" },
            { name: "required / disabled", type: "boolean", defaultValue: "false", description: "必填（至少选一项）与禁用状态" },
            { name: "success / error", type: "boolean", defaultValue: "false", description: "校验成功与错误状态（错误优先）" },
            { name: "hint", type: "string", description: "底部辅助说明或校验提示" },
          ]}
        />
      </div>
    </div>
  );
}
