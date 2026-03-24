import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionHeader, SectionContainer, Card, CTABlock, Breadcrumb } from "@/components/ui";
import { Globe, Smartphone, Users, TrendingUp, MapPin, Activity } from "lucide-react";
import { audienceSegments, behavioralPatterns, marketRelevance, images } from "@/lib/content";

const segmentIcons = [Globe, Smartphone, Users, TrendingUp];

export const metadata: Metadata = {
  title: "Audience",
  description: "Understand the football audiences we help you reach and why they matter for your business.",
};

export default function AudiencePage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-transparent" />
          <img
            src={images.crowd}
            alt="Football crowd"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="container-custom relative z-10">
            <Breadcrumb items={[{ label: "Audience" }]} />
            <div className="max-w-3xl mt-8">
              <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-6">
                Audience
              </span>
              <h1 className="text-h1 text-white mb-6">
                Reach football audiences that matter
              </h1>
              <p className="text-xl text-dark-300 leading-relaxed">
                Understanding who we reach and why they're valuable is essential for 
                effective campaign planning. Here's what makes football audiences unique.
              </p>
            </div>
          </div>
        </section>

        <Section>
          <SectionContainer>
            <SectionHeader
              title="Audience segments"
              subtitle="The different types of football audiences we help you connect with"
            />
            <div className="space-y-8">
              {audienceSegments.map((segment, index) => {
                const IconComponent = segmentIcons[index];
                return (
                  <Card key={index} className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-1">
                        <div className="w-14 h-14 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mb-4">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2">{segment.title}</h3>
                        <p className="text-dark-400">{segment.description}</p>
                      </div>
                      <div className="lg:col-span-1">
                        <h4 className="text-dark-500 text-sm mb-3">Characteristics</h4>
                        <ul className="space-y-2">
                          {segment.characteristics.map((char, i) => (
                            <li key={i} className="flex items-center gap-2 text-dark-300">
                              <Activity className="w-4 h-4 text-accent-500" />
                              <span className="text-sm">{char}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="lg:col-span-1">
                        <h4 className="text-dark-500 text-sm mb-3">Commercial Value</h4>
                        <div className="bg-accent-500/10 border border-accent-500/20 rounded-xl p-4">
                          <p className="text-accent-400">{segment.value}</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <SectionHeader
              title="Behavioral patterns"
              subtitle="How football audiences engage and what it means for campaigns"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {behavioralPatterns.map((item, index) => (
                <Card key={index} className="p-6">
                  <h3 className="text-white font-semibold mb-2">{item.pattern}</h3>
                  <p className="text-dark-400 text-sm">{item.description}</p>
                </Card>
              ))}
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <SectionHeader
              title="Market relevance"
              subtitle="Regional dynamics that shape audience value"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {marketRelevance.map((market, index) => (
                <Card key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-500 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">{market.region}</h3>
                    <p className="text-dark-400 text-sm mb-2">{market.description}</p>
                    <span className="text-accent-400 text-sm font-medium">{market.highlight}</span>
                  </div>
                </Card>
              ))}
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <div className="bg-dark-900/50 border border-dark-700/50 rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl font-bold text-white mb-6">Why advertisers care about football audiences</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4 text-dark-300">
                  <p>
                    Football audiences represent one of the most commercially valuable 
                    demographics in global marketing. They're not just passive viewers—they're 
                    active consumers who make purchasing decisions.
                  </p>
                  <p>
                    The key is reaching them in the right context, with the right message, 
                    at the right time. That's where vertical expertise makes the difference.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent-500 rounded-full" />
                    <span className="text-dark-300">High engagement rates during events</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent-500 rounded-full" />
                    <span className="text-dark-300">Mobile-first, digitally savvy</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent-500 rounded-full" />
                    <span className="text-dark-300">Predictable attention windows</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent-500 rounded-full" />
                    <span className="text-dark-300">Cross-market reach potential</span>
                  </div>
                </div>
              </div>
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <CTABlock
              title="Ready to reach football audiences?"
              subtitle="Let's discuss how to connect your brand with the right segments."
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
