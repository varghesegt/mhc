import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  breadcrumbs = [],
  title,
  accentWord,
  subtitle,
  children,
}) {
  return (
    <header className="bg-white border-b border-slate-200/90 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500">
              <li>
                <Link to="/" className="hover:text-brand-navy transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={idx} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="hover:text-brand-navy transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-teal-700 font-semibold" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-brand-navy leading-[1.12] tracking-tight">
              {title}{" "}
              {accentWord && (
                <span className="font-serif italic font-normal text-teal-700">
                  {accentWord}
                </span>
              )}
            </h1>
            {subtitle && (
              <p className="mt-3 text-slate-600 text-base sm:text-lg leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </div>
      </div>
    </header>
  );
}
