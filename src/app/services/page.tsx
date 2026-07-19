import type { Metadata } from "next";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Services",
  description: "From private events to corporate catering, meal prep, and festival service — UrbanBite has the perfect food solution for every occasion.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">What We Offer</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight mb-3">Our Services</h1>
            <div className="gradient-divider w-24 mx-auto mb-4" />
            <p className="text-muted-foreground max-w-xl mx-auto">Gourmet food solutions for every occasion — from intimate gatherings to large-scale events.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service.slug} className="glass-card overflow-hidden transition-shadow hover:shadow-lg h-full">
                <div className="w-full h-48 bg-muted flex items-center justify-center overflow-hidden">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
                <CardHeader>
                  <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                    <FontAwesomeIcon icon={service.icon} className="size-4" />
                  </div>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.tagline}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{service.description}</p>
                  <p className="text-xs text-primary font-medium mb-4">{service.pricing}</p>
                  <Link href={`/services/${service.slug}`} className="inline-flex">
                    <Button variant="outline" size="sm" className="gap-1">
                      Learn More <FontAwesomeIcon icon={faArrowRight} className="size-3" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
