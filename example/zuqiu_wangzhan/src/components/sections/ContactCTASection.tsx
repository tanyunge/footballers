import { Section, SectionContainer, CTABlock } from "@/components/ui";

export function ContactCTASection() {
  return (
    <Section dark>
      <SectionContainer>
        <CTABlock
          title="Ready to activate during football's biggest moments?"
          subtitle="Let's discuss how football vertical strategy can support your campaign goals."
          primaryButton={{ text: "Contact Us", href: "/contact" }}
          secondaryButton={{ text: "Explore Solutions", href: "/solutions" }}
          variant="accent"
        />
      </SectionContainer>
    </Section>
  );
}
