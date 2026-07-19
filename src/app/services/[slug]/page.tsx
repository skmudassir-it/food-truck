import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faCheck, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { services } from "@/lib/data";

const serviceMap = Object.fromEntries(services.map((s) => [s.slug, s]));

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceMap[slug];
  if (!service) return { title: "Not Found" };
  return { title: service.title, description: service.description };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceMap[slug];
  if (!service) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50/30 to-white" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <Link href="/services" className="inline-flex mb-6">
            <Button variant="ghost" size="sm" className="gap-1">
              <FontAwesomeIcon icon={faArrowLeft} className="size-3" /> Back to Services
            </Button>
          </Link>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                <FontAwesomeIcon icon={service.icon} className="size-5" />
              </div>
              <Badge variant="secondary" className="mb-3">{service.pricing}</Badge>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">{service.title}</h1>
              <p className="text-muted-foreground mb-6 text-lg">{service.tagline}</p>
              <p className="text-muted-foreground mb-8">{service.description}</p>
              <Link href="/contact" className="inline-flex">
                <Button className="gap-2">
                  Get a Quote <FontAwesomeIcon icon={faArrowRight} className="size-4" />
                </Button>
              </Link>
            </div>
            <div className="w-full h-80 bg-muted rounded-xl overflow-hidden">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6">What&apos;s Included</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {service.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-primary shrink-0 mt-0.5">
                    <FontAwesomeIcon icon={faCheck} className="size-3" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card p-10">
            <h2 className="text-2xl font-extrabold tracking-tight mb-4">Interested in {service.title}?</h2>
            <p className="text-muted-foreground mb-6">Let&apos;s discuss your needs and create the perfect food experience.</p>
            <Link href="/contact" className="inline-flex">
              <Button size="lg" className="gap-2">
                Contact Us <FontAwesomeIcon icon={faArrowRight} className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
