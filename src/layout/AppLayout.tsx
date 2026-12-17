import React from "react";
import { useNavigate } from "react-router";
import { AppShell } from "../components";
import { SITE_CONFIG } from "../config/siteConfig";
import { useMockAuth } from "../context/MockAuthContext";
import { PORTAL_SIDEBAR_ITEMS } from "./AppSidebar";

const AppLayout: React.FC = () => {
  const { user, signOut } = useMockAuth();
  const navigate = useNavigate();

  return (
    <AppShell
      brandName={SITE_CONFIG.brandName}
      logoSrc={SITE_CONFIG.logoSrc}
      subtitle={SITE_CONFIG.subtitle}
      navItems={PORTAL_SIDEBAR_ITEMS}
      defaultPageTitle="组件总览"
      user={user}
      onSignOut={() => {
        signOut();
        navigate("/signin");
      }}
    />
  );
};

export default AppLayout;
