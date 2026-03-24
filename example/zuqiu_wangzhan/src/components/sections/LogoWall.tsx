"use client";

import { motion } from "framer-motion";

interface LogoWallProps {
  title?: string;
  logos: { name: string; logo?: string }[];
}

export function LogoWall({ title = "Trusted by leading brands", logos }: LogoWallProps) {
  return (
    <div className="py-12 border-y border-dark-800">
      <div className="container-custom">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-dark-500 text-sm text-center mb-8"
        >
          {title}
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {logos.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="text-dark-400 font-semibold text-lg hover:text-dark-300 transition-colors"
            >
              {item.logo ? (
                <img src={item.logo} alt={item.name} className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity" />
              ) : (
                item.name
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
