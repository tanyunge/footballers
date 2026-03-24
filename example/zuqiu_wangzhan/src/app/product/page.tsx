import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionHeader, SectionContainer, Card, CTABlock, Breadcrumb } from "@/components/ui";
import { Smartphone, Zap, Globe, BarChart3, Shield, RefreshCw, CheckCircle, ArrowRight } from "lucide-react";
import { productFeatures, useCases, integrationOptions, images, siteConfig } from "@/lib/content";

const featureIcons = [Zap, Globe, Smartphone, RefreshCw, BarChart3, Shield];

export const metadata: Metadata = {
  title: "Product",
  description: "Learn about our product app that powers our commercial capabilities and partnership opportunities.",
};

export default function ProductPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-transparent" />
          <img
            src={images.product}
            alt="Mobile app"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="container-custom relative z-10">
            <Breadcrumb items={[{ label: "Product" }]} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-8">
              <div>
                <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-6">
                  Product
                </span>
                <h1 className="text-h1 text-white mb-6">
                  Our product-backed execution layer
                </h1>
                <p className="text-xl text-dark-300 leading-relaxed mb-8">
                  We don't just offer services—we have a real product that enables 
                  scalable, measurable campaign execution and audience engagement.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="#features" className="btn-primary text-center">
                    Explore Features
                  </a>
                  <a href="/contact" className="btn-secondary text-center">
                    Discuss Integration
                  </a>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700 rounded-3xl p-12 aspect-square flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center mx-auto mb-8">
                      <span className="text-white font-bold text-4xl">FV</span>
                    </div>
                    <h2 className="text-white font-semibold text-2xl mb-2">Football Vertical App</h2>
                    <p className="text-dark-400">Powering audience engagement</p>
                  </div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent-500/10 rounded-full blur-3xl" />
                <div className="absolute -top-6 -left-6 w-40 h-40 bg-primary-500/10 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </section>

        <Section id="features">
          <SectionContainer>
            <SectionHeader
              title="Key features"
              subtitle="What makes our product valuable for partners and audiences"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {productFeatures.map((feature, index) => {
                const IconComponent = featureIcons[index] || Zap;
                return (
                  <Card key={index}>
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mb-4">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-dark-400 text-sm leading-relaxed">{feature.description}</p>
                  </Card>
                );
              })}
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <SectionHeader
              title="Why it matters for partnerships"
              subtitle="Our product is the foundation of our commercial capabilities"
            />
            <div className="bg-dark-900/50 border border-dark-700/50 rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-white font-semibold text-xl mb-4">Real Infrastructure, Real Results</h3>
                  <p className="text-dark-300 leading-relaxed mb-6">
                    Unlike agencies that rely solely on third-party platforms, we have our own 
                    product infrastructure. This means better control, more accurate measurement, 
                    and deeper integration capabilities for partners.
                  </p>
                  <div className="space-y-3">
                    {["Direct audience relationship", "First-party data capabilities", "Custom integration options", "Transparent reporting"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-dark-300">
                        <CheckCircle className="w-5 h-5 text-accent-500" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-xl mb-4">Integration Options</h3>
                  <div className="space-y-4">
                    {integrationOptions.map((option, index) => (
                      <div key={index} className="bg-dark-800/50 rounded-xl p-4">
                        <h4 className="text-white font-medium mb-1">{option.option}</h4>
                        <p className="text-dark-400 text-sm">{option.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <SectionHeader
              title="Use cases for partners"
              subtitle="How brands and apps can work with our product"
            />
            <div className="space-y-8">
              {useCases.map((useCase, index) => (
                <Card key={index} className="p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                      <h3 className="text-xl font-semibold text-white mb-3">{useCase.title}</h3>
                      <p className="text-dark-300 leading-relaxed">{useCase.description}</p>
                    </div>
                    <div>
                      <h4 className="text-dark-500 text-sm mb-3">Key Benefits</h4>
                      <ul className="space-y-2">
                        {useCase.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-center gap-2 text-dark-300">
                            <div className="w-1.5 h-1.5 bg-accent-500 rounded-full" />
                            <span className="text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <CTABlock
              title="Interested in product integration?"
              subtitle="Let's discuss how our product can support your football marketing objectives."
              primaryButton={{ text: "Contact Us", href: "/contact" }}
              secondaryButton={{ text: "View Solutions", href: "/solutions" }}
              variant="accent"
            />
          </SectionContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
