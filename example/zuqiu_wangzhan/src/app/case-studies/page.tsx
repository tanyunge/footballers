import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionHeader, SectionContainer, Card, CTABlock, Breadcrumb } from "@/components/ui";
import { ArrowRight, TrendingUp, Target, Users } from "lucide-react";
import { caseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Real engagements with measurable outcomes in football marketing.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16">
          <div className="container-custom">
            <Breadcrumb items={[{ label: "Case Studies" }]} />
            <div className="max-w-3xl mt-8">
              <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-6">
                Case Studies
              </span>
              <h1 className="text-h1 text-white mb-6">
                Proven results in football marketing
              </h1>
              <p className="text-xl text-dark-300 leading-relaxed">
                Real engagements with measurable outcomes. See how we've helped brands 
                and apps succeed in the football vertical.
              </p>
            </div>
          </div>
        </section>

        <Section>
          <SectionContainer>
            <div className="space-y-16">
              {caseStudies.map((study, index) => (
                <div key={study.id} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2">
                    <Card className="h-full p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <span className="px-3 py-1 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full">
                          {study.sector}
                        </span>
                      </div>
                      <h2 className="text-2xl font-semibold text-white mb-2">{study.client}</h2>
                      <p className="text-accent-400 mb-6">{study.objective}</p>
                      
                      {study.image && (
                        <img
                          src={study.image}
                          alt={study.client}
                          className="w-full h-48 object-cover rounded-xl mb-6"
                        />
                      )}
                      
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-dark-500 text-sm mb-2">Challenge</h3>
                          <p className="text-dark-300">{study.challenge}</p>
                        </div>
                        <div>
                          <h3 className="text-dark-500 text-sm mb-2">Solution</h3>
                          <p className="text-dark-300">{study.solution}</p>
                        </div>
                        <div>
                          <h3 className="text-dark-500 text-sm mb-2">Outcome</h3>
                          <p className="text-accent-400 font-medium">{study.outcome}</p>
                          <ul className="mt-3 space-y-2">
                            {study.outcomeDetails.map((detail, i) => (
                              <li key={i} className="flex items-center gap-2 text-dark-300 text-sm">
                                <ArrowRight className="w-4 h-4 text-accent-500" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Card>
                  </div>
                  <div>
                    <Card className="p-6 sticky top-24">
                      <h3 className="text-white font-semibold mb-4">Key Metrics</h3>
                      <div className="space-y-4">
                        {Object.entries(study.metrics).map(([key, value], i) => (
                          <div key={i} className="flex items-center justify-between py-3 border-b border-dark-700 last:border-0">
                            <span className="text-dark-400 capitalize">{key}</span>
                            <span className="text-accent-400 font-semibold text-lg">{value}</span>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-14 h-14 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mx-auto mb-4">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">100+</div>
                <div className="text-dark-400">Campaigns Executed</div>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mx-auto mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">50+</div>
                <div className="text-dark-400">Brand Partners</div>
              </div>
              <div className="text-center">
                <div className="w-14 h-14 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mx-auto mb-4">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">30+</div>
                <div className="text-dark-400">Markets Activated</div>
              </div>
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <CTABlock
              title="Want results like these?"
              subtitle="Let's discuss how we can help you achieve your football marketing objectives."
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
