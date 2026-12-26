import { useState } from "react";
import { Label, Slider } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

export default function SliderShowcase() {
  const [volume, setVolume] = useState(50);
  const [threshold, setThreshold] = useState(40);
  const thresholdError = threshold < 60;

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="数值滑块"
        code={`import { useState } from "react";
import { Label, Slider } from "@jackyaiwu/admin-portal";

function SliderExample() {
  const [volume, setVolume] = useState(50);
  const [threshold, setThreshold] = useState(40);
  const thresholdError = threshold < 60;

  return (
    <>
      <Label htmlFor="volume">音量</Label>
      <Slider
        id="volume"
        name="volume"
        min={0}
        max={100}
        step={5}
        value={volume}
        aria-valuetext={volume + "%"}
        onChange={(event) => setVolume(event.currentTarget.valueAsNumber)}
      />
      <output htmlFor="volume" aria-hidden="true">{volume}%</output>

      <Label htmlFor="slider-success">成功态</Label>
      <Slider id="slider-success" min={60} defaultValue={75} success hint="校验通过" />

      <Label htmlFor="slider-error">错误态</Label>
      <Slider
        id="slider-error"
        value={threshold}
        step={5}
        onChange={(event) => setThreshold(event.currentTarget.valueAsNumber)}
        error={thresholdError}
        success={!thresholdError}
        hint={thresholdError ? "请将数值调到 60 或以上" : "校验通过"}
      />

      <Label htmlFor="slider-disabled">禁用态</Label>
      <Slider id="slider-disabled" defaultValue={35} disabled />
    </>
  );
}`}
      >
        <div className="grid max-w-xl items-start gap-5 sm:grid-cols-2">
          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <Label htmlFor="demo-slider-volume">音量</Label>
              <output
                htmlFor="demo-slider-volume"
                aria-hidden="true"
                className="font-mono text-caption text-ink-muted tabular-nums"
              >
                {volume}%
              </output>
            </div>
            <Slider
              id="demo-slider-volume"
              name="volume"
              min={0}
              max={100}
              step={5}
              value={volume}
              aria-valuetext={`${volume}%`}
              onChange={(event) => setVolume(event.currentTarget.valueAsNumber)}
            />
          </div>
          <div className="min-w-0">
            <Label htmlFor="demo-slider-disabled">禁用态</Label>
            <Slider id="demo-slider-disabled" defaultValue={35} disabled />
          </div>
          <div className="min-w-0">
            <Label htmlFor="demo-slider-success">成功态</Label>
            <Slider id="demo-slider-success" min={60} defaultValue={75} success hint="校验通过" />
          </div>
          <div className="min-w-0">
            <Label htmlFor="demo-slider-error">错误态</Label>
            <Slider
              id="demo-slider-error"
              value={threshold}
              step={5}
              onChange={(event) => setThreshold(event.currentTarget.valueAsNumber)}
              error={thresholdError}
              success={!thresholdError}
              hint={thresholdError ? "请将数值调到 60 或以上" : "校验通过"}
            />
          </div>
        </div>
      </DemoCard>

      <PropsTable
        title="Slider Props"
        rows={[
          { name: "min / max", type: "number", defaultValue: "0 / 100", description: "可选数值的上下限" },
          { name: "step", type: 'number | "any"', defaultValue: "1", description: "调整步长，any 表示不限制步长" },
          { name: "value / defaultValue", type: "number", description: "受控值或非受控初始值" },
          { name: "onChange", type: "ChangeEventHandler<HTMLInputElement>", description: "从 event.currentTarget.valueAsNumber 读取数值" },
          { name: "name", type: "string", description: "表单提交使用的字段名" },
          { name: "disabled", type: "boolean", defaultValue: "false", description: "禁用滑块" },
          { name: "success / error", type: "boolean", defaultValue: "false", description: "校验成功与错误状态，错误优先" },
          { name: "hint", type: "string", description: "底部辅助说明或校验提示" },
        ]}
      />
    </div>
  );
}
