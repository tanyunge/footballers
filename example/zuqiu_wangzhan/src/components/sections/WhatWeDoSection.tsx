import { Section, SectionHeader, SectionContainer, Card } from "@/components/ui";
import { Target, TrendingUp, Users, Zap } from "lucide-react";

const features = [
  {
    icon: <Target className="w-6 h-6" />,
    title: "Football Vertical Marketing",
    description: "Deep expertise in football audience dynamics, event cycles, and seasonal engagement patterns.",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "App Growth Support",
    description: "Strategic user acquisition and growth solutions tailored for sports and entertainment apps.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Seasonal Campaign Strategy",
    description: "World Cup, continental tournaments, and league cycles—planned and executed with precision.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Brand Partnership Packaging",
    description: "Custom activation packages that connect brands with football audiences at scale.",
  },
];

export function WhatWeDoSection() {
  return (
    <Section>
      <SectionContainer>
        <SectionHeader
          badge="What We Do"
          title="End-to-end football marketing solutions"
          subtitle="From strategy to execution, we help brands and apps navigate the football vertical with commercial clarity."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group">
              <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 mb-4 group-hover:bg-accent-500/20 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </SectionContainer>
    </Section>
  );
}
