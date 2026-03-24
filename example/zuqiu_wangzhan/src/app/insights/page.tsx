"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Section, SectionContainer, Card, CTABlock, Breadcrumb } from "@/components/ui";
import { Calendar, ArrowRight } from "lucide-react";
import { insights } from "@/lib/content";

const categories = [
  "All",
  "World Cup Marketing",
  "Audience Strategy",
  "App Growth",
  "Brand Strategy",
  "Market Trends",
];

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredInsights = selectedCategory === "All"
    ? insights
    : insights.filter((i) => i.category === selectedCategory);

  const featuredInsights = filteredInsights.filter((i) => i.featured);
  const regularInsights = filteredInsights.filter((i) => !i.featured);

  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16">
          <div className="container-custom">
            <Breadcrumb items={[{ label: "Insights" }]} />
            <div className="max-w-3xl mt-8">
              <span className="inline-block px-4 py-1.5 bg-accent-500/10 text-accent-400 text-sm font-medium rounded-full mb-6">
                Insights
              </span>
              <h1 className="text-h1 text-white mb-6">
                Thought leadership in football marketing
              </h1>
              <p className="text-xl text-dark-300 leading-relaxed">
                Strategic perspectives on football audience engagement, campaign execution, 
                and market opportunities.
              </p>
            </div>
          </div>
        </section>

        <Section>
          <SectionContainer>
            <div className="flex flex-wrap gap-2 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-accent-500 text-white"
                      : "bg-dark-800 text-dark-300 hover:text-white hover:bg-dark-700"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {featuredInsights.length > 0 && (
              <div className="mb-16">
                <h2 className="text-white font-semibold text-xl mb-6">Featured</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredInsights.map((insight) => (
                    <Card key={insight.slug} className="group p-0 overflow-hidden">
                      {insight.image && (
                        <div className="relative h-48 overflow-hidden bg-dark-800">
                          <img
                            src={insight.image}
                            alt={insight.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
                        </div>
                      )}
                      <div className="p-8">
                        <div className="flex items-center gap-3 text-dark-500 text-sm mb-4">
                          <Calendar className="w-4 h-4" />
                          <span>{insight.date}</span>
                          <span>·</span>
                          <span>{insight.readTime}</span>
                        </div>
                        <span className="inline-block px-3 py-1 bg-accent-500/10 text-accent-400 text-xs font-medium rounded-full mb-3">
                          {insight.category}
                        </span>
                        <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-accent-400 transition-colors">
                          {insight.title}
                        </h3>
                        <p className="text-dark-400 leading-relaxed mb-4">{insight.excerpt}</p>
                        <div className="flex items-center gap-1 text-accent-500 text-sm font-medium">
                          Read Article <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h2 className="text-white font-semibold text-xl mb-6">
                {featuredInsights.length > 0 ? "All Articles" : "Articles"}
              </h2>
              {regularInsights.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {regularInsights.map((insight) => (
                    <Card key={insight.slug} className="group p-0 overflow-hidden">
                      {insight.image && (
                        <div className="relative h-40 overflow-hidden bg-dark-800">
                          <img
                            src={insight.image}
                            alt={insight.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-dark-500 text-sm mb-3">
                          <Calendar className="w-4 h-4" />
                          <span>{insight.date}</span>
                        </div>
                        <span className="inline-block px-2 py-0.5 bg-accent-500/10 text-accent-400 text-xs font-medium rounded-full mb-3">
                          {insight.category}
                        </span>
                        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent-400 transition-colors">
                          {insight.title}
                        </h3>
                        <p className="text-dark-400 text-sm leading-relaxed mb-4">{insight.excerpt}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-dark-500 text-xs">{insight.readTime}</span>
                          <div className="flex items-center gap-1 text-accent-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                            Read <ArrowRight className="w-3 h-3" />
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-dark-400">No articles found in this category.</p>
                </div>
              )}
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <CTABlock
              title="Want more insights?"
              subtitle="Subscribe to our newsletter for the latest in football marketing strategy."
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
