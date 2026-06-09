import { trainingCourses } from "@/lib/data";
import { CourseCard } from "@/components/cards/CourseCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { Button } from "@/components/ui/Button";

export function FeaturedCourses() {
  const featured = trainingCourses.slice(0, 6);

  return (
    <section className="section-padding bg-white">
      <div className="container-max">
        <FadeIn className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-navy-50 text-navy-600 font-semibold text-sm px-4 py-2 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-navy-500 animate-pulse" />
            Training Programmes
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-charcoal-800 mb-5">
            Build a Competent,{" "}
            <span className="text-gradient">Compliant Workforce</span>
          </h2>
          <p className="text-charcoal-500 text-lg max-w-3xl mx-auto">
            Practical, accredited training courses delivered online, via webinar, or on-site
            — designed for immediate impact in the South African workplace.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featured.map((course, index) => (
            <CourseCard key={course.slug} {...course} index={index} />
          ))}
        </div>

        <div className="text-center">
          <Button href="/training" variant="outline" size="lg">
            View All Training Courses →
          </Button>
        </div>
      </div>
    </section>
  );
}
