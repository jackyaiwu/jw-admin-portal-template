# `@jackyaiwu/admin-portal` · UI/UX 组件库与展示台

本项目集成了**企业级统一 UI/UX 组件库（发布于 npmjs.com）**与**纯前端交互展示 Portal**，基于 React 19 + TypeScript 5.7 + Tailwind CSS v4 + React Router v7，提供开箱即用的标准组件、全局提示（`ToastProvider`）与零组装页面壳层（`AppShell`）。

---

## 一、在业务项目中使用组件库

### 1. 安装

直接通过 npm 安装（无需配置 `.npmrc` 或 Token，国内可直接通过 npmmirror 等镜像安装；宿主项目需已安装 `react >= 19`、`react-dom >= 19`、`react-router >= 7`）：

```bash
npm install @jackyaiwu/admin-portal
```

### 2. 引入企业级统一主题样式

在业务项目的全局 CSS（如 `src/index.css`）顶部直接引入 `@jackyaiwu/admin-portal/theme.css`（已内置 Tailwind CSS v4 引擎、企业级色板/字阶 Token 与组件库扫描路径，业务项目无需额外配置）：

```css
@import "@jackyaiwu/admin-portal/theme.css";
```

### 3. 简单使用示例

业务项目无需自行拼接侧边栏、顶栏、遮罩或 `SidebarContext`，直接使用 `<ToastProvider>` + `<AppShell>` 即可完成整个工作台骨架搭建：

```tsx
import { BrowserRouter, Route, Routes, useNavigate } from "react-router";
import {
  AppShell,
  Button,
  ScrollToTop,
  ToastProvider,
  useToast,
  type SidebarNavItem,
} from "@jackyaiwu/admin-portal";

// 1. 定义两级以内菜单（顶栏唯一 H1 标题与网页标题会自动按路由匹配）
const NAV_ITEMS: SidebarNavItem[] = [
  {
    id: "dashboard",
    name: "控制台",
    path: "/",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect x="3" y="3" width="7" height="7" rx="1.5" strokeWidth={1.8} />
        <rect x="14" y="3" width="7" height="7" rx="1.5" strokeWidth={1.8} />
        <rect x="3" y="14" width="7" height="7" rx="1.5" strokeWidth={1.8} />
        <rect x="14" y="14" width="7" height="7" rx="1.5" strokeWidth={1.8} />
      </svg>
    ),
  },
  {
    id: "system",
    name: "系统管理",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" strokeWidth={1.8} />
        <path strokeWidth={1.8} d="M12 2v3m0 14v3M2 12h3m14 0h3" />
      </svg>
    ),
    subItems: [
      {
        id: "users",
        name: "成员管理",
        path: "/system/users",
        icon: (
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="4" strokeWidth={1.8} />
            <path strokeWidth={1.8} d="M4 20a8 8 0 0116 0" />
          </svg>
        ),
      },
    ],
  },
];

// 2. 业务页面：直接按需引入组件与全局 Toast
function DashboardPage() {
  const { showToast, confirmToast } = useToast();

  return (
    <div className="rounded-xl border border-line bg-surface p-5 space-y-4">
      <p className="text-body text-ink-secondary">
        页面标题由顶栏统一展示，此处直接放核心业务内容。
      </p>
      <div className="flex items-center gap-3">
        <Button
          onClick={() =>
            showToast({ variant: "success", title: "保存成功", message: "配置已实时生效" })
          }
        >
          保存配置
        </Button>
        <Button
          variant="danger"
          onClick={() =>
            confirmToast({
              title: "确认删除记录？",
              message: "删除后不可恢复。",
              countdownSeconds: 3,
              onConfirm: () => {
                showToast({ variant: "success", title: "已删除" });
              },
            })
          }
        >
          危险操作
        </Button>
      </div>
    </div>
  );
}

// 3. 路由壳层组装
function PortalShell() {
  const navigate = useNavigate();

  return (
    <AppShell
      brandName="业务管理台"
      logoSrc="/logo.svg"
      navItems={NAV_ITEMS}
      user={{ name: "张三", email: "zhangsan@company.com" }}
      userMenuItems={[
        {
          id: "profile",
          label: "个人设置",
          onClick: () => navigate("/profile"),
        },
      ]}
      onSignOut={() => navigate("/signin")}
    />
  );
}

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<PortalShell />}>
            <Route index path="/" element={<DashboardPage />} />
            <Route path="/system/users" element={<div>成员列表</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
```

---

## 二、在本项目开发与添加组件指南

### 本地启动与常用命令

```bash
npm install
npm run dev        # 启动本地组件展示台 (http://localhost:5173)
npm run lint       # TypeScript 类型校验 (tsc -b --noEmit)
npm run build      # 构建展示台站点 (输出到 dist/)
npm run build:lib  # 构建可发布的 npm 组件库 (输出到 dist-lib/)
npm pack           # 生成本地 .tgz 包用于跨项目实测
npm version patch  # 递增版本号，push 到 main 后由 GitHub Actions 自动发布到 npmjs.com
```

### 目录分层

```text
src/
├── lib.ts                # npm 组件库总入口（导出 components + ToastProvider/useToast + 样式）
├── index.css             # Tailwind v4 企业级色板、字阶与原生交互规范（同时发布为 theme.css）
├── components/           # 标准通用组件源码（封闭外部 className/style）
│   ├── index.ts          # 组件统一出口 (barrel export)
│   ├── layout/           # AppShell（内置侧栏、56px 顶栏、用户菜单、移动端抽屉与标准边距）
│   ├── ui/               # Badge & DataBadge / Button & DataButton / Modal / Pagination / Sidebar / Spinner / Table / Tabs & TabPanel / Transfer
│   ├── form/             # Label / Input / TextArea / Select / ChoiceInput / DateRange / Slider
│   └── common/           # NotFound / PageMeta / ScrollToTop
├── context/
│   ├── ToastContext.tsx  # 全局通知与倒计时二次确认（随 npm 包导出）
│   ├── SidebarContext.tsx# 侧栏响应式状态（封装在 AppShell 内部使用）
│   └── MockAuthContext.tsx # 仅用于展示台的纯前端模拟登录（不随 npm 包导出）
├── config/
│   └── siteConfig.ts     # 展示台品牌名称、Logo 与菜单配置
├── layout/               # 展示台专用壳层封装（AppLayout 复用 AppShell，AppSidebar 提供展示台菜单）
├── showcase/             # 文档展示基础设施 (DemoCard / PropsTable)
└── pages/
    ├── OverviewPage.tsx  # 组件总览页
    ├── components/       # 各组件独立展示页
    └── templates/        # SignInPage / SignUpPage / FormValidationPage / NotFoundShowcase
```

### 新增与修改组件规范

1. **先查现代 Web 规范**：新增或修改任何 UI 组件与样式前，遵循根目录 [AGENTS.md](AGENTS.md) 要求，先使用 `modern-web-guidance` 检索并阅读对应的现代 Web 平台最佳实践与无障碍/兼容回退方案。
2. **遵循企业级单一设计标准**：严格使用 `src/index.css` 中定义的固定语义色（如 `bg-canvas`、`bg-surface`、`text-ink`、`bg-brand`）与 7 档固定字阶（`text-caption` ～ `text-display`），组件不暴露 `className` / `style` 样式逃生口。
3. **编写组件并导出**：在 `src/components/` 对应分类目录下实现组件，并在 `src/components/index.ts` 导出组件及类型（如需新增全局 Context/Hook，再同步从 `src/lib.ts` 导出）。
4. **同步展示台文档**：在 `src/pages/components/` 新建或更新 `<Name>Showcase.tsx`，使用 `DemoCard` 和 `PropsTable` 编写交互示例与 API 文档（页面标题由顶栏 `AppShell` 统一渲染，页内不重复加标题）。
5. **登记菜单、路由并双构建校验**：在 `src/config/siteConfig.ts`（`NAV_GROUPS`）、`src/layout/AppSidebar.tsx`（子项图标）和 `src/App.tsx` 完成登记，最后执行以下命令确保展示台与 npm 库均零报错通过：
   ```bash
   npm run build && npm run build:lib
   ```

---

## 三、开源仓库、分支策略与协议

- **仓库地址**：
  - GitHub 主仓库：https://github.com/jackyaiwu/jw-admin-portal-template
  - Gitee 国内镜像：https://gitee.com/jackyaiwu/jw-admin-portal-template
- **分支策略**：GitHub 仓库默认分支为 `dev`（日常开发与 PR 合并），发布时由 `dev` 合并至 `main`；合并到 `main` 后将自动触发 GitHub Actions：
  - 若 `package.json` 版本号递增，自动发布至 npmjs.com（`@jackyaiwu/admin-portal`）；
  - 自动将 `main` 分支及版本标签（Tags）单向同步至 Gitee 镜像仓库。
- **开源协议**：本项目基于 [MIT License](LICENSE) 开源。
