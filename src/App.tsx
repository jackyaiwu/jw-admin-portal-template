import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router";
import { NotFound, ScrollToTop } from "./components";
import { MockAuthProvider } from "./context/MockAuthContext";
import { ToastProvider } from "./context/ToastContext";
import AppLayout from "./layout/AppLayout";

// Pages
import OverviewPage from "./pages/OverviewPage";
import ColorShowcase from "./pages/components/ColorShowcase";
import TypographyShowcase from "./pages/components/TypographyShowcase";
import SidebarShowcase from "./pages/components/SidebarShowcase";
import ButtonShowcase from "./pages/components/ButtonShowcase";
import BadgeShowcase from "./pages/components/BadgeShowcase";
import SpinnerShowcase from "./pages/components/SpinnerShowcase";
import InputShowcase from "./pages/components/InputShowcase";
import TextAreaShowcase from "./pages/components/TextAreaShowcase";
import SelectShowcase from "./pages/components/SelectShowcase";
import RadioShowcase from "./pages/components/RadioShowcase";
import CheckboxShowcase from "./pages/components/CheckboxShowcase";
import SwitchShowcase from "./pages/components/SwitchShowcase";
import DateRangeShowcase from "./pages/components/DateRangeShowcase";
import TransferShowcase from "./pages/components/TransferShowcase";
import TableShowcase from "./pages/components/TableShowcase";
import PaginationShowcase from "./pages/components/PaginationShowcase";
import ModalShowcase from "./pages/components/ModalShowcase";
import ToastShowcase from "./pages/components/ToastShowcase";
import SignInPage from "./pages/templates/SignInPage";
import NotFoundShowcase from "./pages/templates/NotFoundShowcase";

export default function App() {
  return (
    <MockAuthProvider>
      <ToastProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Full-screen standalone templates */}
            <Route path="/signin" element={<SignInPage />} />

            {/* Main Admin Component Showcase Portal */}
            <Route element={<AppLayout />}>
              <Route index path="/" element={<OverviewPage />} />
              <Route path="/foundation/color" element={<ColorShowcase />} />
              <Route path="/foundation/typography" element={<TypographyShowcase />} />
              <Route path="/foundation/sidebar" element={<SidebarShowcase />} />

              {/* 基础组件 */}
              <Route path="/components/button" element={<ButtonShowcase />} />
              <Route path="/components/badge" element={<BadgeShowcase />} />
              <Route path="/components/spinner" element={<SpinnerShowcase />} />

              {/* 表单控件 */}
              <Route path="/components/input" element={<InputShowcase />} />
              <Route path="/components/textarea" element={<TextAreaShowcase />} />
              <Route path="/components/select" element={<SelectShowcase />} />
              <Route path="/components/multi-select" element={<Navigate to="/components/select" replace />} />
              <Route path="/components/radio" element={<RadioShowcase />} />
              <Route path="/components/checkbox" element={<CheckboxShowcase />} />
              <Route path="/components/switch" element={<SwitchShowcase />} />
              <Route path="/components/date-range" element={<DateRangeShowcase />} />
              <Route path="/components/transfer" element={<TransferShowcase />} />

              {/* 数据展示 */}
              <Route path="/components/table" element={<TableShowcase />} />
              <Route path="/components/pagination" element={<PaginationShowcase />} />

              {/* 反馈与弹窗 */}
              <Route path="/components/modal" element={<ModalShowcase />} />
              <Route path="/components/toast" element={<ToastShowcase />} />

              {/* 页面模板预览 */}
              <Route path="/templates/not-found" element={<NotFoundShowcase />} />
            </Route>

            {/* Fallback 404 */}
            <Route
              path="*"
              element={
                <div className="h-svh">
                  <NotFound />
                </div>
              }
            />
          </Routes>
        </Router>
      </ToastProvider>
    </MockAuthProvider>
  );
}
