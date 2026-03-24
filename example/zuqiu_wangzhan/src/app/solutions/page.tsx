import { Metadata } from "next";
import { Header, Footer } from "@/components/layout";
import { Section, SectionHeader, SectionContainer, Card, CTABlock, Breadcrumb } from "@/components/ui";
import { Megaphone, Smartphone, BarChart3, Handshake, ArrowRight, CheckCircle, Sparkles } from "lucide-react";
import { solutions, process, images } from "@/lib/content";

const solutionIcons = {
  "brand-awareness": Megaphone,
  "app-growth": Smartphone,
  "performance": BarChart3,
  "partnerships": Handshake,
};

const solutionColors = {
  "brand-awareness": {
    gradient: "from-orange-500 to-rose-500",
    bg: "bg-orange-500/10",
    text: "text-orange-400",
    border: "border-orange-500/20",
    glow: "bg-orange-500/20",
  },
  "app-growth": {
    gradient: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/20",
    glow: "bg-emerald-500/20",
  },
  "performance": {
    gradient: "from-violet-500 to-purple-500",
    bg: "bg-violet-500/10",
    text: "text-violet-400",
    border: "border-violet-500/20",
    glow: "bg-violet-500/20",
  },
  "partnerships": {
    gradient: "from-blue-500 to-cyan-500",
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/20",
    glow: "bg-blue-500/20",
  },
};

const solutionImages = {
  "brand-awareness": "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80",
  "app-growth": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
  "performance": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  "partnerships": "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&q=80",
};

export const metadata: Metadata = {
  title: "Solutions",
  description: "Commercial solutions for football-context marketing including brand awareness, app growth, performance marketing, and strategic partnerships.",
};

export default function SolutionsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-16 relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={images.hero}
              alt="Football"
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-950/95 to-dark-950" />
          </div>
          <div className="absolute top-20 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
          
          <div className="container-custom relative z-10">
            <Breadcrumb items={[{ label: "Solutions" }]} />
            <div className="max-w-3xl mt-8">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-accent-500/10 to-primary-500/10 border border-accent-500/20 text-accent-400 text-sm font-medium rounded-full mb-6">
                <Sparkles className="w-4 h-4" />
                Solutions
              </span>
              <h1 className="text-h1 text-white mb-6">
                Commercial solutions for{" "}
                <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
                  football marketing
                </span>
              </h1>
              <p className="text-xl text-dark-300 leading-relaxed">
                From brand visibility to app growth and strategic partnerships, our solutions 
                are designed for football-context marketing with commercial clarity.
              </p>
            </div>
          </div>
        </section>

        <Section>
          <SectionContainer>
            <div className="space-y-24">
              {solutions.map((solution, index) => {
                const IconComponent = solutionIcons[solution.id as keyof typeof solutionIcons] || Megaphone;
                const colors = solutionColors[solution.id as keyof typeof solutionColors] || solutionColors["brand-awareness"];
                const solutionImage = solutionImages[solution.id as keyof typeof solutionImages];
                
                return (
                  <div
                    key={solution.id}
                    id={solution.id}
                    className="relative"
                  >
                    <div className={`absolute -top-8 ${index % 2 === 0 ? 'left-0' : 'right-0'} w-72 h-72 ${colors.glow} rounded-full blur-3xl opacity-50`} />
                    
                    <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative`}>
                      <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                        <div className={`w-16 h-16 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center ${colors.text} mb-6`}>
                          <IconComponent className="w-7 h-7" />
                        </div>
                        <h2 className="text-h2 text-white mb-4">{solution.title}</h2>
                        <p className="text-dark-300 leading-relaxed mb-6 text-lg">{solution.description}</p>
                        <div className={`${colors.bg} border ${colors.border} rounded-xl p-5 mb-6`}>
                          <span className="text-dark-400 text-sm">Ideal for:</span>
                          <p className={`${colors.text} font-medium mt-1`}>{solution.idealClient}</p>
                        </div>
                        
                        <div className="flex flex-wrap gap-2">
                          {solution.includes.slice(0, 3).map((item, i) => (
                            <span
                              key={i}
                              className={`px-3 py-1.5 ${colors.bg} ${colors.text} text-sm rounded-full border ${colors.border}`}
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                        <div className="relative group">
                          <div className={`absolute -inset-1 bg-gradient-to-r ${colors.gradient} rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity blur-lg`} />
                          <Card className="relative overflow-hidden">
                            {solutionImage && (
                              <div className="relative h-48 overflow-hidden">
                                <img
                                  src={solutionImage}
                                  alt={solution.title}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent`} />
                                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r ${colors.gradient} text-white text-sm font-medium`}>
                                  {solution.title}
                                </div>
                              </div>
                            )}
                            <div className="p-6">
                              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                                <CheckCircle className={`w-5 h-5 ${colors.text}`} />
                                What's Included
                              </h3>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {solution.includes.map((item, i) => (
                                  <div key={i} className="flex items-center gap-2 text-dark-300">
                                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${colors.gradient}`} />
                                    <span className="text-sm">{item}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </Card>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionContainer>
        </Section>

        <Section dark>
          <SectionContainer>
            <SectionHeader
              title="How we work"
              subtitle="A structured approach to football vertical engagement"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((item, index) => {
                const gradients = [
                  "from-orange-500 to-rose-500",
                  "from-emerald-500 to-teal-500",
                  "from-violet-500 to-purple-500",
                  "from-blue-500 to-cyan-500",
                ];
                return (
                  <div key={index} className="relative group">
                    <div className={`absolute -inset-0.5 bg-gradient-to-r ${gradients[index]} rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity blur`} />
                    <div className="relative bg-dark-900/50 border border-dark-700/50 rounded-2xl p-6 h-full group-hover:border-dark-600 transition-colors">
                      <div className={`text-5xl font-bold bg-gradient-to-r ${gradients[index]} bg-clip-text text-transparent mb-4`}>
                        {item.step}
                      </div>
                      <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-dark-400 text-sm">{item.description}</p>
                      {index < process.length - 1 && (
                        <ArrowRight className="hidden lg:block absolute top-1/2 -right-3 w-6 h-6 text-dark-600" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionContainer>
        </Section>

        <Section>
          <SectionContainer>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-accent-500/10 via-primary-500/10 to-accent-500/10 rounded-3xl" />
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
              
              <CTABlock
                title="Ready to start your football campaign?"
                subtitle="Let's discuss which solution fits your objectives."
                primaryButton={{ text: "Contact Us", href: "/contact" }}
                secondaryButton={{ text: "View Case Studies", href: "/case-studies" }}
                variant="accent"
              />
            </div>
          </SectionContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
