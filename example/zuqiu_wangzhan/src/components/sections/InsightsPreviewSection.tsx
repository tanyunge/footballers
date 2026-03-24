import { Section, SectionHeader, SectionContainer, Card } from "@/components/ui";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

const insights = [
  {
    title: "World Cup 2026: Marketing Opportunities for Brands",
    category: "World Cup Marketing",
    date: "March 2024",
    excerpt: "How brands can prepare for the biggest football event in North American history.",
  },
  {
    title: "Understanding Football Audience Behavior During Tournaments",
    category: "Audience Strategy",
    date: "February 2024",
    excerpt: "Deep dive into engagement patterns and commercial opportunities during major tournaments.",
  },
  {
    title: "App Growth Strategies for Sports Verticals",
    category: "App Growth",
    date: "January 2024",
    excerpt: "Best practices for user acquisition and retention in sports-related applications.",
  },
];

export function InsightsPreviewSection() {
  return (
    <Section>
      <SectionContainer>
        <SectionHeader
          badge="Insights"
          title="Thought leadership in football marketing"
          subtitle="Strategic perspectives on football audience engagement and campaign execution"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insights.map((insight, index) => (
            <Link key={index} href="/insights">
              <Card className="h-full group">
                <div className="flex items-center gap-2 text-dark-500 text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{insight.date}</span>
                </div>
                <span className="text-accent-400 text-sm font-medium">{insight.category}</span>
                <h3 className="text-white font-semibold text-lg mt-2 mb-3 group-hover:text-accent-400 transition-colors">
                  {insight.title}
                </h3>
                <p className="text-dark-400 text-sm leading-relaxed">{insight.excerpt}</p>
                <div className="mt-4 flex items-center gap-1 text-accent-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Read Article <ArrowRight className="w-4 h-4" />
                </div>
              </Card>
            </Link>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium transition-colors"
          >
            View All Insights
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </SectionContainer>
    </Section>
  );
}
