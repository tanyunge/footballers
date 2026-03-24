import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionHeader, SectionContainer, Card, StatsGrid, CTABlock, Breadcrumb } from "@/components/ui";
import { Globe, Calendar, TrendingUp, Users, Target, Zap } from "lucide-react";
import { footballStats, eventCycles, opportunities, images } from "@/lib/content";

const opportunityIcons = [Target, TrendingUp, Users, Zap];

export const metadata: Metadata = {
  title: "Football Vertical",
  description: "Why football is the world's most powerful commercial sport and how we help brands navigate it.",
};

export default function FootballVerticalPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 to-transparent" />
          <img
            src={images.stadium}
            alt="Football stadium"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="container-custom relative z-10">
            <Breadcrumb items={[{ label: "Football Vertical" }]} />
            <div className="max-w-3xl mt-8">
              <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-6">
                Football Vertical
              </span>
              <h1 className="text-h1 text-white mb-6">
                The world's most powerful commercial sport
              </h1>
              <p className="text-xl text-dark-300 leading-relaxed">
                Football isn't just a sport—it's a global attention economy. Understanding 
                its dynamics is essential for any brand or app seeking to connect with 
                audiences at scale.
              </p>
            </div>
          </div>
        </section>

        <Section>
          <SectionContainer>
            <div className="bg-dark-900/50 border border-dark-700/50 rounded-3xl p-8 md:p-12">
              <StatsGrid stats={footballStats} />
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <SectionHeader
              title="Why football matters globally"
              subtitle="A truly global phenomenon with local relevance"
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-dark-300 leading-relaxed">
                <p>
                  Football is the only truly global sport. From the favelas of Brazil to 
                  the stadiums of Europe, from the streets of Africa to the pitches of Asia, 
                  football unites billions of people across every continent.
                </p>
                <p>
                  This global reach creates unique commercial opportunities. Brands can 
                  access audiences in virtually any market through a single vertical. Apps 
                  can acquire users across multiple regions with consistent messaging.
                </p>
                <p>
                  Unlike niche sports or regional phenomena, football offers scale without 
                  sacrificing engagement. Fans are passionate, loyal, and highly active 
                  consumers of content, products, and services.
                </p>
              </div>
              <div className="bg-dark-900/50 border border-dark-700/50 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-6 h-6 text-accent-500" />
                  <h3 className="text-white font-semibold">Global Reach</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-400">Europe</span>
                    <span className="text-white">1.2B+ fans</span>
                  </div>
                  <div className="w-full bg-dark-800 rounded-full h-2">
                    <div className="bg-accent-500 h-2 rounded-full" style={{ width: "85%" }} />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-400">Asia Pacific</span>
                    <span className="text-white">1.5B+ fans</span>
                  </div>
                  <div className="w-full bg-dark-800 rounded-full h-2">
                    <div className="bg-accent-500 h-2 rounded-full" style={{ width: "95%" }} />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-400">Americas</span>
                    <span className="text-white">800M+ fans</span>
                  </div>
                  <div className="w-full bg-dark-800 rounded-full h-2">
                    <div className="bg-accent-500 h-2 rounded-full" style={{ width: "65%" }} />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-dark-400">Africa & Middle East</span>
                    <span className="text-white">1B+ fans</span>
                  </div>
                  <div className="w-full bg-dark-800 rounded-full h-2">
                    <div className="bg-accent-500 h-2 rounded-full" style={{ width: "75%" }} />
                  </div>
                </div>
              </div>
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <SectionHeader
              title="Event cycles that drive attention"
              subtitle="Predictable windows of high-intent audience engagement"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {eventCycles.map((event, index) => (
                <Card key={index}>
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar className="w-5 h-5 text-accent-500" />
                    <span className="text-dark-400 text-sm">{event.frequency}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{event.event}</h3>
                  <div className="text-accent-400 text-sm mb-3">{event.audience}</div>
                  <p className="text-dark-400 text-sm">{event.opportunity}</p>
                </Card>
              ))}
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <SectionHeader
              title="Opportunities for brands and apps"
              subtitle="Why a specialized partner matters"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {opportunities.map((opp, index) => {
                const IconComponent = opportunityIcons[index];
                return (
                  <Card key={index}>
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mb-4">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{opp.title}</h3>
                    <p className="text-dark-400 text-sm leading-relaxed">{opp.description}</p>
                  </Card>
                );
              })}
            </div>
            <div className="bg-dark-900/50 border border-dark-700/50 rounded-2xl p-8">
              <h3 className="text-white font-semibold text-xl mb-4">Why a specialized vertical partner?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-dark-300">
                <div>
                  <p className="mb-4">
                    Generalist agencies often lack the deep understanding of football's 
                    rhythms, audience behaviors, and commercial dynamics. They may treat 
                    it like any other vertical, missing critical nuances.
                  </p>
                </div>
                <div>
                  <p className="mb-4">
                    A specialized partner brings category expertise, established relationships, 
                    and proven playbooks. We understand when to activate, how to message, 
                    and where to reach the right audiences.
                  </p>
                </div>
              </div>
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <CTABlock
              title="Ready to activate in the football vertical?"
              subtitle="Let's discuss how we can help you reach football audiences effectively."
              primaryButton={{ text: "Explore Solutions", href: "/solutions" }}
              secondaryButton={{ text: "Contact Us", href: "/contact" }}
              variant="accent"
            />
          </SectionContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
