"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie } from "lucide-react";

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setShowBanner(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShowBanner(false);
  };

  const acceptNecessary = () => {
    localStorage.setItem("cookie-consent", "necessary");
    setShowBanner(false);
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4"
        >
          <div className="container-custom">
            <div className="bg-dark-900 border border-dark-700 rounded-2xl p-6 shadow-2xl">
              <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 flex-shrink-0">
                    <Cookie className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">Cookie Preferences</h3>
                    <p className="text-dark-400 text-sm leading-relaxed">
                      We use cookies to enhance your experience, analyze site traffic, and for 
                      marketing purposes. By continuing to use this site, you consent to our use 
                      of cookies.{" "}
                      <a href="/cookies" className="text-accent-400 hover:text-accent-300 underline">
                        Learn more
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                  <button
                    onClick={acceptNecessary}
                    className="px-6 py-3 bg-dark-800 text-white font-medium rounded-xl border border-dark-600 hover:border-dark-500 transition-colors"
                  >
                    Necessary Only
                  </button>
                  <button
                    onClick={acceptAll}
                    className="px-6 py-3 bg-accent-500 text-white font-medium rounded-xl hover:bg-accent-600 transition-colors"
                  >
                    Accept All
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
