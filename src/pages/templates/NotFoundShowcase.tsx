import { useNavigate } from "react-router";
import { Button, NotFound } from "../../components";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

export default function NotFoundShowcase() {
  const navigate = useNavigate();

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="内嵌预览与全屏跳转"
        code={`import { NotFound } from "@jackyaiwu/admin-portal";

{/* 1. 局部容器内嵌缺省态 */}
<div className="rounded-xl border border-line overflow-hidden h-[340px]">
  <NotFound />
</div>

{/* 2. 路由表末尾全屏 404 兜底 */}
<Route
  path="*"
  element={
    <div className="h-svh">
      <NotFound />
    </div>
  }
/>`}
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() => navigate("/this-route-does-not-exist")}
            >
              跳转真实 404 全屏路由
            </Button>
          </div>

          <div className="rounded-xl border border-line overflow-hidden h-[340px]">
            <NotFound />
          </div>
        </div>
      </DemoCard>

      <PropsTable
        title="NotFound Props"
        rows={[
          { name: "title", type: "string", defaultValue: '"404"', description: "大号状态码或主标题" },
          { name: "description", type: "string", defaultValue: '"抱歉，您访问的页面不存在"', description: "提示描述文案" },
          { name: "backText", type: "string", defaultValue: '"返回首页"', description: "返回按钮文案" },
          { name: "backTo", type: "string", defaultValue: '"/"', description: "返回目标路由路径" },
        ]}
      />
    </div>
  );
}
