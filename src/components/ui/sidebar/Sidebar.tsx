import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router";

export interface SidebarSubItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  path: string;
  /** 可选页面简介（供 AppShell 同步 PageMeta description） */
  description?: string;
}

export interface SidebarNavItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  /** 一级直达路径（无子菜单时使用） */
  path?: string;
  /** 可选页面简介（供 AppShell 同步 PageMeta description） */
  description?: string;
  /** 二级折叠子菜单（手风琴单开模式） */
  subItems?: SidebarSubItem[];
}

export interface SidebarProps {
  brandName: string;
  logoSrc: string;
  items: SidebarNavItem[];
  activePath: string;
  /** 桌面端是否处于常驻展开态 */
  isExpanded?: boolean;
  /** 桌面端折叠时鼠标是否悬停临时展开 */
  isHovered?: boolean;
  /** 当前是否为窄屏抽屉模式 */
  isMobile?: boolean;
  /** 窄屏抽屉是否打开 */
  isMobileOpen?: boolean;
  onHoverChange?: (hovered: boolean) => void;
  onCloseMobile?: (restoreFocus?: boolean) => void;
  /** 自定义点击拦截（例如在展示沙盒内模拟路由切换而不跳出当前页） */
  onNavigate?: (path: string) => void;
  /** 内嵌预览模式（使用流式定位替代 fixed 全屏侧栏） */
  embedded?: boolean;
}

function matchPath(activePath: string, targetPath?: string): boolean {
  if (!targetPath) return false;
  if (targetPath === "/") return activePath === "/";
  return (
    activePath === targetPath || activePath.startsWith(`${targetPath}/`)
  );
}

export const Sidebar: React.FC<SidebarProps> = ({
  brandName,
  logoSrc,
  items,
  activePath,
  isExpanded = true,
  isHovered = false,
  isMobile = false,
  isMobileOpen = false,
  onHoverChange,
  onCloseMobile,
  onNavigate,
  embedded = false,
}) => {
  const baseId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const findActiveGroupId = useCallback(
    (pathname: string): string | null => {
      for (const item of items) {
        if (
          item.subItems?.some((sub) => matchPath(pathname, sub.path))
        ) {
          return item.id;
        }
      }
      return null;
    },
    [items],
  );

  // 手风琴单开模式：同一时刻最多展开 1 个一级折叠菜单组
  const [openGroupId, setOpenGroupId] = useState<string | null>(() =>
    findActiveGroupId(activePath),
  );

  useEffect(() => {
    setOpenGroupId(findActiveGroupId(activePath));
  }, [activePath, findActiveGroupId]);

  const isDrawerModal = !embedded && isMobile && isMobileOpen;
  const expanded = embedded
    ? isExpanded || isHovered
    : isMobileOpen || isExpanded || isHovered;

  useEffect(() => {
    if (isDrawerModal) {
      closeBtnRef.current?.focus({ preventScroll: true });
    }
  }, [isDrawerModal]);

  const handleGroupToggle = (groupId: string) => {
    setOpenGroupId((prev) => (prev === groupId ? null : groupId));
  };

  const handleItemActivate = (path: string, isDirectTopLevel: boolean) => {
    if (isDirectTopLevel) {
      setOpenGroupId(null);
    }
    if (onNavigate) {
      onNavigate(path);
    }
    if (!embedded && isMobileOpen) {
      onCloseMobile?.(false);
    }
  };

  const renderNavLink = (
    key: string,
    path: string,
    className: string,
    active: boolean,
    isDirectTopLevel: boolean,
    labelForCollapsed: string | undefined,
    content: React.ReactNode,
  ) => {
    if (onNavigate) {
      return (
        <button
          key={key}
          type="button"
          onClick={() => handleItemActivate(path, isDirectTopLevel)}
          aria-current={active ? "page" : undefined}
          aria-label={labelForCollapsed}
          title={labelForCollapsed}
          className={`w-full text-left ${className}`}
        >
          {content}
        </button>
      );
    }

    return (
      <Link
        key={key}
        to={path}
        onClick={() => handleItemActivate(path, isDirectTopLevel)}
        aria-current={active ? "page" : undefined}
        aria-label={labelForCollapsed}
        title={labelForCollapsed}
        className={className}
      >
        {content}
      </Link>
    );
  };

  const positionClass = embedded
    ? `relative h-full shrink-0 ${expanded ? "w-[220px]" : "w-[72px]"}`
    : `fixed top-0 left-0 z-50 h-svh ${
        expanded ? "w-[220px]" : "w-[72px]"
      } ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`;

  return (
    <aside
      id={embedded ? undefined : "app-sidebar"}
      role={isDrawerModal ? "dialog" : undefined}
      aria-modal={isDrawerModal ? true : undefined}
      aria-label={isDrawerModal ? "主导航抽屉" : "主导航侧边栏"}
      inert={!embedded && isMobile && !isMobileOpen ? true : undefined}
      onMouseEnter={() => {
        if (!isMobile) onHoverChange?.(true);
      }}
      onMouseLeave={() => {
        if (!isMobile) onHoverChange?.(false);
      }}
      className={`${positionClass} flex flex-col border-r border-line bg-surface transition-[width,translate] duration-250 ease-in-out motion-reduce:transition-none`}
    >
      {/* 顶部品牌栏：固定 h-14 (56px)，与顶栏 AppHeader 1px 分割线严丝合缝对齐 */}
      <div
        className={`flex h-14 shrink-0 items-center border-b border-line ${
          expanded ? "justify-between px-4" : "justify-center px-0"
        }`}
      >
        {onNavigate ? (
          <button
            type="button"
            onClick={() => handleItemActivate("/", true)}
            className={`flex min-w-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 rounded-lg ${
              expanded ? "flex-1" : "justify-center"
            }`}
          >
            <img
              src={logoSrc}
              alt={expanded ? "" : brandName}
              className="h-8 w-8 shrink-0 rounded-lg object-contain"
            />
            {expanded && (
              <span className="truncate text-title-card font-semibold text-ink">
                {brandName}
              </span>
            )}
          </button>
        ) : (
          <Link
            to="/"
            onClick={() => handleItemActivate("/", true)}
            className={`flex min-w-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 rounded-lg ${
              expanded ? "flex-1" : "justify-center"
            }`}
          >
            <img
              src={logoSrc}
              alt={expanded ? "" : brandName}
              className="h-8 w-8 shrink-0 rounded-lg object-contain"
            />
            {expanded && (
              <span className="truncate text-title-card font-semibold text-ink">
                {brandName}
              </span>
            )}
          </Link>
        )}

        {isDrawerModal && (
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => onCloseMobile?.(true)}
            aria-label="关闭导航菜单"
            className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {/* 手风琴两级导航树 */}
      <nav
        aria-label="主导航"
        className="custom-scrollbar flex-1 overflow-y-auto px-3 py-3.5"
      >
        <ul className="space-y-1">
          {items.map((item) => {
            if (item.subItems && item.subItems.length > 0) {
              const hasActiveChild = item.subItems.some((sub) =>
                matchPath(activePath, sub.path),
              );
              const isOpen = openGroupId === item.id;
              const submenuId = `${baseId}-submenu-${item.id}`;

              // 窄栏折叠态或父级手动收起时，用柔蓝胶囊标示当前激活归属组；展开态时保持清爽蓝字，把胶囊焦点留给具体激活子项
              const showPillOnParent = hasActiveChild && (!expanded || !isOpen);

              const parentStateClass = showPillOnParent
                ? "bg-brand-soft text-brand-ink font-semibold ring-1 ring-inset ring-brand-border"
                : hasActiveChild
                  ? "text-brand-ink font-semibold hover:bg-surface-muted"
                  : "text-ink-secondary font-medium hover:bg-surface-muted hover:text-ink";

              const iconStateClass = hasActiveChild
                ? "text-brand-ink"
                : "text-ink-muted group-hover:text-ink-secondary";

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleGroupToggle(item.id)}
                    aria-expanded={expanded ? isOpen : undefined}
                    aria-controls={expanded ? submenuId : undefined}
                    aria-label={!expanded ? item.name : undefined}
                    title={!expanded ? item.name : undefined}
                    className={`group flex min-h-9.5 w-full items-center rounded-lg text-body-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${
                      expanded
                        ? "justify-between px-3 py-2"
                        : "justify-center px-0 py-2"
                    } ${parentStateClass}`}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center [&_svg]:size-[18px] ${iconStateClass}`}
                      >
                        {item.icon}
                      </span>
                      {expanded && (
                        <span className="truncate">{item.name}</span>
                      )}
                    </span>

                    {expanded && (
                      <svg
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 text-ink-placeholder transition-transform duration-200 motion-reduce:transition-none ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    )}
                  </button>

                  {expanded && isOpen && (
                    <ul
                      id={submenuId}
                      className="mt-1 space-y-0.5 pl-4"
                    >
                      {item.subItems.map((sub) => {
                        const active = matchPath(activePath, sub.path);
                        const subClass = `group flex min-h-8.5 items-center gap-2 rounded-lg px-2.5 py-1.5 text-body-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${
                          active
                            ? "bg-brand-soft text-brand-ink font-semibold ring-1 ring-inset ring-brand-border"
                            : "text-ink-muted font-normal hover:bg-surface-muted hover:text-ink"
                        }`;
                        const subIconClass = active
                          ? "text-brand-ink"
                          : "text-ink-muted group-hover:text-ink-secondary";

                        return (
                          <li key={sub.id}>
                            {renderNavLink(
                              sub.id,
                              sub.path,
                              subClass,
                              active,
                              false,
                              undefined,
                              <>
                                <span
                                  aria-hidden="true"
                                  className={`flex h-4 w-4 shrink-0 items-center justify-center [&_svg]:size-4 ${subIconClass}`}
                                >
                                  {sub.icon}
                                </span>
                                <span className="truncate">{sub.name}</span>
                              </>,
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            }

            const targetPath = item.path ?? "/";
            const active = matchPath(activePath, targetPath);
            const directClass = `group flex min-h-9.5 items-center gap-2.5 rounded-lg text-body-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 ${
              expanded ? "px-3 py-2" : "justify-center px-0 py-2"
            } ${
              active
                ? "bg-brand-soft text-brand-ink font-semibold ring-1 ring-inset ring-brand-border"
                : "text-ink-secondary font-medium hover:bg-surface-muted hover:text-ink"
            }`;

            const directIconClass = active
              ? "text-brand-ink"
              : "text-ink-muted group-hover:text-ink-secondary";

            return (
              <li key={item.id}>
                {renderNavLink(
                  item.id,
                  targetPath,
                  directClass,
                  active,
                  true,
                  !expanded ? item.name : undefined,
                  <>
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center [&_svg]:size-[18px] ${directIconClass}`}
                    >
                      {item.icon}
                    </span>
                    {expanded && <span className="truncate">{item.name}</span>}
                  </>,
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
