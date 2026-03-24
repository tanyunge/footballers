import { Section, SectionHeader, SectionContainer, StatsGrid } from "@/components/ui";

const stats = [
  { value: "5B+", label: "Global Football Fans" },
  { value: "4", label: "Year World Cup Cycle" },
  { value: "200+", label: "Countries with Football Interest" },
  { value: "#1", label: "Most Watched Sport Globally" },
];

export function WhyFootballSection() {
  return (
    <Section dark>
      <SectionContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              badge="Why Football"
              title="The world's most powerful commercial sport"
              align="left"
            />
            <div className="space-y-6 text-dark-300">
              <p className="text-lg leading-relaxed">
                Football isn't just a sport—it's a global attention economy. With over 5 billion 
                fans worldwide, football represents one of the most concentrated audience opportunities 
                for brands and apps.
              </p>
              <p className="leading-relaxed">
                The World Cup cycle creates predictable, high-intent attention windows. Major 
                tournaments, league seasons, and continental competitions offer recurring 
                opportunities for strategic brand activation.
              </p>
              <p className="leading-relaxed">
                Football audiences are mobile-first, digitally engaged, and commercially valuable. 
                They represent a demographic that advertisers actively seek—but reaching them 
                effectively requires vertical expertise.
              </p>
            </div>
          </div>
          <div className="bg-dark-900/50 border border-dark-700/50 rounded-3xl p-8">
            <StatsGrid stats={stats} columns={2} />
          </div>
        </div>
      </SectionContainer>
    </Section>
  );
}
