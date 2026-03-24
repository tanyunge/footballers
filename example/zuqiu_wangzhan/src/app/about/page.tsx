import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionHeader, SectionContainer, Card, CTABlock, Breadcrumb } from "@/components/ui";
import { Target, Eye, Heart, Users, Globe, TrendingUp } from "lucide-react";
import { images } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about our company, our mission, and why we focus on the football vertical.",
};

const values = [
  {
    icon: <Target className="w-6 h-6" />,
    title: "Vertical Expertise",
    description: "We don't chase every trend. We go deep in football, understanding its rhythms, audiences, and commercial dynamics.",
  },
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Commercial Clarity",
    description: "Every engagement starts with business objectives. We build campaigns that drive measurable outcomes.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Authentic Engagement",
    description: "We respect football culture. Our campaigns connect with audiences genuinely, not exploitatively.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Partnership Mindset",
    description: "We work with clients, not just for them. Long-term relationships drive better outcomes for everyone.",
  },
];

const timeline = [
  { year: "2020", event: "Founded with focus on sports vertical marketing" },
  { year: "2021", event: "Launched first product app for football audiences" },
  { year: "2022", event: "Expanded to World Cup campaign services" },
  { year: "2023", event: "Partnered with major brands across 10+ markets" },
  { year: "2024", event: "Preparing for World Cup 2026 cycle activation" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16">
          <div className="container-custom">
            <Breadcrumb items={[{ label: "About" }]} />
            <div className="max-w-3xl mt-8">
              <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-6">
                About Us
              </span>
              <h1 className="text-h1 text-white mb-6">
                Building a focused business around football
              </h1>
              <p className="text-xl text-dark-300 leading-relaxed">
                We are a specialized team building a business presence around one of the 
                world's most commercially powerful sports verticals: football.
              </p>
            </div>
          </div>
        </section>

        <Section>
          <SectionContainer>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-h2 text-white mb-6">Our Story</h2>
                <div className="space-y-4 text-dark-300 leading-relaxed">
                  <p>
                    Football has always been more than a game. It's a global language, a 
                    cultural phenomenon, and a massive commercial opportunity. We saw that 
                    brands and apps were struggling to navigate this space effectively.
                  </p>
                  <p>
                    Generalist agencies didn't understand the vertical. Sports-focused 
                    companies were too consumer-oriented. There was a gap for a B2B partner 
                    that truly understood football from a commercial perspective.
                  </p>
                  <p>
                    That's why we built Football Vertical Business. We combine deep category 
                    knowledge with commercial execution capability, helping brands and apps 
                    connect with football audiences in meaningful, measurable ways.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src={images.about}
                  alt="Football stadium"
                  className="w-full h-auto rounded-2xl"
                />
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent-500/10 rounded-full blur-3xl" />
              </div>
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <SectionHeader
              title="What We Believe"
              subtitle="The principles that guide our work"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => (
                <Card key={index}>
                  <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-dark-400 text-sm leading-relaxed">{value.description}</p>
                </Card>
              ))}
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-dark-900/50 border border-dark-700/50 rounded-2xl p-6 text-center">
                    <Globe className="w-8 h-8 text-accent-500 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white mb-1">200+</div>
                    <div className="text-dark-400 text-sm">Markets Covered</div>
                  </div>
                  <div className="bg-dark-900/50 border border-dark-700/50 rounded-2xl p-6 text-center">
                    <Users className="w-8 h-8 text-accent-500 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white mb-1">50+</div>
                    <div className="text-dark-400 text-sm">Brand Partners</div>
                  </div>
                  <div className="bg-dark-900/50 border border-dark-700/50 rounded-2xl p-6 text-center">
                    <TrendingUp className="w-8 h-8 text-accent-500 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white mb-1">100+</div>
                    <div className="text-dark-400 text-sm">Campaigns Executed</div>
                  </div>
                  <div className="bg-dark-900/50 border border-dark-700/50 rounded-2xl p-6 text-center">
                    <Target className="w-8 h-8 text-accent-500 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white mb-1">5B+</div>
                    <div className="text-dark-400 text-sm">Audience Reach</div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-h2 text-white mb-6">Why We Focus on Football</h2>
                <div className="space-y-4 text-dark-300 leading-relaxed">
                  <p>
                    Football is the world's most popular sport with over 5 billion fans 
                    globally. It transcends borders, languages, and cultures. This creates 
                    unique commercial opportunities for brands and apps.
                  </p>
                  <p>
                    The World Cup cycle, continental tournaments, and league seasons create 
                    predictable attention windows. Audiences are highly engaged, mobile-first, 
                    and commercially valuable.
                  </p>
                  <p>
                    We believe that specialized expertise in this vertical creates better 
                    outcomes than generalist approaches. That's why we've built our entire 
                    business around understanding and activating in the football space.
                  </p>
                </div>
              </div>
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <div className="max-w-3xl mx-auto">
              <h2 className="text-h2 text-white text-center mb-12">Our Journey</h2>
              <div className="relative">
                <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-dark-700" />
                <div className="space-y-8">
                  {timeline.map((item, index) => (
                    <div key={index} className={`relative flex items-center gap-6 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                      <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} hidden md:block`}>
                        <div className="bg-dark-900/50 border border-dark-700/50 rounded-xl p-4 inline-block">
                          <p className="text-dark-300">{item.event}</p>
                        </div>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center text-white font-bold text-sm z-10 flex-shrink-0">
                        {item.year.slice(-2)}
                      </div>
                      <div className="flex-1 md:hidden">
                        <div className="bg-dark-900/50 border border-dark-700/50 rounded-xl p-4">
                          <div className="text-accent-400 font-semibold mb-1">{item.year}</div>
                          <p className="text-dark-300">{item.event}</p>
                        </div>
                      </div>
                      <div className={`flex-1 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} hidden md:block`}>
                        <div className="text-accent-400 font-semibold">{item.year}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <CTABlock
              title="Want to learn more about working with us?"
              subtitle="We'd love to discuss how we can support your football marketing goals."
              primaryButton={{ text: "Contact Us", href: "/contact" }}
              secondaryButton={{ text: "View Solutions", href: "/solutions" }}
            />
          </SectionContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
