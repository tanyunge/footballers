import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionContainer, Breadcrumb } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use for Football Vertical Business website.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-16">
        <Section>
          <SectionContainer>
            <Breadcrumb items={[{ label: "Terms of Use" }]} />
            <div className="max-w-3xl mx-auto mt-8">
              <h1 className="text-h1 text-white mb-8">Terms of Use</h1>
              <div className="prose prose-invert prose-dark max-w-none">
                <p className="text-dark-300 leading-relaxed">
                  Last updated: March 2024
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
                <p className="text-dark-300 leading-relaxed">
                  By accessing and using the Football Vertical Business website, you accept and agree 
                  to be bound by these Terms of Use. If you do not agree to these terms, please do 
                  not use our website.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">2. Use of Website</h2>
                <p className="text-dark-300 leading-relaxed">
                  This website is intended for business purposes only. You agree to use this website 
                  only for lawful purposes and in a way that does not infringe the rights of, restrict, 
                  or inhibit anyone else's use and enjoyment of the website.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">3. Intellectual Property</h2>
                <p className="text-dark-300 leading-relaxed">
                  All content on this website, including text, graphics, logos, images, and software, 
                  is the property of Football Vertical Business or its content suppliers and is protected 
                  by intellectual property laws. You may not reproduce, distribute, or create derivative 
                  works without our express written permission.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">4. Disclaimer</h2>
                <p className="text-dark-300 leading-relaxed">
                  This website is provided "as is" without any representations or warranties, express 
                  or implied. Football Vertical Business makes no representations or warranties regarding 
                  the accuracy, completeness, or suitability of the information on this website.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">5. Limitation of Liability</h2>
                <p className="text-dark-300 leading-relaxed">
                  Football Vertical Business shall not be liable for any indirect, incidental, special, 
                  consequential, or punitive damages resulting from your use of or inability to use 
                  this website.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">6. Links to Third-Party Sites</h2>
                <p className="text-dark-300 leading-relaxed">
                  This website may contain links to third-party websites. These links are provided 
                  for your convenience only. We have no control over the content of those sites and 
                  accept no responsibility for them.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">7. Modifications</h2>
                <p className="text-dark-300 leading-relaxed">
                  We reserve the right to modify these Terms of Use at any time. Changes will be 
                  effective immediately upon posting to this website. Your continued use of the 
                  website constitutes acceptance of the modified terms.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">8. Governing Law</h2>
                <p className="text-dark-300 leading-relaxed">
                  These Terms of Use shall be governed by and construed in accordance with applicable 
                  laws, without regard to conflict of law principles.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">9. Contact</h2>
                <p className="text-dark-300 leading-relaxed">
                  If you have questions about these Terms of Use, please contact us at{" "}
                  <a href="mailto:legal@footballvertical.com" className="text-accent-400 hover:text-accent-300">
                    legal@footballvertical.com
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
