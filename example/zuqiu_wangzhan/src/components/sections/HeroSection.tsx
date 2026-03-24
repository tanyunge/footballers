import { Button } from "@/components/ui";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500/10 border border-accent-500/20 rounded-full mb-8">
            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
            <span className="text-accent-400 text-sm font-medium">
              World Cup 2026 Ready
            </span>
          </div>

          <h1 className="text-h1 md:text-hero text-white mb-6">
            Football-focused business growth, built for{" "}
            <span className="gradient-text">brands, apps, and strategic campaigns</span>
          </h1>

          <p className="text-xl text-dark-300 mb-10 max-w-2xl leading-relaxed">
            We help partners navigate football-driven attention with vertical expertise, 
            tailored campaign thinking, and product-backed execution.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button href="/solutions" size="lg">
              Explore Solutions
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Contact Us
            </Button>
          </div>

          <div className="mt-16 pt-8 border-t border-dark-800">
            <p className="text-dark-500 text-sm mb-4">Trusted by leading brands and agencies</p>
            <div className="flex flex-wrap items-center gap-8 opacity-50">
              {["Brand A", "Brand B", "Brand C", "Brand D"].map((brand) => (
                <div key={brand} className="text-dark-400 font-semibold text-lg">
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
    </section>
  );
}
