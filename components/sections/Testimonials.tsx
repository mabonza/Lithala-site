import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="section-padding bg-charcoal-50">
      <div className="container-max">
        <FadeIn className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-teal-500" />
            Client Stories
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-charcoal-800 mb-5">
            What Our Clients{" "}
            <span className="text-gradient">Say About Us</span>
          </h2>
          <p className="text-charcoal-500 text-lg max-w-2xl mx-auto">
            Real results from real organisations. Hear how Lithala Services has made a difference
            across South Africa&apos;s leading industries.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} {...testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
