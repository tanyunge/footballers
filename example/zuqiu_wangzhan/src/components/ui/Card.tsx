import { clsx } from "clsx";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = true, onClick }: CardProps) {
  return (
    <div
      className={clsx(
        "bg-dark-900/50 backdrop-blur-sm border border-dark-700/50 rounded-2xl p-6",
        hover && "transition-all duration-300 hover:border-accent-500/30 hover:shadow-lg hover:shadow-accent-500/5 cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  className?: string;
}

export function CardHeader({ title, subtitle, icon, className }: CardHeaderProps) {
  return (
    <div className={clsx("mb-4", className)}>
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      {subtitle && <p className="text-dark-400 text-sm">{subtitle}</p>}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={clsx("text-dark-300", className)}>{children}</div>;
}
