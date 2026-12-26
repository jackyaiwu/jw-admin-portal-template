import React, { useMemo, useState } from "react";
import { Sidebar, type SidebarNavItem } from "../../components";
import { DemoCard, PropsTable } from "../../showcase/ShowcaseComponents";

const SUB_ICONS = {
  trend: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M4 17l5-5 3.5 3.5L20 8m0 0h-5m5 0v5"
      />
    </svg>
  ),
  report: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M8 15v-3m4 3V9m4 6v-5" />
    </svg>
  ),
  article: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="5" y="3.5" width="14" height="17" rx="2" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M8.5 8.5h7M8.5 12.5h7M8.5 16.5h4.5" />
    </svg>
  ),
  tag: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M7 7h5.5L19 13.5 13.5 19 7 12.5V7z"
      />
      <circle cx="10" cy="10" r="1" fill="currentColor" />
    </svg>
  ),
  media: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3.5" y="5" width="17" height="14" rx="2" strokeWidth={1.8} />
      <circle cx="9" cy="10" r="1.5" strokeWidth={1.8} />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M5 17l4.5-4 3.5 3 3-2.5 3.5 3.5"
      />
    </svg>
  ),
  users: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="9" cy="8" r="3" strokeWidth={1.8} />
      <path
        strokeLinecap="round"
        strokeWidth={1.8}
        d="M3.5 18.5a5.5 5.5 0 0111 0M16 6.5a2.5 2.5 0 010 5M17.5 18.5a4.5 4.5 0 00-3-4.2"
      />
    </svg>
  ),
  role: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="9" cy="10" r="3.5" strokeWidth={1.8} />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M12.5 10H20m-2 0v3m-3-3v2"
      />
    </svg>
  ),
  audit: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeWidth={1.8}
        d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01"
      />
    </svg>
  ),
  tune: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeWidth={1.8}
        d="M4 7h10M18 7h2M4 17h4M12 17h8M14 5v4M8 15v4"
      />
    </svg>
  ),
  dict: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M5 4.5h11A2.5 2.5 0 0118.5 7v12.5H7.5A2.5 2.5 0 015 17V4.5zm0 12.5A2.5 2.5 0 017.5 14.5h11"
      />
    </svg>
  ),
};

const DEMO_NAV_ITEMS: SidebarNavItem[] = [
  {
    id: "dashboard",
    name: "控制台",
    path: "/",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z"
        />
      </svg>
    ),
  },
  {
    id: "analytics",
    name: "数据中心",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M4 19h16M7 16V10m5 6V6m5 10v-4"
        />
      </svg>
    ),
    subItems: [
      { id: "overview", name: "数据概览", icon: SUB_ICONS.trend, path: "/analytics/overview" },
      { id: "reports", name: "统计报表", icon: SUB_ICONS.report, path: "/analytics/reports" },
    ],
  },
  {
    id: "content",
    name: "内容管理",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M3.75 6.75A2.25 2.25 0 016 4.5h3.879a1.5 1.5 0 011.06.44l1.122 1.12a1.5 1.5 0 001.06.44H18a2.25 2.25 0 012.25 2.25v8.5A2.25 2.25 0 0118 19.5H6a2.25 2.25 0 01-2.25-2.25v-10.5z"
        />
      </svg>
    ),
    subItems: [
      { id: "articles", name: "文章管理", icon: SUB_ICONS.article, path: "/content/articles" },
      { id: "categories", name: "分类标签", icon: SUB_ICONS.tag, path: "/content/categories" },
      { id: "media", name: "素材中心", icon: SUB_ICONS.media, path: "/content/media" },
    ],
  },
  {
    id: "rbac",
    name: "权限管理",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
    subItems: [
      { id: "users", name: "用户管理", icon: SUB_ICONS.users, path: "/rbac/users" },
      { id: "roles", name: "角色管理", icon: SUB_ICONS.role, path: "/rbac/roles" },
      { id: "audit", name: "审计日志", icon: SUB_ICONS.audit, path: "/rbac/audit" },
    ],
  },
  {
    id: "system",
    name: "系统设置",
    icon: (
      <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
    ),
    subItems: [
      { id: "settings", name: "参数配置", icon: SUB_ICONS.tune, path: "/system/settings" },
      { id: "dicts", name: "数据字典", icon: SUB_ICONS.dict, path: "/system/dicts" },
    ],
  },
];

const STANDARD_RULES: { label: string; detail: string }[] = [
  {
    label: "层级与图标",
    detail:
      "最多两级：一级配 18px 线性图标，二级左缩进配 16px 线性图标且不加竖向引导线；业务菜单名统一 2～4 个纯中文词组。",
  },
  {
    label: "单开手风琴",
    detail:
      "同一时刻最多展开 1 个一级分组，展开新组自动收起旧组；点击一级直达项自动收起全部分组。",
  },
  {
    label: "顶栏标题与紧凑边距",
    detail:
      "桌面展开 220px、折叠窄栏 72px；56px 顶栏统一显示当前页面标题，页面内容区流式铺满（px-3.5 sm:px-4 lg:px-5 py-4）不重复放页面标题。",
  },
  {
    label: "唯一焦点态",
    detail:
      "激活项固定柔蓝胶囊（bg-brand-soft + text-brand-ink + 1px brand-border）；窄栏或父组收起时自动上浮高亮父组。",
  },
];

export default function SidebarShowcase(): React.ReactElement {
  const [activePath, setActivePath] = useState<string>("/analytics/overview");
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const activeLabel = useMemo(() => {
    for (const item of DEMO_NAV_ITEMS) {
      if (item.path === activePath) return item.name;
      const matchedSub = item.subItems?.find((sub) => sub.path === activePath);
      if (matchedSub) return matchedSub.name;
    }
    return "控制台";
  }, [activePath]);

  return (
    <div className="space-y-2.5">
      <DemoCard
        title="标准两级手风琴左侧菜单"
        code={`import { Sidebar, type SidebarNavItem } from "@jackyaiwu/admin-portal";

const items: SidebarNavItem[] = [
  { id: "dashboard", name: "控制台", path: "/", icon: <DashboardIcon /> },
  {
    id: "analytics",
    name: "数据中心",
    icon: <ChartIcon />,
    subItems: [
      { id: "overview", name: "数据概览", icon: <TrendIcon />, path: "/analytics/overview" },
      { id: "reports", name: "统计报表", icon: <ReportIcon />, path: "/analytics/reports" },
    ],
  },
  {
    id: "content",
    name: "内容管理",
    icon: <FolderIcon />,
    subItems: [
      { id: "articles", name: "文章管理", icon: <ArticleIcon />, path: "/content/articles" },
      { id: "categories", name: "分类标签", icon: <TagIcon />, path: "/content/categories" },
      { id: "media", name: "素材中心", icon: <MediaIcon />, path: "/content/media" },
    ],
  },
  {
    id: "rbac",
    name: "权限管理",
    icon: <ShieldIcon />,
    subItems: [
      { id: "users", name: "用户管理", icon: <UsersIcon />, path: "/rbac/users" },
      { id: "roles", name: "角色管理", icon: <RoleIcon />, path: "/rbac/roles" },
      { id: "audit", name: "审计日志", icon: <AuditIcon />, path: "/rbac/audit" },
    ],
  },
];

<Sidebar
  brandName="Admin Portal"
  logoSrc="/logo.svg"
  items={items}
  activePath={pathname}
  isExpanded={isExpanded}
  isHovered={isHovered}
  onHoverChange={setIsHovered}
/>`}
      >
        <div className="flex h-[440px] overflow-hidden rounded-xl border border-line bg-canvas">
          <Sidebar
            embedded
            brandName="Admin Portal"
            logoSrc="/logo.svg"
            items={DEMO_NAV_ITEMS}
            activePath={activePath}
            isExpanded={isExpanded}
            isHovered={isHovered}
            onHoverChange={setIsHovered}
            onNavigate={setActivePath}
          />

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex h-14 shrink-0 items-center justify-between border-b border-line bg-surface px-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsExpanded((prev) => !prev);
                    setIsHovered(false);
                  }}
                  aria-label={isExpanded ? "折叠菜单窄栏" : "展开完整菜单"}
                  title={isExpanded ? "折叠为 72px 窄栏" : "固定展开 220px"}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 16 12"
                  >
                    <path
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M0.583 1A0.75 0.75 0 0 1 1.333 0.25H14.667A0.75 0.75 0 0 1 15.417 1A0.75 0.75 0 0 1 14.667 1.75H1.333A0.75 0.75 0 0 1 0.583 1ZM0.583 11A0.75 0.75 0 0 1 1.333 10.25H14.667A0.75 0.75 0 0 1 15.417 11A0.75 0.75 0 0 1 14.667 11.75H1.333A0.75 0.75 0 0 1 0.583 11ZM1.333 5.25A0.75 0.75 0 0 0 0.583 6A0.75 0.75 0 0 0 1.333 6.75H8A0.75 0.75 0 0 0 8.75 6A0.75 0.75 0 0 0 8 5.25H1.333Z"
                    />
                  </svg>
                </button>
                <span className="truncate text-title-card font-semibold text-ink">
                  {activeLabel}
                </span>
              </div>
            </header>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="rounded-xl border border-line bg-surface p-4">
                <ul className="space-y-2.5">
                  {STANDARD_RULES.map((rule) => (
                    <li
                      key={rule.label}
                      className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2.5 text-body-sm"
                    >
                      <span className="shrink-0 font-semibold text-ink">
                        {rule.label}
                      </span>
                      <span className="text-ink-secondary">{rule.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </DemoCard>

      <PropsTable
        title="Sidebar Props"
        rows={[
          {
            name: "brandName",
            type: "string",
            required: true,
            description: "左上角品牌区标题",
          },
          {
            name: "logoSrc",
            type: "string",
            required: true,
            description: "左上角 32×32 品牌图标路径",
          },
          {
            name: "items",
            type: "SidebarNavItem[]",
            required: true,
            description: "一级直达菜单或两级折叠菜单配置列表",
          },
          {
            name: "activePath",
            type: "string",
            required: true,
            description: "当前路由 pathname，自动匹配激活项与展开组",
          },
          {
            name: "isExpanded",
            type: "boolean",
            defaultValue: "true",
            description: "桌面端是否固定展开为 220px（false 时折叠为 72px 窄栏）",
          },
          {
            name: "isHovered",
            type: "boolean",
            defaultValue: "false",
            description: "桌面端折叠窄栏时鼠标悬停是否临时展开",
          },
          {
            name: "isMobile",
            type: "boolean",
            defaultValue: "false",
            description: "是否为窄屏模态抽屉模式（< 1024px）",
          },
          {
            name: "isMobileOpen",
            type: "boolean",
            defaultValue: "false",
            description: "窄屏抽屉是否处于打开状态",
          },
          {
            name: "onHoverChange",
            type: "(hovered: boolean) => void",
            description: "鼠标移入/移出侧栏回调",
          },
          {
            name: "onCloseMobile",
            type: "(restoreFocus?: boolean) => void",
            description: "关闭窄屏抽屉回调",
          },
          {
            name: "onNavigate",
            type: "(path: string) => void",
            description: "可选导航点击拦截（未传时默认渲染 react-router Link）",
          },
          {
            name: "embedded",
            type: "boolean",
            defaultValue: "false",
            description: "局部容器内嵌模式（默认 false 为全屏 fixed 侧边栏）",
          },
        ]}
      />

      <PropsTable
        title="SidebarNavItem / SidebarSubItem 数据结构"
        rows={[
          {
            name: "id",
            type: "string",
            required: true,
            description: "菜单项唯一标识",
          },
          {
            name: "name",
            type: "string",
            required: true,
            description: "菜单名称（业务产品统一 2～4 个纯中文字符）",
          },
          {
            name: "icon",
            type: "ReactNode",
            required: true,
            description: "一级菜单 18×18 线性图标 / 二级子菜单 16×16 线性图标",
          },
          {
            name: "path",
            type: "string",
            description: "一级直达路由（与 subItems 二选一）",
          },
          {
            name: "subItems",
            type: "SidebarSubItem[] ({ id, name, icon, path }[])",
            description: "二级带左侧图标的子菜单列表（无竖线，手风琴单开折叠）",
          },
        ]}
      />
    </div>
  );
}
