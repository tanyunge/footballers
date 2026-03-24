import { Section, SectionHeader, SectionContainer, Card } from "@/components/ui";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  {
    client: "Global Sports App",
    sector: "App Growth",
    challenge: "User acquisition during World Cup cycle",
    solution: "Event-driven campaign strategy with contextual targeting",
    outcome: "3x increase in app installs during tournament period",
  },
  {
    client: "European Brand",
    sector: "Brand Awareness",
    challenge: "Reaching football audiences across multiple markets",
    solution: "Multi-market campaign packaging with localized messaging",
    outcome: "40% increase in brand recall in target demographics",
  },
  {
    client: "Betting-Adjacent Service",
    sector: "Strategic Partnership",
    challenge: "Building credibility in football vertical",
    solution: "Content partnership and audience development program",
    outcome: "Established presence in 5 new markets",
  },
];

export function CaseStudiesPreviewSection() {
  return (
    <Section dark>
      <SectionContainer>
        <SectionHeader
          badge="Case Studies"
          title="Proven results in football marketing"
          subtitle="Real engagements with measurable outcomes"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <Link key={index} href="/case-studies">
              <Card className="h-full group">
                <div className="mb-4">
                  <span className="text-accent-400 text-sm font-medium">{study.sector}</span>
                  <h3 className="text-white font-semibold text-lg mt-1">{study.client}</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-dark-500">Challenge:</span>
                    <p className="text-dark-300">{study.challenge}</p>
                  </div>
                  <div>
                    <span className="text-dark-500">Outcome:</span>
                    <p className="text-accent-400">{study.outcome}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-accent-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Read More <ArrowRight className="w-4 h-4" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium transition-colors"
          >
            View All Case Studies
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </SectionContainer>
    </Section>
  );
}
