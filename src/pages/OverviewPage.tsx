import { Link } from "react-router";
import { NAV_GROUPS } from "../config/siteConfig";

export default function OverviewPage() {
  const designStandardGroup = NAV_GROUPS.find((g) => g.id === "foundation");
  const standardGuides = designStandardGroup?.items ?? [];
  const componentGroups = NAV_GROUPS.filter((g) => g.id !== "foundation");

  return (
    <div className="space-y-6">
      {/* Design Foundation Cards */}
      {standardGuides.length > 0 && (
        <section>
          <h2 className="mb-3 text-title-section font-semibold text-ink">
            设计标准
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {standardGuides.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="group rounded-2xl border border-brand-border bg-surface p-5 hover:shadow-theme-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-title-card font-semibold text-ink group-hover:text-brand-ink transition-colors">
                    {item.name}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="text-ink-placeholder group-hover:text-brand-ink group-hover:translate-x-0.5 transition-all text-body"
                  >
                    →
                  </span>
                </div>
                <p className="text-body-sm text-ink-secondary">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Categorized Component Cards */}
      <div className="space-y-6">
        {componentGroups.map((group) => (
          <section key={group.id}>
            <h2 className="mb-3 text-title-section font-semibold text-ink">
              {group.group}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {group.items.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="group rounded-2xl border border-line bg-surface p-5 hover:border-brand-border hover:shadow-theme-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-title-card font-semibold text-ink group-hover:text-brand-ink transition-colors">
                      {item.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="text-ink-placeholder group-hover:text-brand-ink group-hover:translate-x-0.5 transition-all text-body"
                    >
                      →
                    </span>
                  </div>
                  <p className="text-body-sm text-ink-muted">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
