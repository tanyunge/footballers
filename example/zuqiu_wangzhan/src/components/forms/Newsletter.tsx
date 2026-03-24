"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle, Loader2 } from "lucide-react";

interface NewsletterProps {
  variant?: "default" | "compact";
}

export function Newsletter({ variant = "default" }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setStatus("success");
    setEmail("");
  };

  if (variant === "compact") {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full pl-10 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-accent-500 focus:outline-none transition-colors"
            disabled={status === "success"}
          />
        </div>
        <button
          type="submit"
          disabled={status === "loading" || status === "success"}
          className="px-4 py-3 bg-accent-500 text-white rounded-xl hover:bg-accent-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "loading" ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : status === "success" ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <ArrowRight className="w-5 h-5" />
          )}
        </button>
      </form>
    );
  }

  return (
    <div className="bg-dark-900/50 border border-dark-700/50 rounded-2xl p-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-500">
          <Mail className="w-5 h-5" />
        </div>
        <h3 className="text-white font-semibold">Subscribe to Insights</h3>
      </div>
      <p className="text-dark-400 text-sm mb-6">
        Get the latest football marketing strategies and insights delivered to your inbox.
      </p>
      {status === "success" ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-accent-400"
        >
          <CheckCircle className="w-5 h-5" />
          <span>Thank you for subscribing!</span>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full pl-12 pr-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:border-accent-500 focus:outline-none transition-colors"
              disabled={status === "loading"}
            />
          </div>
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full btn-primary justify-center"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Subscribing...
              </>
            ) : (
              <>
                Subscribe
                <ArrowRight className="w-5 h-5 ml-2" />
              </>
            )}
          </button>
        </form>
      )}
      <p className="text-dark-600 text-xs mt-4">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  );
}
