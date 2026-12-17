import { useState } from "react";
import { Button, DateRange } from "../../components";
import { useToast } from "../../context/ToastContext";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

const REPORTING_PERIOD = { start: "2026-01-01", end: "2026-01-31" };
const ARCHIVED_PERIOD = { start: "2025-12-01", end: "2025-12-31" };

export default function DateRangeShowcase() {
  const [range, setRange] = useState(REPORTING_PERIOD);
  const { showToast } = useToast();

  return (
    <div className="space-y-5">
      <DemoCard
        title="起止日期"
        code={`import { useState } from "react";
import { DateRange } from "@/components";

function ReportingPeriod() {
  const [range, setRange] = useState({ start: "", end: "" });

  return (
    <DateRange
      label="统计周期"
      name="period"
      value={range}
      onChange={setRange}
      required
    />
  );
}`}
      >
        <div className="max-w-xl space-y-5">
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              showToast({
                variant: "success",
                title: "已应用统计周期",
                message: `${range.start} 至 ${range.end}`,
              });
            }}
          >
            <DateRange label="统计周期" name="period" value={range} onChange={setRange} required />
            <Button type="submit">应用</Button>
          </form>
          <DateRange label="已归档周期" value={ARCHIVED_PERIOD} onChange={setRange} disabled />
        </div>
      </DemoCard>

      <PropsTable
        title="DateRange Props"
        rows={[
          { name: "label", type: "string", required: true, description: "日期范围的分组名称" },
          { name: "name", type: "string", description: "表单字段名前缀，后接 .start 和 .end" },
          { name: "value", type: "DateRangeValue", required: true, description: "start 和 end 分别为 YYYY-MM-DD 或空字符串" },
          { name: "onChange", type: "(value: DateRangeValue) => void", required: true, description: "任一日期改变时返回两项日期值" },
          { name: "required / disabled", type: "boolean", defaultValue: "false", description: "两项日期同时必填或禁用" },
        ]}
      />
    </div>
  );
}
