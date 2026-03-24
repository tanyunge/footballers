import { Metadata } from "next";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Section, SectionContainer } from "@/components/ui";
import { Home, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist.",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-16 min-h-screen flex items-center">
        <Section>
          <SectionContainer>
            <div className="max-w-2xl mx-auto text-center">
              <div className="text-9xl font-bold text-dark-800 mb-4">404</div>
              <h1 className="text-h2 text-white mb-4">Page Not Found</h1>
              <p className="text-dark-400 text-lg mb-8">
                The page you're looking for doesn't exist or has been moved. 
                Let's get you back on track.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/" className="btn-primary">
                  <Home className="w-5 h-5 mr-2" />
                  Back to Home
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Contact Us
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
              
              <div className="mt-16 pt-8 border-t border-dark-800">
                <p className="text-dark-500 mb-4">Looking for something specific?</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/solutions" className="text-accent-400 hover:text-accent-300 text-sm">
                    Solutions
                  </Link>
                  <Link href="/about" className="text-accent-400 hover:text-accent-300 text-sm">
                    About
                  </Link>
                  <Link href="/case-studies" className="text-accent-400 hover:text-accent-300 text-sm">
                    Case Studies
                  </Link>
                  <Link href="/insights" className="text-accent-400 hover:text-accent-300 text-sm">
                    Insights
                  </Link>
                </div>
              </div>
            </div>
          </SectionContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
