import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { services, pillars } from "@/data/services";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Websites, software, UI/UX, automation, and ongoing support — built around how your business actually works, with transparent starting prices.",
  path: "/services",
});

export default function ServicesPage() {
  // Group services under each pillar, preserving pillar order
  const grouped = pillars.map((pillar) => ({
    pillar,
    services: services.filter((s) => s.pillarSlug === pillar.slug),
  }));

  return (
    <>
      <PageHeader
        label="Services"
        title="Built around how your business actually works."
        description="Every engagement is scoped to your goals. The prices below show where our work begins — your final quote reflects what you need."
      />

      <section className="pb-24 md:pb-32">
        <Container>
          <div className="space-y-20 md:space-y-28">
            {grouped.map(({ pillar, services: pillarServices }) => {
              if (pillarServices.length === 0) return null;

              return (
                <div key={pillar.slug}>
                  {/* Pillar heading */}
                  <div className="mb-10 md:mb-12">
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                        {String(pillars.indexOf(pillar) + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px flex-1 bg-ink/10" />
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold tracking-[-0.01em] text-ink md:text-3xl">
                      {pillar.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-muted">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Service cards for this pillar */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {pillarServices.map((service, i) => (
                      <Reveal key={service.slug} delay={0.04 * i}>
                        <ServiceCard service={service} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-16 text-sm text-muted md:mt-20">
            Want to know what your project would cost?{" "}
            <a
              href="/contact"
              className="font-medium text-primary hover:text-primary-dark"
            >
              Request a tailored quote
            </a>
            . Scope and price are agreed in writing before work begins.
          </p>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
