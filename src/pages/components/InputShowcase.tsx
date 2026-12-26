import { useRef, useState } from "react";
import { Button, Input, Label } from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

export default function InputShowcase() {
  const { showToast } = useToast();
  const [username, setUsername] = useState("jacky.wu");
  const [keyword, setKeyword] = useState("");
  const [searched, setSearched] = useState(false);
  const [email, setEmail] = useState("invalid-email");
  const [password, setPassword] = useState("secret123");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const isEmailInvalid = email.length > 0 && !email.includes("@");
  const keywordError = searched && !keyword.trim() ? "请输入查询关键字" : undefined;

  function handleSearch() {
    setSearched(true);
    if (!keyword.trim()) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
      return;
    }
    showToast({ variant: "info", title: `查询：${keyword}` });
  }

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="标准单行输入框"
        code={`import { Button, Input, Label } from "@jackyaiwu/admin-portal";

{/* 基础文本与内置显隐的密码框 */}
<Label htmlFor="demo-user">用户名</Label>
<Input id="demo-user" placeholder="请输入用户名" value={username} onChange={(e) => setUsername(e.target.value)} />

<Label htmlFor="demo-pwd">密码</Label>
<Input id="demo-pwd" type="password" placeholder="请输入密码" value={password} onChange={(e) => setPassword(e.target.value)} />

<Label htmlFor="demo-date">预约日期</Label>
<Input
  id="demo-date"
  type="date"
  min="2026-12-01"
  max="2026-12-31"
  defaultValue="2026-12-22"
  hint="可选 2026-12-01 至 2026-12-31"
/>

{/* 输入框与标准按钮并排等高组合 */}
<div className="flex items-start gap-2">
  <div className="flex-1">
    <Input
      placeholder="输入项目名称或成员邮箱..."
      value={keyword}
      onChange={(event) => setKeyword(event.currentTarget.value)}
      error={Boolean(keywordError)}
      hint={keywordError}
    />
  </div>
  <Button variant="primary" onClick={handleSearch}>查询</Button>
  <Button variant="outline" onClick={() => { setKeyword(""); setSearched(false); }}>重置</Button>
</div>

{/* 成功 / 错误 / 禁用状态 */}
<Input value="valid@uiux.local" onChange={() => {}} success hint="格式校验通过" />
<Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={isEmailInvalid} hint="请输入包含 @ 的有效邮箱" />
<Input value="系统内置标识不可修改" disabled hint="只读锁定" />`}
      >
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <Label htmlFor="demo-user">用户名</Label>
              <Input
                id="demo-user"
                placeholder="请输入用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="demo-pwd">密码</Label>
              <Input
                id="demo-pwd"
                type="password"
                placeholder="请输入密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="demo-date">预约日期</Label>
              <Input
                id="demo-date"
                type="date"
                min="2026-12-01"
                max="2026-12-31"
                defaultValue="2026-12-22"
                hint="可选 2026-12-01 至 2026-12-31"
              />
            </div>
            <div className="md:col-span-3">
              <Label htmlFor="demo-search">输入框与按钮并排组合</Label>
              <div className="flex items-start gap-2">
                <div className="flex-1">
                  <Input
                    id="demo-search"
                    ref={searchInputRef}
                    placeholder="输入项目名称或成员邮箱..."
                    value={keyword}
                    onChange={(event) => setKeyword(event.currentTarget.value)}
                    error={Boolean(keywordError)}
                    hint={keywordError}
                  />
                </div>
                <Button variant="primary" onClick={handleSearch}>
                  查询
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setKeyword("");
                    setSearched(false);
                  }}
                >
                  重置
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-5 border-t border-line-subtle">
            <div>
              <Label htmlFor="demo-success">成功态</Label>
              <Input
                id="demo-success"
                value="valid@uiux.local"
                onChange={() => {}}
                success
                hint="格式校验通过"
              />
            </div>
            <div>
              <Label htmlFor="demo-error">错误态（补上 @ 通过校验）</Label>
              <Input
                id="demo-error"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={isEmailInvalid}
                success={!isEmailInvalid && email.length > 0}
                hint={
                  isEmailInvalid ? "请输入包含 @ 的有效邮箱" : "邮箱格式正确"
                }
              />
            </div>
            <div>
              <Label htmlFor="demo-disabled">禁用态</Label>
              <Input
                id="demo-disabled"
                value="系统内置标识不可修改"
                disabled
                hint="只读锁定"
              />
            </div>
          </div>
        </div>
      </DemoCard>

      <PropsTable
        title="Input Props"
        rows={[
          { name: "type", type: '"text" | "number" | "email" | "password" | "date" | string', defaultValue: '"text"', description: "输入框原生类型" },
          { name: "value", type: "string | number", description: "受控输入值" },
          { name: "min / max", type: "string | number", description: "允许的最小值和最大值，包含边界。日期使用 YYYY-MM-DD，可只设置一侧" },
          { name: "onChange", type: "(e: ChangeEvent<HTMLInputElement>) => void", description: "值变更回调" },
          { name: "placeholder", type: "string", description: "占位提示文本" },
          { name: "success / error / disabled", type: "boolean", defaultValue: "false", description: "校验与禁用状态" },
          { name: "hint", type: "string", description: "底部辅助说明或校验反馈文案" },
        ]}
      />
    </div>
  );
}
