import { Section, SectionHeader, SectionContainer, Card } from "@/components/ui";
import { Button } from "@/components/ui";
import { ArrowRight, CheckCircle } from "lucide-react";

const features = [
  "Real-time football data and insights",
  "Personalized content experience",
  "Multi-language support",
  "Event-driven engagement features",
  "Partner integration capabilities",
  "Analytics and reporting dashboard",
];

export function ProductPreviewSection() {
  return (
    <Section>
      <SectionContainer>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader
              badge="Product"
              title="Our product-backed execution layer"
              subtitle="A real product that powers our commercial capabilities"
              align="left"
            />
            <p className="text-dark-300 leading-relaxed mb-6">
              We don't just offer services—we have a real product layer that enables 
              scalable, measurable campaign execution. Our app provides the infrastructure 
              for audience engagement, data collection, and partner integration.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2 text-dark-300">
                  <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
            <Button href="/product">
              Learn About Our Product
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700 rounded-3xl p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-accent-500 to-primary-600 flex items-center justify-center mx-auto mb-6">
                  <span className="text-white font-bold text-3xl">FV</span>
                </div>
                <h3 className="text-white font-semibold text-xl mb-2">Football Vertical App</h3>
                <p className="text-dark-400 text-sm">Product Preview</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent-500/10 rounded-full blur-3xl" />
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-primary-500/10 rounded-full blur-3xl" />
          </div>
        </div>
      </SectionContainer>
    </Section>
  );
}
