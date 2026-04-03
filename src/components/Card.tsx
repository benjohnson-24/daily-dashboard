import type { PropsWithChildren, ReactNode } from "react";
import clsx from "clsx";

type CardProps = PropsWithChildren<{
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
}>;

export function Card({
  className,
  title,
  subtitle,
  icon,
  action,
  children,
}: CardProps) {
  return (
    <section
      className={clsx(
        "glass rounded-2xl p-4 shadow-xl shadow-black/20 sm:p-5",
        className,
      )}
    >
      {(title || action || subtitle) && (
        <header className="mb-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title ? (
              <h2 className="flex items-center gap-2 text-base font-semibold text-slate-100 sm:text-lg">
                {icon}
                <span>{title}</span>
              </h2>
            ) : null}
            {subtitle ? (
              <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
            ) : null}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
