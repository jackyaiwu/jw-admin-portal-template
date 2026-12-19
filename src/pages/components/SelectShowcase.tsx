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
    <div className="space-y-5">
      <DemoCard
        title="单选与多选"
        code={`import { useState } from "react";
import { Label, Select } from "@jackyaiwu/admin-portal";

const initialTeams = ["design"];

function ProjectFilters() {
  const [teams, setTeams] = useState(initialTeams);
  const teamError = teams.length === 0 ? "请至少选择一个团队" : undefined;

  return (
    <div>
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
      />
      <p role="status" className="sr-only">{teamError}</p>
    </div>
  );
}`}
      >
        <div className="max-w-xl space-y-4">
          <fieldset className="min-w-0">
            <legend className="mb-2 text-body-sm font-medium text-ink">单选</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="demo-select-status">项目状态</Label>
                <Select
                  id="demo-select-status"
                  name="status"
                  options={STATUS_OPTIONS}
                  defaultValue="active"
                />
              </div>
              <div>
                <Label htmlFor="demo-select-ownership">项目归属</Label>
                <Select
                  id="demo-select-ownership"
                  options={[{ value: "internal", label: "内部项目" }]}
                  defaultValue="internal"
                  disabled
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="mb-2 text-body-sm font-medium text-ink">多选</legend>
            <div className="grid items-start gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="demo-select-teams" required>项目团队</Label>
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
                <p role="status" className="sr-only">{teamError}</p>
              </div>
              <div>
                <Label htmlFor="demo-select-archived-teams">归档团队</Label>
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
          </fieldset>
        </div>
        <div className="mt-5 max-w-xl border-t border-line-subtle pt-5">
          <Label htmlFor="demo-select-review-status" required>错误态</Label>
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
      </DemoCard>

      <PropsTable
        title="Select Props"
        rows={[
          { name: "type", type: '"single" | "multiple"', defaultValue: '"single"', description: "选择单选或多选模式" },
          { name: "name", type: "string", description: "表单提交使用的字段名，多选按同名字段提交勾选值" },
          { name: "options", type: "readonly SelectOption[]", required: true, description: "选项列表，每项包含唯一 value、名称 label 和可选 disabled" },
          { name: "value", type: "string | number | readonly string[]", description: "单选可传入受控值。多选必传已勾选的选项值数组" },
          { name: "defaultValue", type: "string | number", description: "单选的非受控初始值" },
          { name: "onChange", type: "ChangeEventHandler<HTMLSelectElement> | ((value: string[]) => void)", description: "单选从 event.currentTarget.value 读取选项值。多选必填，接收更新后的选项值数组" },
          { name: "required / disabled", type: "boolean", defaultValue: "false", description: "必填时至少选择一个可用选项，两种模式均支持禁用" },
          { name: "success / error", type: "boolean", defaultValue: "false", description: "校验成功与错误状态，错误优先" },
          { name: "hint", type: "string", description: "底部辅助说明或校验提示" },
        ]}
      />
    </div>
  );
}
