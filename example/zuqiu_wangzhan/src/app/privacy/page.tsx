import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionContainer, Breadcrumb } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Football Vertical Business website.",
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-16">
        <Section>
          <SectionContainer>
            <Breadcrumb items={[{ label: "Privacy Policy" }]} />
            <div className="max-w-3xl mx-auto mt-8">
              <h1 className="text-h1 text-white mb-8">Privacy Policy</h1>
              <div className="prose prose-invert prose-dark max-w-none">
                <p className="text-dark-300 leading-relaxed">
                  Last updated: March 2024
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">1. Introduction</h2>
                <p className="text-dark-300 leading-relaxed">
                  Football Vertical Business ("we," "our," or "us") respects your privacy and is committed 
                  to protecting your personal data. This privacy policy explains how we collect, use, and 
                  safeguard your information when you visit our website or use our services.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">2. Information We Collect</h2>
                <p className="text-dark-300 leading-relaxed mb-4">
                  We may collect the following types of information:
                </p>
                <ul className="list-disc list-inside text-dark-300 space-y-2 ml-4">
                  <li>Contact information (name, email address, company name)</li>
                  <li>Business information (inquiry type, budget range, target markets)</li>
                  <li>Website usage data (pages visited, time on site, referral sources)</li>
                  <li>Device and browser information</li>
                </ul>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">3. How We Use Your Information</h2>
                <p className="text-dark-300 leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-dark-300 space-y-2 ml-4">
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send relevant business communications (with your consent)</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                </ul>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">4. Data Sharing</h2>
                <p className="text-dark-300 leading-relaxed">
                  We do not sell your personal data. We may share your information with trusted 
                  third-party service providers who assist us in operating our website and conducting 
                  our business, subject to confidentiality agreements.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">5. Cookies</h2>
                <p className="text-dark-300 leading-relaxed">
                  We use cookies and similar tracking technologies to enhance your experience on our 
                  website. For more information, please see our{" "}
                  <a href="/cookies" className="text-accent-400 hover:text-accent-300">
                    Cookies Policy
                  </a>
                  .
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">6. Data Security</h2>
                <p className="text-dark-300 leading-relaxed">
                  We implement appropriate technical and organizational measures to protect your 
                  personal data against unauthorized access, alteration, disclosure, or destruction.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">7. Your Rights</h2>
                <p className="text-dark-300 leading-relaxed mb-4">
                  Depending on your location, you may have the right to:
                </p>
                <ul className="list-disc list-inside text-dark-300 space-y-2 ml-4">
                  <li>Access your personal data</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to processing of your data</li>
                  <li>Request data portability</li>
                </ul>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">8. Contact Us</h2>
                <p className="text-dark-300 leading-relaxed">
                  If you have questions about this Privacy Policy or our data practices, please 
                  contact us at{" "}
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
