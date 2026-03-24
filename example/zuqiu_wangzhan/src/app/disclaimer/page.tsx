import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionContainer, Breadcrumb } from "@/components/ui";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer for Football Vertical Business website.",
};

export default function DisclaimerPage() {
  return (
    <>
      <Header />
      <main className="pt-32 pb-16">
        <Section>
          <SectionContainer>
            <Breadcrumb items={[{ label: "Disclaimer" }]} />
            <div className="max-w-3xl mx-auto mt-8">
              <h1 className="text-h1 text-white mb-8">Disclaimer</h1>
              <div className="prose prose-invert prose-dark max-w-none">
                <p className="text-dark-300 leading-relaxed">
                  Last updated: March 2024
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">General Disclaimer</h2>
                <p className="text-dark-300 leading-relaxed">
                  The information provided on the Football Vertical Business website is for general 
                  business informational purposes only. While we strive to keep the information up 
                  to date and correct, we make no representations or warranties of any kind, express 
                  or implied, about the completeness, accuracy, reliability, suitability, or 
                  availability of the website or the information, products, services, or related 
                  graphics contained on the website.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">No Gambling Promotion</h2>
                <p className="text-dark-300 leading-relaxed">
                  This website is not intended to promote, facilitate, or encourage gambling or 
                  betting activities. We do not provide betting guidance, gambling instructions, 
                  or direct betting redirection. Our services are focused on business-to-business 
                  marketing solutions in the football vertical.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">Professional Advice</h2>
                <p className="text-dark-300 leading-relaxed">
                  The information on this website does not constitute professional advice. Before 
                  making any business decisions based on information from this website, you should 
                  consult with appropriate professionals.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">Results Disclaimer</h2>
                <p className="text-dark-300 leading-relaxed">
                  Case studies and examples presented on this website are for illustrative purposes. 
                  Results may vary depending on various factors, and past performance does not 
                  guarantee future results. Any claims made are based on specific engagements and 
                  may not be representative of typical results.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">External Links</h2>
                <p className="text-dark-300 leading-relaxed">
                  This website may contain links to external websites that are not provided or 
                  maintained by us. We do not guarantee the accuracy, relevance, timeliness, or 
                  completeness of any information on these external websites.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">Limitation of Liability</h2>
                <p className="text-dark-300 leading-relaxed">
                  In no event shall Football Vertical Business be liable for any loss or damage 
                  including without limitation, indirect or consequential loss or damage, or any 
                  loss or damage whatsoever arising from loss of data or profits arising out of, 
                  or in connection with, the use of this website.
                </p>

                <h2 className="text-white text-xl font-semibold mt-8 mb-4">Contact</h2>
                <p className="text-dark-300 leading-relaxed">
                  If you have questions about this Disclaimer, please contact us at{" "}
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
