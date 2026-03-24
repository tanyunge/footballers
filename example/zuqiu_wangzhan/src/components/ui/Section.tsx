import { clsx } from "clsx";
import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export function Section({ children, className, id, dark = false }: SectionProps) {
  return (
    <section
      id={id}
      className={clsx(
        "py-16 md:py-24 lg:py-32",
        dark ? "bg-dark-950" : "bg-dark-900/30",
        className
      )}
    >
      {children}
    </section>
  );
}

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeaderProps) {
  const alignments = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <div className={clsx("max-w-3xl mb-12 md:mb-16", alignments[align], className)}>
      {badge && (
        <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-h2 text-white mb-4">{title}</h2>
      {subtitle && (
        <p className="text-lg text-dark-400 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
}

export function SectionContainer({ children, className }: SectionContainerProps) {
  return (
    <div className={clsx("container-custom", className)}>{children}</div>
  );
}
