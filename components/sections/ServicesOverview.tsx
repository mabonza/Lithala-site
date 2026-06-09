import { services } from "@/lib/data";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";

export function ServicesOverview() {
  const featured = services.slice(0, 6);

  return (
    <section className="section-padding bg-charcoal-50">
      <div className="container-max">
        <FadeIn className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
            What We Do
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-charcoal-800 mb-5">
            Comprehensive HSE &{" "}
            <span className="text-gradient">Environmental Solutions</span>
          </h2>
          <p className="text-charcoal-500 text-lg max-w-3xl mx-auto">
            From strategic consulting to hands-on implementation, we deliver end-to-end solutions
            that protect your organisation and unlock sustainable growth.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featured.map((service, index) => (
            <ServiceCard
              key={service.slug}
              {...service}
              index={index}
            />
          ))}
        </div>

        <div className="text-center">
          <Button href="/services" variant="outline" size="lg">
            View All Services →
          </Button>
        </div>
      </div>
    </section>
  );
}
