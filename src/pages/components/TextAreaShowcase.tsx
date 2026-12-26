import { useState } from "react";
import { Label, TextArea } from "../../components";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

export default function TextAreaShowcase() {
  const [prompt, setPrompt] = useState(
    "默认内置随内容自动增高（最小 3 行，最高 10 行），无需手动配置开关。",
  );
  const [remark, setRemark] = useState("字数不足");

  const trimmedLen = remark.trim().length;
  const isTooShort = trimmedLen > 0 && trimmedLen < 10;
  const isValid = trimmedLen >= 10;

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="标准多行文本域"
        code={`import { Label, TextArea } from "@jackyaiwu/admin-portal";

{/* 基础自适应增高文本域 */}
<Label htmlFor="demo-textarea-basic" required>系统提示词</Label>
<TextArea
  id="demo-textarea-basic"
  value={prompt}
  onChange={setPrompt}
  hint={\`已输入 \${prompt.length} 个字符\`}
/>

{/* 成功 / 错误 / 禁用状态 */}
<Label htmlFor="demo-textarea-success">成功态</Label>
<TextArea
  id="demo-textarea-success"
  value="配置说明格式校验通过。"
  onChange={() => {}}
  success
  hint="格式校验通过"
/>

<Label htmlFor="demo-textarea-err" required>错误态（满 10 字通过校验）</Label>
<TextArea
  id="demo-textarea-err"
  value={remark}
  onChange={setRemark}
  error={isTooShort}
  success={isValid}
  hint={isTooShort ? \`还需至少输入 \${10 - trimmedLen} 个字符\` : "校验通过"}
/>

<Label htmlFor="demo-textarea-disabled">禁用态</Label>
<TextArea
  id="demo-textarea-disabled"
  value="该配置项由系统自动生成，不可编辑。"
  disabled
  hint="只读锁定"
/>`}
      >
        <div className="space-y-5">
          <div>
            <Label htmlFor="demo-textarea-basic" required>
              系统提示词
            </Label>
            <TextArea
              id="demo-textarea-basic"
              value={prompt}
              onChange={setPrompt}
              hint={`已输入 ${prompt.length} 个字符`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-5 border-t border-line-subtle">
            <div>
              <Label htmlFor="demo-textarea-success">成功态</Label>
              <TextArea
                id="demo-textarea-success"
                value="配置说明格式校验通过。"
                onChange={() => {}}
                success
                hint="格式校验通过"
              />
            </div>

            <div>
              <Label htmlFor="demo-textarea-err" required>
                错误态（满 10 字通过校验）
              </Label>
              <TextArea
                id="demo-textarea-err"
                value={remark}
                onChange={setRemark}
                error={isTooShort}
                success={isValid}
                hint={
                  isTooShort
                    ? `还需至少输入 ${10 - trimmedLen} 个字符`
                    : isValid
                      ? "校验通过"
                      : "请输入变更说明"
                }
              />
            </div>

            <div>
              <Label htmlFor="demo-textarea-disabled">禁用态</Label>
              <TextArea
                id="demo-textarea-disabled"
                value="该配置项由系统自动生成，不可编辑。"
                disabled
                hint="只读锁定"
              />
            </div>
          </div>
        </div>
      </DemoCard>

      <PropsTable
        title="TextArea Props"
        rows={[
          { name: "value", type: "string", description: "受控文本值" },
          { name: "onChange", type: "(value: string, event: ChangeEvent) => void", description: "变更回调" },
          { name: "rows / maxRows", type: "number", defaultValue: "3 / 10", description: "最小与最大自动伸缩行数" },
          { name: "placeholder", type: "string", defaultValue: '"请输入内容..."', description: "占位提示" },
          { name: "success / error / disabled", type: "boolean", defaultValue: "false", description: "校验与禁用状态" },
          { name: "hint", type: "string", description: "底部辅助或校验说明" },
        ]}
      />
    </div>
  );
}
