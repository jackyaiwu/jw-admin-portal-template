import { useState } from "react";
import { DateRange, Label, type DateRangeValue } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

const REPORTING_PERIOD = { start: "2026-01-01", end: "2026-01-31" };
const ARCHIVED_PERIOD = { start: "2025-12-01", end: "2025-12-31" };

function getRangeError({ start, end }: DateRangeValue) {
  if (!start) return "请选择开始日期";
  if (!end) return "请选择结束日期";
  if (Number(start.replace(/-/g, "")) > Number(end.replace(/-/g, ""))) {
    return "结束日期不能早于开始日期";
  }
  return undefined;
}

export default function DateRangeShowcase() {
  const [range, setRange] = useState(REPORTING_PERIOD);
  const [reviewRange, setReviewRange] = useState({ start: REPORTING_PERIOD.start, end: "" });
  const rangeError = getRangeError(range);
  const reviewError = getRangeError(reviewRange);

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="起止日期"
        code={`import { useState } from "react";
import { DateRange, Label } from "@jackyaiwu/admin-portal";

const initialRange = { start: "2026-01-01", end: "2026-01-31" };

function ReportingPeriod() {
  const [range, setRange] = useState(initialRange);
  const rangeError = !range.start
    ? "请选择开始日期"
    : !range.end
      ? "请选择结束日期"
      : Number(range.start.replace(/-/g, "")) > Number(range.end.replace(/-/g, ""))
        ? "结束日期不能早于开始日期"
        : undefined;

  return (
    <div>
      <Label htmlFor="reporting-period" required>
        统计周期<span className="sr-only">开始日期</span>
      </Label>
      <label htmlFor="reporting-period-end" className="sr-only">统计周期结束日期</label>
      <DateRange
        id="reporting-period"
        name="period"
        value={range}
        onChange={setRange}
        error={Boolean(rangeError)}
        success={!rangeError}
        hint={rangeError ?? "校验通过"}
        required
      />
    </div>
  );
}`}
      >
        <div className="max-w-xl space-y-5">
          <div>
            <Label htmlFor="reporting-period" required>
              统计周期<span className="sr-only">开始日期</span>
            </Label>
            <label htmlFor="reporting-period-end" className="sr-only">统计周期结束日期</label>
            <DateRange
              id="reporting-period"
              name="period"
              value={range}
              onChange={setRange}
              error={Boolean(rangeError)}
              success={!rangeError}
              hint={rangeError ?? "校验通过"}
              required
            />
          </div>
          <div className="border-t border-line-subtle pt-5">
            <Label htmlFor="review-period" required>
              错误态<span className="sr-only">开始日期</span>
            </Label>
            <label htmlFor="review-period-end" className="sr-only">待校验范围结束日期</label>
            <DateRange
              id="review-period"
              value={reviewRange}
              onChange={setReviewRange}
              required
              success={!reviewError}
              error={Boolean(reviewError)}
              hint={reviewError ?? "校验通过"}
            />
          </div>
          <div>
            <Label htmlFor="archived-period">
              已归档周期<span className="sr-only">开始日期</span>
            </Label>
            <label htmlFor="archived-period-end" className="sr-only">已归档周期结束日期</label>
            <DateRange id="archived-period" value={ARCHIVED_PERIOD} onChange={setRange} disabled />
          </div>
        </div>
      </DemoCard>

      <PropsTable
        title="DateRange Props"
        rows={[
          { name: "name", type: "string", description: "表单字段名前缀，后接 .start 和 .end" },
          { name: "value", type: "DateRangeValue", required: true, description: "start 和 end 分别为 YYYY-MM-DD 或空字符串" },
          { name: "onChange", type: "(value: DateRangeValue) => void", required: true, description: "任一日期改变时返回两项日期值" },
          { name: "required / disabled", type: "boolean", defaultValue: "false", description: "两项日期同时必填或禁用" },
          { name: "success / error", type: "boolean", defaultValue: "false", description: "校验成功与错误状态，错误优先" },
          { name: "hint", type: "string", description: "日期范围的辅助说明或校验提示" },
        ]}
      />
    </div>
  );
}
