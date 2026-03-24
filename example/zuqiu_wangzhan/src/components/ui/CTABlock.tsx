import { clsx } from "clsx";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTABlockProps {
  title: string;
  subtitle?: string;
  primaryButton?: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
  className?: string;
  variant?: "default" | "accent";
}

export function CTABlock({
  title,
  subtitle,
  primaryButton,
  secondaryButton,
  className,
  variant = "default",
}: CTABlockProps) {
  return (
    <div
      className={clsx(
        "rounded-3xl p-8 md:p-12 lg:p-16 text-center",
        variant === "accent"
          ? "bg-gradient-to-r from-accent-600 to-primary-600"
          : "bg-dark-900/50 border border-dark-700/50",
        className
      )}
    >
      <h2
        className={clsx(
          "text-2xl md:text-3xl lg:text-4xl font-bold mb-4",
          variant === "accent" ? "text-white" : "text-white"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={clsx(
            "text-lg mb-8 max-w-2xl mx-auto",
            variant === "accent" ? "text-white/80" : "text-dark-400"
          )}
        >
          {subtitle}
        </p>
      )}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {primaryButton && (
          <Link
            href={primaryButton.href}
            className={clsx(
              "inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-xl transition-all duration-300",
              variant === "accent"
                ? "bg-white text-accent-600 hover:bg-dark-100"
                : "bg-accent-500 text-white hover:bg-accent-600"
            )}
          >
            {primaryButton.text}
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
        {secondaryButton && (
          <Link
            href={secondaryButton.href}
            className={clsx(
              "inline-flex items-center gap-2 px-6 py-3 font-semibold rounded-xl border transition-all duration-300",
              variant === "accent"
                ? "border-white/30 text-white hover:bg-white/10"
                : "border-dark-600 text-white hover:border-accent-500/50"
            )}
          >
            {secondaryButton.text}
          </Link>
        )}
      </div>
    </div>
  );
}
