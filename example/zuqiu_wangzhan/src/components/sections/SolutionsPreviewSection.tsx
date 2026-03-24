import { Section, SectionHeader, SectionContainer, Card } from "@/components/ui";
import Link from "next/link";
import { ArrowRight, Megaphone, Smartphone, BarChart3, Handshake } from "lucide-react";

const solutions = [
  {
    icon: <Megaphone className="w-6 h-6" />,
    title: "Brand Awareness",
    description: "Campaign packaging for football-related attention windows with vertical-aligned brand presence.",
    href: "/solutions#brand-awareness",
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "App Growth",
    description: "App exposure strategy, audience acquisition support, and football-event contextual marketing.",
    href: "/solutions#app-growth",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Performance Marketing",
    description: "Structured acquisition support with trackable campaign frameworks and goal-oriented optimization.",
    href: "/solutions#performance",
  },
  {
    icon: <Handshake className="w-6 h-6" />,
    title: "Strategic Partnerships",
    description: "Co-branded campaigns, seasonal football activation packages, and custom collaboration structures.",
    href: "/solutions#partnerships",
  },
];

export function SolutionsPreviewSection() {
  return (
    <Section>
      <SectionContainer>
        <SectionHeader
          badge="Solutions"
          title="Commercial solutions for football-context marketing"
          subtitle="From brand visibility to app growth and strategic partnerships, our solutions are designed with commercial clarity."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <Link key={index} href={solution.href}>
              <Card className="h-full group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center text-accent-500 flex-shrink-0 group-hover:bg-accent-500/20 transition-colors">
                    {solution.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                      {solution.title}
                      <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </h3>
                    <p className="text-dark-400 text-sm leading-relaxed">{solution.description}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </SectionContainer>
    </Section>
  );
}
