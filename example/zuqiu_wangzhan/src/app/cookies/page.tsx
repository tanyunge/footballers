import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionContainer, Breadcrumb } from "@/components/ui";

export const metadata: Metadata = {
  title: "Cookies Policy",
  description: "Cookies Policy for Football Vertical Business website.",
};

export default function CookiesPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-16">
        <Section>
          <SectionContainer>
            <Breadcrumb items={[{ label: "Cookies Policy" }]} />
            <div className="max-w-3xl mx-auto mt-8">
              <h1 className="text-h1 text-white mb-8">Cookies Policy</h1>
              <div className="prose prose-invert prose-dark max-w-none">
                <p className="text-dark-300 leading-relaxed">
                  Last updated: March 2024
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">What Are Cookies?</h2>
                <p className="text-dark-300 leading-relaxed">
                  Cookies are small text files that are placed on your device when you visit a website. 
                  They are widely used to make websites work more efficiently and to provide information 
                  to website owners.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">How We Use Cookies</h2>
                <p className="text-dark-300 leading-relaxed mb-4">
                  We use cookies for the following purposes:
                </p>
                <ul className="list-disc list-inside text-dark-300 space-y-2 ml-4">
                  <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
                  <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                </ul>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">Types of Cookies We Use</h2>
                <div className="bg-dark-900/50 border border-dark-700/50 rounded-xl p-6 my-6">
                  <h3 className="text-white font-semibold mb-3">Session Cookies</h3>
                  <p className="text-dark-400 text-sm">
                    These are temporary cookies that are deleted when you close your browser. They 
                    are used to maintain your session during your visit.
                  </p>
                </div>
                <div className="bg-dark-900/50 border border-dark-700/50 rounded-xl p-6 my-6">
                  <h3 className="text-white font-semibold mb-3">Persistent Cookies</h3>
                  <p className="text-dark-400 text-sm">
                    These cookies remain on your device for a set period or until you delete them. 
                    They are used to remember your preferences across visits.
                  </p>
                </div>
                <div className="bg-dark-900/50 border border-dark-700/50 rounded-xl p-6 my-6">
                  <h3 className="text-white font-semibold mb-3">Third-Party Cookies</h3>
                  <p className="text-dark-400 text-sm">
                    We may use third-party analytics services (such as Google Analytics) that set 
                    their own cookies to track website usage.
                  </p>
                </div>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">Managing Cookies</h2>
                <p className="text-dark-300 leading-relaxed">
                  Most web browsers allow you to control cookies through their settings. You can 
                  typically find these settings in the "options" or "preferences" menu of your browser. 
                  Please note that disabling cookies may affect the functionality of this website.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">Changes to This Policy</h2>
                <p className="text-dark-300 leading-relaxed">
                  We may update this Cookies Policy from time to time. Any changes will be posted on 
                  this page with an updated revision date.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">Contact Us</h2>
                <p className="text-dark-300 leading-relaxed">
                  If you have questions about our use of cookies, please contact us at{" "}
                  <a href="mailto:privacy@footballvertical.com" className="text-accent-400 hover:text-accent-300">
                    privacy@footballvertical.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </SectionContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
