import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { pricingPlans } from "@/lib/data";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing for every occasion. Private events, corporate catering, full-service mobile kitchen, and weekly meal prep.",
};

export default function PricingPage() {
  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">Pricing</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight mb-3">Simple, Transparent Pricing</h1>
            <div className="gradient-divider w-24 mx-auto mb-4" />
            <p className="text-muted-foreground max-w-xl mx-auto">No hidden fees, no surprises — just great food at fair prices.</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
            {pricingPlans.map((plan, i) => (
              <Card key={i} className={`glass-card h-full relative ${plan.popular ? "ring-2 ring-primary" : ""}`}>
                {plan.popular && (
                  <Badge className="absolute -top-2 right-4">Most Popular</Badge>
                )}
                <CardHeader>
                  <CardTitle className="text-lg">{plan.name}</CardTitle>
                  <div className="text-3xl font-extrabold text-primary">{plan.price}</div>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2">
                        <FontAwesomeIcon icon={faCheck} className="size-3 text-primary mt-1 shrink-0" />
                        <span className="text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ */}
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-extrabold text-center mb-8">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {[
                { q: "What's included in the per-person price?", a: "All per-person pricing includes food, service staff, basic tableware, and setup/cleanup. Premium tableware, bar service, and specialty items are available at additional cost." },
                { q: "Do you accommodate dietary restrictions?", a: "Absolutely! We can accommodate vegetarian, vegan, gluten-free, dairy-free, nut-free, and most other dietary needs. Just let us know in advance." },
                { q: "How far in advance should I book?", a: "We recommend booking 4-6 weeks in advance for private events, especially during peak season (May-October). Corporate recurring service can start within 1-2 weeks." },
                { q: "Can I customize the menu?", a: "Yes! Every event gets a custom menu consultation. We'll work with you to design the perfect menu for your taste, theme, and budget." },
                { q: "Is there a minimum order for meal prep?", a: "Meal prep starts at 5 meals per week. You can pause, skip, or cancel anytime — no long-term commitment required." }
              ].map((faq, i) => (
                <details key={i} className="glass-card group p-0 overflow-hidden">
                  <summary className="cursor-pointer list-none p-4 font-medium flex items-center justify-between">
                    {faq.q}
                    <svg className="size-4 transition-transform group-open:rotate-180 shrink-0 ml-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                  </summary>
                  <p className="px-4 pb-4 text-muted-foreground text-sm">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Don&apos;t see what you&apos;re looking for? We offer custom packages too.</p>
            <Link href="/contact" className="inline-flex">
              <Button className="gap-2">
                Request a Custom Quote <FontAwesomeIcon icon={faArrowRight} className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
