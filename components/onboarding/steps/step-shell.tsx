import type { ReactNode } from "react";

/**
 * Common chrome for every wizard step — eyebrow + heading + lead, then
 * children, then a bottom action row. Keeps step code focused on its fields.
 */
interface StepShellProps {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  actions: ReactNode;
}

export function StepShell({
  eyebrow,
  title,
  lead,
  children,
  actions,
}: StepShellProps) {
  return (
    <div>
      <span className="text-xs font-semibold uppercase tracking-widest text-fs-yellow-deep">
        {eyebrow}
      </span>
      <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl md:text-4xl">
        {title}
      </h1>
      {lead && <p className="mt-2 text-neutral-600">{lead}</p>}

      <div className="mt-8 sm:mt-10">{children}</div>

      <div className="mt-10 flex items-center justify-between gap-3 border-t border-neutral-200 pt-6">
        {actions}
      </div>
    </div>
  );
}

interface SectionProps {
  label: ReactNode;
  hint?: ReactNode;
  trailing?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function StepSection({
  label,
  hint,
  trailing,
  children,
  className,
}: SectionProps) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
          {label}
        </div>
        {trailing}
      </div>
      <div className="mt-3">{children}</div>
      {hint && <p className="mt-3 text-xs text-neutral-500">{hint}</p>}
    </div>
  );
}
