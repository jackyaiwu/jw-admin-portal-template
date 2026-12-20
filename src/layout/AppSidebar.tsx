import React from "react";
import { useLocation } from "react-router";
import { Sidebar, type SidebarNavItem } from "../components";
import {
  NAV_GROUPS,
  OVERVIEW_NAV_ITEM,
  SITE_CONFIG,
} from "../config/siteConfig";
import { useSidebar } from "../context/SidebarContext";

const GROUP_ICONS: Record<string, React.ReactNode> = {
  overview: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M4 5a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm9 0a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1h-5a1 1 0 01-1-1V5zM4 14a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1v-5zm9 0a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1h-5a1 1 0 01-1-1v-5z"
      />
    </svg>
  ),
  foundation: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M12 3a9 9 0 00-9 9c0 4.97 4.03 9 9 9 1.66 0 3-1.34 3-3 0-.79-.31-1.5-.81-2.03-.48-.5-.75-1.18-.75-1.88 0-1.43 1.16-2.59 2.59-2.59H17a4 4 0 004-4c0-2.76-4.03-4.5-9-4.5z"
      />
      <circle cx="8" cy="10" r="1.1" fill="currentColor" />
      <circle cx="12" cy="7.5" r="1.1" fill="currentColor" />
      <circle cx="16" cy="10" r="1.1" fill="currentColor" />
    </svg>
  ),
  basic: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="7" width="18" height="10" rx="3" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M8 12h8" />
    </svg>
  ),
  form: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2.5" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M7 10h10M7 14h6" />
    </svg>
  ),
  data: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="16" rx="2" strokeWidth={1.8} />
      <path strokeWidth={1.8} d="M3 10h18M9 10v10M15 10v10" />
    </svg>
  ),
  feedback: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2a2 2 0 01-.6 1.4L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
      />
    </svg>
  ),
  templates: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="16" rx="2.5" strokeWidth={1.8} />
      <path strokeWidth={1.8} d="M9 4v16M3 9h6" />
    </svg>
  ),
};

const SUB_ITEM_ICONS: Record<string, React.ReactNode> = {
  color: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="9.5" cy="9.5" r="4.5" strokeWidth={1.8} />
      <circle cx="14.5" cy="9.5" r="4.5" strokeWidth={1.8} />
      <circle cx="12" cy="14.5" r="4.5" strokeWidth={1.8} />
    </svg>
  ),
  typography: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M5 6h14M12 6v12m-4 0h8"
      />
    </svg>
  ),
  sidebar: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="16" rx="2.5" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M9 4v16M5.5 8.5h1.5M5.5 12h1.5" />
    </svg>
  ),
  button: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="7.5" width="18" height="9" rx="2.5" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M9 12h6" />
    </svg>
  ),
  badge: (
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
  spinner: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeWidth={1.8}
        d="M12 4a8 8 0 108 8"
      />
    </svg>
  ),
  tabs: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2.5" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M3 10h18M9.5 5v5M15.5 5v5" />
    </svg>
  ),
  input: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="7" width="18" height="10" rx="2" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M7 10v4" />
    </svg>
  ),
  textarea: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M7 9h10M7 13h7M15 16l2-2" />
    </svg>
  ),
  select: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="6" width="18" height="12" rx="2" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 12h3m4-1.5 2 2 2-2" />
    </svg>
  ),
  "choice-input": (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="4" y="4" width="16" height="16" rx="2.5" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m8 12 2.5 2.5L16 9" />
    </svg>
  ),
  "date-range": (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="4" y="5" width="16" height="15" rx="2" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M8 3v4m8-4v4M4 10h16M8 15h8" />
    </svg>
  ),
  slider: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeWidth={1.8} d="M4 12h5m6 0h5" />
      <circle cx="12" cy="12" r="3" strokeWidth={1.8} />
    </svg>
  ),
  transfer: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M7 8h10m0 0l-3-3m3 3l-3 3M17 16H7m0 0l3-3m-3 3l3 3"
      />
    </svg>
  ),
  table: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth={1.8} />
      <path strokeWidth={1.8} d="M3 10h18M9 10v9" />
    </svg>
  ),
  pagination: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M9 8l-4 4 4 4m6-8l4 4-4 4"
      />
    </svg>
  ),
  modal: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2.5" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M3 9h18M17 7h.01" />
    </svg>
  ),
  toast: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M12 9v3.5m0 3h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z"
      />
    </svg>
  ),
  signin: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3"
      />
    </svg>
  ),
  signup: (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="9" cy="7" r="3.5" strokeWidth={1.8} />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M3 20v-1a5 5 0 015-5h2a5 5 0 015 5v1m4-12v6m-3-3h6"
      />
    </svg>
  ),
  "form-validation": (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <rect x="5" y="3" width="14" height="18" rx="2" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 8h6m-6 6 2 2 4-4" />
    </svg>
  ),
  "not-found": (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8.5" strokeWidth={1.8} />
      <path strokeLinecap="round" strokeWidth={1.8} d="M9.5 9.5l5 5m0-5l-5 5" />
    </svg>
  ),
};

export const PORTAL_SIDEBAR_ITEMS: SidebarNavItem[] = [
  {
    id: OVERVIEW_NAV_ITEM.id,
    name: OVERVIEW_NAV_ITEM.name,
    icon: GROUP_ICONS.overview,
    path: OVERVIEW_NAV_ITEM.path,
    description: OVERVIEW_NAV_ITEM.description,
  },
  ...NAV_GROUPS.map((group) => ({
    id: group.id,
    name: group.group,
    icon: GROUP_ICONS[group.id] ?? GROUP_ICONS.overview,
    subItems: group.items.map((item) => ({
      id: item.id,
      name: item.name,
      icon: SUB_ITEM_ICONS[item.id] ?? GROUP_ICONS[group.id],
      path: item.path,
      description: item.description,
    })),
  })),
];

const AppSidebar: React.FC = () => {
  const {
    isExpanded,
    isMobile,
    isHovered,
    isMobileOpen,
    setIsHovered,
    closeMobileSidebar,
  } = useSidebar();
  const location = useLocation();

  return (
    <Sidebar
      brandName={SITE_CONFIG.brandName}
      logoSrc={SITE_CONFIG.logoSrc}
      items={PORTAL_SIDEBAR_ITEMS}
      activePath={location.pathname}
      isExpanded={isExpanded}
      isHovered={isHovered}
      isMobile={isMobile}
      isMobileOpen={isMobileOpen}
      onHoverChange={setIsHovered}
      onCloseMobile={closeMobileSidebar}
    />
  );
};

export default AppSidebar;
