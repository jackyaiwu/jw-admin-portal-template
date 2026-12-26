import { Button } from "../../components";
import { useToast } from "../../context/ToastContext";
import {
  DemoCard,
  PropsTable,
} from "../../showcase/ShowcaseComponents";

export default function ToastShowcase() {
  const { showToast, confirmToast } = useToast();

  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <DemoCard
          title="轻提示通知 (showToast)"
          code={`import { Button, useToast } from "@jackyaiwu/admin-portal";

const { showToast } = useToast();

<Button variant="primary" onClick={() => showToast({ variant: "info", title: "系统通知", message: "配置已同步至最新版本。" })}>
  信息提示
</Button>
<Button variant="outline" onClick={() => showToast({ variant: "success", title: "操作成功", message: "数据已保存。" })}>
  成功提示
</Button>
<Button variant="outline" onClick={() => showToast({ variant: "warning", title: "需要注意", message: "该配置项即将到期，请及时检查。" })}>
  警告提示
</Button>
<Button variant="danger" onClick={() => showToast({ variant: "error", title: "提交失败", message: "请检查表单字段后重试。" })}>
  错误提示
</Button>`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              onClick={() =>
                showToast({
                  variant: "info",
                  title: "系统通知",
                  message: "配置已同步至最新版本。",
                })
              }
            >
              信息提示
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                showToast({
                  variant: "success",
                  title: "操作成功",
                  message: "数据已保存。",
                })
              }
            >
              成功提示
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                showToast({
                  variant: "warning",
                  title: "需要注意",
                  message: "该配置项即将到期，请及时检查。",
                })
              }
            >
              警告提示
            </Button>
            <Button
              variant="danger"
              onClick={() =>
                showToast({
                  variant: "error",
                  title: "提交失败",
                  message: "请检查表单字段后重试。",
                })
              }
            >
              错误提示
            </Button>
          </div>
        </DemoCard>

        <PropsTable
          title="ToastInput 参数说明 (showToast)"
          rows={[
            { name: "variant", type: '"info" | "success" | "warning" | "error"', required: true, description: "提示语义类型（展示期间自动阻断背景点击）" },
            { name: "title", type: "string", required: true, description: "提示标题" },
            { name: "message", type: "string", description: "补充详情文案" },
            { name: "durationMs", type: "number", defaultValue: "2200 / 3500 / 4000", description: "自动消失毫秒数" },
          ]}
        />
      </div>

      <div className="space-y-2.5">
        <DemoCard
          title="操作确认与倒计时锁定确认 (confirmToast)"
          code={`import { Button, useToast } from "@jackyaiwu/admin-portal";

const { confirmToast, showToast } = useToast();

{/* 1. 主色常规确认 */}
<Button
  variant="primary"
  onClick={() =>
    confirmToast({
      variant: "primary",
      title: "确认发布当前版本？",
      message: "发布后线上服务将立即应用最新配置。",
      confirmText: "立即发布",
      onConfirm: () => showToast({ variant: "success", title: "版本发布成功" }),
    })
  }
>
  主色发布确认
</Button>

{/* 2. 危险即时确认 */}
<Button
  variant="outline"
  onClick={() =>
    confirmToast({
      variant: "danger",
      title: "确认移除该成员权限？",
      message: "移除后该成员将无法继续访问当前项目。",
      confirmText: "确认移除",
      onConfirm: () => showToast({ variant: "success", title: "已移除成员权限" }),
    })
  }
>
  危险删除确认
</Button>

{/* 3. 高危倒计时确认（倒计时归零前确认按钮不可点击） */}
<Button
  variant="danger"
  onClick={() =>
    confirmToast({
      variant: "danger",
      title: "确认彻底销毁该核心实例？",
      message: "此操作不可恢复，关联存储快照将一并清除。",
      confirmText: "确认销毁",
      countdownSeconds: 5,
      onConfirm: () => showToast({ variant: "warning", title: "实例已销毁" }),
    })
  }
>
  5 秒倒计时确认
</Button>`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="primary"
              onClick={() =>
                confirmToast({
                  variant: "primary",
                  title: "确认发布当前版本？",
                  message: "发布后线上服务将立即应用最新配置。",
                  confirmText: "立即发布",
                  onConfirm: () => {
                    showToast({ variant: "success", title: "版本发布成功" });
                  },
                })
              }
            >
              主色发布确认
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                confirmToast({
                  variant: "danger",
                  title: "确认移除该成员权限？",
                  message: "移除后该成员将无法继续访问当前项目。",
                  confirmText: "确认移除",
                  onConfirm: () => {
                    showToast({ variant: "success", title: "已移除成员权限" });
                  },
                })
              }
            >
              危险删除确认
            </Button>

            <Button
              variant="danger"
              onClick={() =>
                confirmToast({
                  variant: "danger",
                  title: "确认彻底销毁该核心实例？",
                  message: "此操作不可恢复，关联存储快照将一并清除。",
                  confirmText: "确认销毁",
                  countdownSeconds: 5,
                  onConfirm: () => {
                    showToast({ variant: "warning", title: "实例已销毁" });
                  },
                })
              }
            >
              5 秒倒计时确认
            </Button>
          </div>
        </DemoCard>

        <PropsTable
          title="ConfirmToastInput 参数说明 (confirmToast)"
          rows={[
            { name: "title", type: "string", required: true, description: "确认标题" },
            { name: "onConfirm", type: "() => void | Promise<void>", required: true, description: "点击确认回调（支持异步 Promise 防连点）" },
            { name: "variant", type: '"danger" | "primary"', defaultValue: '"danger"', description: "确认按钮语义（危险红或主色蓝）" },
            { name: "message", type: "string", description: "补充风险或操作说明" },
            { name: "countdownSeconds", type: "number", defaultValue: "0", description: "强制冷静倒计时秒数（归零前确认按钮处于禁用不可点击状态）" },
            { name: "confirmText / cancelText", type: "string", defaultValue: '"确认" / "取消"', description: "确认与取消按钮文字" },
          ]}
        />
      </div>
    </div>
  );
}
