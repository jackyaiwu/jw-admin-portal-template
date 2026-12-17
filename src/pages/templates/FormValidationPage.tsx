import { useState } from "react";
import {
  Button,
  ChoiceInput,
  DateRange,
  Input,
  Label,
  Select,
  TextArea,
  type DateRangeValue,
} from "../../components";
import { useToast } from "../../context/ToastContext";

interface FormValues {
  project: string;
  description: string;
  status: string;
  teams: string[];
  period: DateRangeValue;
  channel: string;
  confirmed: boolean;
  reminders: boolean;
}

const INITIAL_VALUES: FormValues = {
  project: "",
  description: "",
  status: "",
  teams: [],
  period: { start: "", end: "" },
  channel: "",
  confirmed: false,
  reminders: false,
};

const STATUS_OPTIONS = [
  { value: "", label: "请选择项目状态", disabled: true },
  { value: "pending", label: "待处理" },
  { value: "active", label: "进行中" },
];

const TEAM_OPTIONS = [
  { value: "design", label: "设计团队" },
  { value: "engineering", label: "研发团队" },
];

const CHANNEL_EMAIL_ID = "validation-channel-email";

export default function FormValidationPage() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  function updateField<Field extends keyof FormValues>(field: Field, value: FormValues[Field]) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function fieldFeedback(invalid: boolean, message: string) {
    const error = submitted && invalid;
    return { error, hint: error ? message : undefined };
  }

  const { start, end } = values.period;
  const missingDates = !start || !end;
  const datesOutOfOrder = !missingDates && Number(start.replace(/-/g, "")) > Number(end.replace(/-/g, ""));
  const feedback = {
    project: fieldFeedback(!values.project, "请输入项目名称"),
    description: fieldFeedback(!values.description, "请输入项目说明"),
    status: fieldFeedback(!values.status, "请选择项目状态"),
    teams: fieldFeedback(values.teams.length === 0, "请选择至少一个团队"),
    period: fieldFeedback(
      missingDates || datesOutOfOrder,
      missingDates ? "请选择开始日期和结束日期" : "结束日期不能早于开始日期",
    ),
    channel: fieldFeedback(!values.channel, "请选择通知方式"),
    confirmed: fieldFeedback(!values.confirmed, "请确认项目资料"),
    reminders: fieldFeedback(!values.reminders, "请开启提醒"),
  };
  const errorCount = Object.values(feedback).filter(({ error }) => error).length;

  return (
    <form
      method="post"
      noValidate
      className="rounded-2xl border border-line bg-surface p-4 shadow-theme-xs sm:p-5"
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        setSubmitted(true);
        if (!form.checkValidity()) {
          requestAnimationFrame(() => {
            form.querySelector<HTMLElement>(
              ':is(input, textarea, select):invalid:not([aria-hidden="true"]), button[aria-invalid="true"]:enabled',
            )?.focus();
          });
          return;
        }
        showToast({ variant: "success", title: "表单校验通过" });
      }}
      onReset={() => {
        setValues(INITIAL_VALUES);
        setSubmitted(false);
      }}
    >
      <p className="mb-4 text-body-sm text-ink-muted">所有字段均为必填。</p>
      <p role="status" className="sr-only">
        {errorCount > 0 ? `请检查 ${errorCount} 项表单内容` : ""}
      </p>

      <div className="grid items-start gap-4 md:grid-cols-2">
        <div className="min-w-0">
          <Label htmlFor="validation-project" required>项目名称</Label>
          <Input
            id="validation-project"
            name="project"
            value={values.project}
            onChange={(event) => updateField("project", event.currentTarget.value)}
            required
            {...feedback.project}
          />
        </div>
        <div className="min-w-0">
          <Label htmlFor="validation-status" required>项目状态</Label>
          <Select
            id="validation-status"
            name="status"
            options={STATUS_OPTIONS}
            value={values.status}
            onChange={(event) => updateField("status", event.currentTarget.value)}
            required
            {...feedback.status}
          />
        </div>
        <div className="min-w-0">
          <Label htmlFor="validation-teams" required>项目团队</Label>
          <Select
            id="validation-teams"
            name="teams"
            type="multiple"
            options={TEAM_OPTIONS}
            value={values.teams}
            onChange={(teams) => updateField("teams", teams)}
            required
            {...feedback.teams}
          />
        </div>
        <div className="min-w-0">
          <Label htmlFor="validation-period" required>
            项目周期<span className="sr-only">开始日期</span>
          </Label>
          <label htmlFor="validation-period-end" className="sr-only">项目周期结束日期</label>
          <DateRange
            id="validation-period"
            name="period"
            value={values.period}
            onChange={(period) => updateField("period", period)}
            required
            {...feedback.period}
          />
        </div>
        <div className="min-w-0 md:col-span-2">
          <Label htmlFor="validation-description" required>项目说明</Label>
          <TextArea
            id="validation-description"
            name="description"
            value={values.description}
            onChange={(description) => updateField("description", description)}
            required
            {...feedback.description}
          />
        </div>
        <fieldset className="min-w-0">
          <legend className="text-body-sm font-medium text-ink">通知方式</legend>
          <div className="flex flex-wrap items-start gap-x-4">
            <ChoiceInput
              id={CHANNEL_EMAIL_ID}
              type="radio"
              name="channel"
              value="email"
              label="邮件"
              checked={values.channel === "email"}
              onChange={(event) => updateField("channel", event.currentTarget.value)}
              required
              {...feedback.channel}
            />
            <ChoiceInput
              type="radio"
              name="channel"
              value="inbox"
              label="站内信"
              checked={values.channel === "inbox"}
              onChange={(event) => updateField("channel", event.currentTarget.value)}
              required
              error={feedback.channel.error}
              aria-describedby={feedback.channel.hint ? `${CHANNEL_EMAIL_ID}-hint` : undefined}
            />
          </div>
        </fieldset>
        <div className="flex flex-wrap items-start gap-x-5">
          <ChoiceInput
            type="checkbox"
            name="confirmed"
            label="确认项目资料"
            checked={values.confirmed}
            onChange={(event) => updateField("confirmed", event.currentTarget.checked)}
            required
            {...feedback.confirmed}
          />
          <ChoiceInput
            type="switch"
            name="reminders"
            label="开启提醒"
            checked={values.reminders}
            onChange={(event) => updateField("reminders", event.currentTarget.checked)}
            required
            {...feedback.reminders}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
        <Button type="submit">提交</Button>
        <Button type="reset" variant="outline">重置</Button>
      </div>
    </form>
  );
}
