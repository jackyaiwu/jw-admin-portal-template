import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { SidebarProvider, useSidebar } from "../../context/SidebarContext";
import PageMeta from "../common/PageMeta";
import Sidebar, { type SidebarNavItem } from "../ui/sidebar/Sidebar";

export interface AppShellUser {
  name: string;
  email?: string;
  /** 可选自定义头像文字（默认取邮箱或姓名首两字符） */
  avatarText?: string;
}

export interface AppShellUserMenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  danger?: boolean;
  onClick: () => void;
}

export interface AppShellProps {
  /** 左上角品牌名称，同时用于浏览器标题后缀 */
  brandName: string;
  /** 左上角品牌 Logo 地址 */
  logoSrc: string;
  /** 品牌简介（用于默认 PageMeta description） */
  subtitle?: string;
  /** 左侧两级导航菜单配置（遵循两级上限标准） */
  navItems: SidebarNavItem[];
  /** 当前登录用户信息（传入时在顶栏右侧展示用户菜单） */
  user?: AppShellUser;
  /** 右上角用户下拉菜单扩展项（展示在“退出登录”上方） */
  userMenuItems?: AppShellUserMenuItem[];
  /** 点击“退出登录”时的回调（传入时展示退出登录按钮） */
  onSignOut?: () => void;
  /** 退出登录按钮文案（默认“退出登录”） */
  signOutLabel?: string;
  /** 顶栏右侧扩展操作区（位于用户菜单左侧） */
  headerActions?: React.ReactNode;
  /** 路由未命中 navItems 时的默认页面标题（默认取 brandName） */
  defaultPageTitle?: string;
  /** 自定义动态路由标题解析器（优先级高于 navItems 自动匹配） */
  resolvePageMeta?: (
    pathname: string,
  ) => { title: string; description?: string } | undefined;
  /** 自定义主内容区（不传时默认渲染 react-router 的 <Outlet />） */
  children?: React.ReactNode;
}

const SUPPORTS_POPOVER =
  typeof HTMLElement !== "undefined" &&
  Object.prototype.hasOwnProperty.call(HTMLElement.prototype, "popover");

interface FlattenedNavEntry {
  name: string;
  path: string;
  description?: string;
}

function flattenNavItems(items: SidebarNavItem[]): FlattenedNavEntry[] {
  const result: FlattenedNavEntry[] = [];
  for (const item of items) {
    if (item.path) {
      result.push({
        name: item.name,
        path: item.path,
        description: item.description,
      });
    }
    if (item.subItems) {
      for (const sub of item.subItems) {
        result.push({
          name: sub.name,
          path: sub.path,
          description: sub.description,
        });
      }
    }
  }
  return result;
}

function matchNavEntry(
  entries: FlattenedNavEntry[],
  pathname: string,
): FlattenedNavEntry | undefined {
  const exact = entries.find((entry) => entry.path === pathname);
  if (exact) return exact;
  return entries.find(
    (entry) =>
      entry.path !== "/" && pathname.startsWith(`${entry.path}/`),
  );
}

function getAvatarText(user: AppShellUser): string {
  if (user.avatarText) return user.avatarText.slice(0, 2).toUpperCase();
  if (user.email) {
    const prefix = user.email.split("@")[0]?.trim();
    if (prefix) return prefix.slice(0, 2).toUpperCase();
  }
  const cleanName = user.name.trim();
  return cleanName ? cleanName.slice(0, 2).toUpperCase() : "UI";
}

const ShellBackdrop: React.FC = () => {
  const { isMobileOpen, closeMobileSidebar } = useSidebar();
  if (!isMobileOpen) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-40 bg-overlay backdrop-blur-xs lg:hidden"
      onClick={() => closeMobileSidebar(true)}
    />
  );
};

const ShellContent: React.FC<AppShellProps> = ({
  brandName,
  logoSrc,
  subtitle,
  navItems,
  user,
  userMenuItems,
  onSignOut,
  signOutLabel = "退出登录",
  headerActions,
  defaultPageTitle,
  resolvePageMeta,
  children,
}) => {
  const {
    isExpanded,
    isMobile,
    isHovered,
    isMobileOpen,
    mobileTriggerRef,
    toggleSidebar,
    toggleMobileSidebar,
    setIsHovered,
    closeMobileSidebar,
  } = useSidebar();
  const location = useLocation();

  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const dropdownWrapperRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<
    (HTMLDivElement & { hidePopover?: () => void }) | null
  >(null);
  const rawMenuId = useId();
  const userMenuId = `app-user-menu-${rawMenuId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // Fallback outside-click and Escape handler for browsers lacking native Popover API
  useEffect(() => {
    if (SUPPORTS_POPOVER || !userDropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(event.target as Node)
      ) {
        setUserDropdownOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setUserDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [userDropdownOpen]);

  // Sync popover open state via native toggle event
  useEffect(() => {
    const popoverEl = popoverRef.current;
    if (!SUPPORTS_POPOVER || !popoverEl) return;

    const handlePopoverToggle = (event: Event) => {
      const nextState = (event as Event & { newState?: string }).newState;
      setUserDropdownOpen(nextState === "open");
    };

    popoverEl.addEventListener("toggle", handlePopoverToggle);
    return () => {
      popoverEl.removeEventListener("toggle", handlePopoverToggle);
    };
  }, [user]);

  const flatEntries = useMemo(() => flattenNavItems(navItems), [navItems]);
  const matchedEntry = useMemo(
    () => matchNavEntry(flatEntries, location.pathname),
    [flatEntries, location.pathname],
  );
  const customMeta = resolvePageMeta?.(location.pathname);

  const pageTitle =
    customMeta?.title ?? matchedEntry?.name ?? defaultPageTitle ?? brandName;
  const pageDescription =
    customMeta?.description ?? matchedEntry?.description ?? subtitle ?? "";

  const closeUserMenu = () => {
    if (SUPPORTS_POPOVER) {
      popoverRef.current?.hidePopover?.();
    }
    setUserDropdownOpen(false);
  };

  const handleToggle = () => {
    if (!isMobile) {
      toggleSidebar();
    } else {
      toggleMobileSidebar();
    }
  };

  const expanded = isExpanded || isHovered;
  const hasMenuItems = Boolean(userMenuItems && userMenuItems.length > 0);
  const hasMenuActions = hasMenuItems || Boolean(onSignOut);

  const renderUserMenuBody = () => {
    if (!user) return null;

    return (
      <>
        <div
          className={`px-4 py-2.5 ${
            hasMenuActions ? "border-b border-line-subtle" : ""
          }`}
        >
          <p className="text-body-sm font-semibold text-ink truncate">
            {user.name}
          </p>
          {user.email && (
            <p className="text-caption text-ink-muted truncate mt-0.5">
              {user.email}
            </p>
          )}
        </div>

        {hasMenuActions && (
          <div className="p-1.5 space-y-0.5">
            {userMenuItems?.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  closeUserMenu();
                  item.onClick();
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-body-sm font-medium focus-visible:outline-none focus-visible:ring-2 transition ${
                  item.danger
                    ? "text-danger-ink hover:bg-danger-soft focus-visible:ring-danger/30"
                    : "text-ink hover:bg-surface-muted focus-visible:ring-brand/30"
                }`}
              >
                {item.icon && (
                  <span
                    aria-hidden="true"
                    className="flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-4 [&>svg]:w-4"
                  >
                    {item.icon}
                  </span>
                )}
                <span className="truncate">{item.label}</span>
              </button>
            ))}

            {hasMenuItems && onSignOut && (
              <hr aria-hidden="true" className="my-1 border-line-subtle" />
            )}

            {onSignOut && (
              <button
                type="button"
                onClick={() => {
                  closeUserMenu();
                  onSignOut();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-body-sm font-medium text-danger-ink hover:bg-danger-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger/30 transition"
              >
                <svg
                  aria-hidden="true"
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                <span className="truncate">{signOutLabel}</span>
              </button>
            )}
          </div>
        )}
      </>
    );
  };

  return (
    <div className="min-h-svh bg-canvas">
      <Sidebar
        brandName={brandName}
        logoSrc={logoSrc}
        items={navItems}
        activePath={location.pathname}
        isExpanded={isExpanded}
        isHovered={isHovered}
        isMobile={isMobile}
        isMobileOpen={isMobileOpen}
        onHoverChange={setIsHovered}
        onCloseMobile={closeMobileSidebar}
      />
      <ShellBackdrop />

      <div
        inert={isMobileOpen ? true : undefined}
        className={`flex flex-col min-h-svh transition-[margin] duration-250 ease-in-out motion-reduce:transition-none ${
          expanded ? "lg:ml-[220px]" : "lg:ml-[72px]"
        } ${isMobileOpen ? "ml-0" : ""}`}
      >
        <header className="sticky top-0 z-30 flex h-14 w-full border-b border-line bg-surface/95 backdrop-blur-md">
          <PageMeta
            title={`${pageTitle} | ${brandName}`}
            description={pageDescription}
          />
          <div className="flex grow items-center justify-between gap-3 px-3.5 sm:px-4 lg:px-5">
            {/* Left: Sidebar Toggle + Single Page Title */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                ref={mobileTriggerRef}
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-ink-muted transition hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
                onClick={handleToggle}
                aria-label="切换侧边栏"
                aria-controls="app-sidebar"
                aria-expanded={isMobile ? isMobileOpen : isExpanded}
              >
                <svg
                  aria-hidden="true"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={
                      isMobileOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h10"
                    }
                  />
                </svg>
              </button>

              <h1 className="truncate text-title-card font-semibold text-ink">
                {pageTitle}
              </h1>
            </div>

            {/* Right: Optional Header Actions + User Menu */}
            {(headerActions || user) && (
              <div className="flex items-center gap-2.5 shrink-0">
                {headerActions}

                {user && (
                  <div className="relative" ref={dropdownWrapperRef}>
                    <button
                      type="button"
                      {...(SUPPORTS_POPOVER
                        ? ({ popovertarget: userMenuId } as Record<
                            string,
                            string
                          >)
                        : {
                            onClick: () => setUserDropdownOpen((v) => !v),
                            "aria-expanded": userDropdownOpen,
                          })}
                      className="user-menu-trigger flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition"
                    >
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-soft text-brand-ink ring-1 ring-inset ring-brand-border text-caption font-semibold">
                        {getAvatarText(user)}
                      </span>
                      <span className="hidden md:inline text-body-sm font-medium text-ink max-w-[140px] truncate">
                        {user.name}
                      </span>
                      <svg
                        aria-hidden="true"
                        className={`w-4 h-4 text-ink-placeholder transition-transform motion-reduce:transition-none ${
                          userDropdownOpen ? "rotate-180" : ""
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
                    </button>

                    {SUPPORTS_POPOVER ? (
                      <div
                        id={userMenuId}
                        ref={popoverRef}
                        {...({ popover: "auto" } as Record<string, string>)}
                        className="user-menu-popover w-60 rounded-xl border border-line bg-surface text-ink shadow-theme-lg px-0 py-2"
                      >
                        {renderUserMenuBody()}
                      </div>
                    ) : (
                      userDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-60 rounded-xl border border-line bg-surface shadow-theme-lg py-2 z-50">
                          {renderUserMenuBody()}
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 w-full px-3.5 sm:px-4 lg:px-5 py-4">
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  );
};

export const AppShell: React.FC<AppShellProps> = (props) => {
  return (
    <SidebarProvider>
      <ShellContent {...props} />
    </SidebarProvider>
  );
};

export default AppShell;
