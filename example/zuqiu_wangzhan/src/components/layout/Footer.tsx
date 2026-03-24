import Link from "next/link";
import { Linkedin, Twitter, Mail } from "lucide-react";
import { Newsletter } from "@/components/forms";
import { footerNavigation, socialLinks, siteConfig } from "@/lib/content";

const FootballIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white">
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
      fill="currentColor"
    />
    <path
      d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
      stroke="rgba(0,0,0,0.3)"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12 6l-2 2 2 2 2-2-2-2zM6 12l2-2 2 2-2 2-2-2zM14 12l2-2 2 2-2 2-2-2zM12 14l-2 2 2 2 2-2-2-2z"
      fill="rgba(0,0,0,0.2)"
    />
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-800">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center">
                <FootballIcon />
              </div>
              <span className="text-white font-semibold text-lg">
                Footballers
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed max-w-sm mb-6">
              {siteConfig.description}
            </p>
            <Newsletter variant="compact" />
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerNavigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-dark-400 hover:text-white text-sm transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerNavigation.resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-dark-400 hover:text-white text-sm transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerNavigation.legal.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-dark-400 hover:text-white text-sm transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex items-center gap-3 mb-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700 transition-colors"
                  aria-label={item.name}
                >
                  {item.icon === "linkedin" && <Linkedin className="w-5 h-5" />}
                  {item.icon === "twitter" && <Twitter className="w-5 h-5" />}
                  {item.icon === "mail" && <Mail className="w-5 h-5" />}
                </a>
              ))}
            </div>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-dark-400 hover:text-white text-sm transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="border-t border-dark-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © {new Date().getFullYear()} Footballers. All rights reserved.
          </p>
          <p className="text-dark-600 text-xs">
            This website is for business purposes only. Not intended for consumer use.
          </p>
        </div>
      </div>
    </footer>
  );
}
