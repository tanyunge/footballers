"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui";

interface HeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  image?: string;
  imageAlt?: string;
  variant?: "default" | "centered" | "split";
}

export function Hero({
  badge,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  image,
  imageAlt,
  variant = "default",
}: HeroProps) {
  if (variant === "centered") {
    return (
      <section className="relative min-h-[80vh] flex items-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-900/20 via-transparent to-transparent" />
        
        {image && (
          <div className="absolute inset-0">
            <img
              src={image}
              alt={imageAlt || ""}
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-dark-950/60" />
          </div>
        )}

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            {badge && (
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500/10 border border-accent-500/20 rounded-full mb-8"
              >
                <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
                <span className="text-accent-400 text-sm font-medium">{badge}</span>
              </motion.span>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-h1 md:text-hero text-white mb-6"
              dangerouslySetInnerHTML={{ __html: title }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-dark-300 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              {subtitle}
            </motion.p>

            {(primaryCta || secondaryCta) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                {primaryCta && (
                  <Button href={primaryCta.href} size="lg">
                    {primaryCta.text}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                )}
                {secondaryCta && (
                  <Button href={secondaryCta.href} variant="secondary" size="lg">
                    {secondaryCta.text}
                  </Button>
                )}
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    );
  }

  if (variant === "split") {
    return (
      <section className="relative min-h-[80vh] flex items-center pt-20">
        <div className="absolute inset-0 bg-dark-950" />
        
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {badge && (
                <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-6">
                  {badge}
                </span>
              )}
              <h1 className="text-h1 text-white mb-6">{title}</h1>
              <p className="text-xl text-dark-300 mb-8 leading-relaxed">{subtitle}</p>
              {(primaryCta || secondaryCta) && (
                <div className="flex flex-col sm:flex-row gap-4">
                  {primaryCta && (
                    <Button href={primaryCta.href} size="lg">
                      {primaryCta.text}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  )}
                  {secondaryCta && (
                    <Button href={secondaryCta.href} variant="secondary" size="lg">
                      {secondaryCta.text}
                    </Button>
                  )}
                </div>
              )}
            </motion.div>
            
            {image && (
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                <img
                  src={image}
                  alt={imageAlt || ""}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent-500/10 rounded-full blur-3xl" />
                <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl" />
              </motion.div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent-900/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary-900/20 via-transparent to-transparent" />
      
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl">
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500/10 border border-accent-500/20 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
              <span className="text-accent-400 text-sm font-medium">{badge}</span>
            </motion.div>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-h1 md:text-hero text-white mb-6"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-dark-300 mb-10 max-w-2xl leading-relaxed"
          >
            {subtitle}
          </motion.p>

          {(primaryCta || secondaryCta) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              {primaryCta && (
                <Button href={primaryCta.href} size="lg">
                  {primaryCta.text}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              )}
              {secondaryCta && (
                <Button href={secondaryCta.href} variant="secondary" size="lg">
                  {secondaryCta.text}
                </Button>
              )}
            </motion.div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </section>
  );
}
