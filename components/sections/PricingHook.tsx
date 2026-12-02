import { services, pillars } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

// Short pillar labels for the compact hook (full titles are too long here)
const PILLAR_LABELS: Record<string, string> = {
  technology: "Tech & Software",
  branding: "Brand & Creative",
  marketing: "Marketing & Growth",
};

// Parse "₦400,000" → 400000. Returns null for "Custom quote" etc.
function parsePrice(price: string): number | null {
  const cleaned = price.replace(/[₦,\s]/g, "");
  const num = Number(cleaned);
  return Number.isFinite(num) && num > 0 ? num : null;
}

// 400000 → "₦400k" · 2500000 → "₦2.5M"
function formatShortPrice(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `₦${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (n >= 1_000) return `₦${Math.round(n / 1_000)}k`;
  return `₦${n}`;
}

// For each pillar, find the lowest starting price across its services
const pillarPrices = pillars.map((pillar) => {
  const prices = services
    .filter((s) => s.pillarSlug === pillar.slug)
    .map((s) => parsePrice(s.startingPrice))
    .filter((n): n is number => n !== null);

  return {
    slug: pillar.slug,
    label: PILLAR_LABELS[pillar.slug] ?? pillar.title,
    price: prices.length ? formatShortPrice(Math.min(...prices)) : "Custom",
  };
});

export function PricingHook() {
  return (
    <section className="border-t border-ink/10 bg-gradient-to-b from-purple-soft/25 via-purple-soft/8 to-transparent py-10 md:py-14">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm font-semibold tracking-[-0.01em] text-ink md:text-base">
              Real prices. No need to call first.
            </p>

            <div className="grid grid-cols-3 gap-6 md:gap-10">
              {pillarPrices.map((item) => (
                <div key={item.slug} className="flex flex-col">
                  <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.1em] text-muted/80">
                    {item.label}
                  </span>
                  <span className="mt-1 text-nowrap">
                    <span className="text-xs text-muted">from </span>
                    <span className="text-lg font-semibold tracking-[-0.01em] text-primary md:text-xl">
                      {item.price}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <Button
              href="/#services"
              variant="ghost"
              size="sm"
              className="shrink-0 self-start md:self-auto"
            >
              See full pricing
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
