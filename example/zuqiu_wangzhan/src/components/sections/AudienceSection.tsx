import { Section, SectionHeader, SectionContainer, Card } from "@/components/ui";
import { Globe, Smartphone, Users, TrendingUp } from "lucide-react";

const audienceSegments = [
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Global Football Enthusiasts",
    description: "Passionate fans across 200+ countries with high engagement during tournaments.",
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile-First Users",
    description: "Digitally native audiences consuming football content on mobile devices.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Event-Driven Audiences",
    description: "High-intent users during World Cup, continental tournaments, and league peaks.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "App-Oriented Consumers",
    description: "Users actively seeking sports apps, betting-adjacent services, and entertainment.",
  },
];

export function AudienceSection() {
  return (
    <Section dark>
      <SectionContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {audienceSegments.map((segment, index) => (
                <Card key={index} className="p-5">
                  <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-500 mb-3">
                    {segment.icon}
                  </div>
                  <h4 className="text-white font-semibold mb-1">{segment.title}</h4>
                  <p className="text-dark-400 text-sm">{segment.description}</p>
                </Card>
              ))}
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeader
              badge="Audience"
              title="Reach football audiences that matter"
              subtitle="High-value, high-intent audiences across global markets"
              align="left"
            />
            <p className="text-dark-300 leading-relaxed">
              Football audiences represent a commercially valuable demographic. They're 
              mobile-first, digitally engaged, and actively seeking content, apps, and 
              services related to their passion. We help you reach them at the right 
              moment with the right message.
            </p>
          </div>
        </div>
      </SectionContainer>
    </Section>
  );
}
