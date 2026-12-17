import type React from "react";
import { Link } from "react-router";

export interface NotFoundProps {
  title?: string;
  description?: string;
  backText?: string;
  backTo?: string;
}

const NotFound: React.FC<NotFoundProps> = ({
  title = "404",
  description = "抱歉，您访问的页面不存在",
  backText = "返回首页",
  backTo = "/",
}) => {
  return (
    <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-surface px-4 py-16 text-center">
      <h1 className="mb-3 text-display font-semibold font-mono text-ink">
        {title}
      </h1>
      <p className="mb-7 text-body text-ink-muted">{description}</p>
      <Link
        to={backTo}
        className="inline-flex min-h-9 items-center justify-center rounded-lg bg-brand px-3.5 py-1.5 text-body leading-snug font-semibold text-white shadow-theme-xs transition-colors hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/25"
      >
        {backText}
      </Link>
    </div>
  );
};

export default NotFound;
