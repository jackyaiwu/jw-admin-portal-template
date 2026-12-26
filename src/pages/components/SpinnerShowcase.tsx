import { useState } from "react";
import { Button, Spinner } from "../../components";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

export default function SpinnerShowcase() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="标准加载器"
        code={`import { Button, Spinner } from "@jackyaiwu/admin-portal";

<Button variant="outline" onClick={() => setLoading((v) => !v)}>
  {loading ? "模拟加载完成" : "触发加载态"}
</Button>

<div className="rounded-xl border border-line bg-surface p-6 min-h-[140px] flex items-center justify-center">
  {loading ? (
    <div className="flex flex-col items-center gap-3">
      <Spinner />
      <span className="text-caption text-ink-muted">正在加载...</span>
    </div>
  ) : (
    <p className="text-body font-medium text-ink">数据已就绪</p>
  )}
</div>`}
      >
        <div className="space-y-4">
          <Button variant="outline" onClick={() => setLoading((v) => !v)}>
            {loading ? "模拟加载完成" : "触发加载态"}
          </Button>

          <div className="rounded-xl border border-line bg-surface p-6 min-h-[140px] flex items-center justify-center">
            {loading ? (
              <div className="flex flex-col items-center gap-3">
                <Spinner />
                <span className="text-caption text-ink-muted">正在加载...</span>
              </div>
            ) : (
              <p className="text-body font-medium text-ink">数据已就绪</p>
            )}
          </div>
        </div>
      </DemoCard>

      <PropsTable
        title="Spinner Props"
        rows={[
          { name: "label", type: "string", defaultValue: '"加载中"', description: "无障碍 aria-label 读屏文案" },
        ]}
      />
    </div>
  );
}
