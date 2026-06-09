import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/FadeIn";
import { CTASection } from "@/components/sections/CTASection";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { values } from "@/lib/data";
import { Star, Shield, Lightbulb, Users, CheckCircle2 } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Star, Shield, Lightbulb, Handshake: Users,
};

export const metadata: Metadata = {
  title: "About Lithala Services | HSE Consultancy South Africa",
  description:
    "Learn about Lithala Services — our mission, vision, values, and the experienced team behind South Africa's trusted HSE and environmental consultancy.",
};

const teamMembers = [
  {
    name: "Catherine Maloa",
    role: "Managing Director",
    photo: "/cahterine1.png",
    bio: "Catherine holds a National Higher Diploma in Chemical Engineering from Cape University of Technology. She gained extensive experience as a Process Engineer at Sasol, followed by HSE management roles at ArcelorMittal, Shell, BP, and Unilever — where she was responsible for four manufacturing sites. She holds qualifications in risk assessment, process safety, and auditing, the Wits Management Leadership certificate, and a Masters in Environmental Management from the University of the Free State.",
  },
  {
    name: "Jonathan Simon",
    role: "Technical Director",
    photo: "/jonathan1.png",
    bio: "Jonathan Simon Pr. Eng./Reg. Cert. Eng., a graduate Engineer of the University of Witwatersrand South Africa. A Certified Professional Engineer with over 38 years' experience in Manufacturing, Projects, Automation, Process Safety and Environmental Care in the Fast Moving Consumer Goods Industry. He has gained considerable experience in a multi-national company managing Instrumentation, Control and Electrical disciplines in plant maintenance and project work. He has experience in end-to-end supply chain; executing, improving and providing technical support to teams for these areas including Management System compliance; deploying Process Safety and Environmental Care and Safety strategies across manufacturing and non-manufacturing sites. Has international audit experience and wide travels across Africa, USA and Europe which has equipped him with the ability and understanding to work with various cultures.",
  },
];

const milestones = [
  { year: "2009", event: "Lithala Services founded in Johannesburg" },
  { year: "2012", event: "Expanded into environmental management consulting" },
  { year: "2015", event: "Launched accredited training division" },
  { year: "2018", event: "500th client milestone — expanded nationally" },
  { year: "2021", event: "Launched online e-learning platform" },
  { year: "2024", event: "Serving 50+ active clients across 8 industries" },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "About Us", url: "https://www.lithala.com/about" },
      ]} />

      {/* Hero */}
      <section className="gradient-hero pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-teal-400" />
              <span className="text-teal-400 font-semibold text-sm tracking-widest uppercase">About Us</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              Protecting People &{" "}
              <span className="text-teal-400">Our Planet</span>
            </h1>
            <p className="text-white/70 text-xl max-w-3xl leading-relaxed">
              Since 2009, Lithala Services has been partnering with South African organisations
              to build safer workplaces, achieve environmental compliance, and unlock operational excellence.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <h2 className="text-4xl font-black text-charcoal-800 mb-6">
                Who We Are
              </h2>
              <div className="space-y-4 text-charcoal-500 text-lg leading-relaxed">
                <p>
                  Lithala Services is a leading South African consultancy specialising in Health, Safety &
                  Environment (HSE), ISO management systems, environmental compliance, energy management,
                  and operational excellence.
                </p>
                <p>
                  Founded in Johannesburg in 2009, we have grown to serve over 500 organisations across
                  South Africa and Sub-Saharan Africa — from JSE-listed multinationals to government entities
                  and SMEs.
                </p>
                <p>
                  Our team of certified professionals brings together deep expertise in South African
                  legislation and internationally recognised best practice to deliver practical, measurable
                  solutions that protect your people, your assets, and your future.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" className="space-y-5">
              {/* Photo */}
              <div className="relative h-72 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/environment-and-energy-re.jpg"
                  alt="Lithala Services team at work"
                  fill
                  className="object-cover object-center"
                />
              </div>
              {/* Affiliations */}
              <div className="bg-charcoal-50 rounded-2xl p-7">
                <h3 className="font-bold text-charcoal-800 text-lg mb-5">Our Registrations &amp; Affiliations</h3>
                <div className="space-y-3">
                  {[
                    "SAIOSH — South African Institute of Occupational Safety & Health",
                    "NRCS Accredited First Aid Training Provider",
                    "ISO Lead Auditor Certified Consultants",
                    "IOSH — Institution of Occupational Safety & Health",
                    "Green Building Council of South Africa",
                    "CIDB Registered",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={16} className="text-teal-600 mt-0.5 shrink-0" />
                      <span className="text-charcoal-600 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-charcoal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl lg:text-5xl font-black text-charcoal-800 mb-4">
              Our Purpose &{" "}
              <span className="text-gradient">Values</span>
            </h2>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-6 mb-14">
            <FadeIn direction="right" className="bg-navy-800 rounded-2xl p-8 text-white">
              <h3 className="text-teal-400 font-bold uppercase tracking-widest text-sm mb-3">Our Mission</h3>
              <p className="text-2xl font-bold text-white leading-snug mb-4">
                To be the catalyst for safer, more sustainable, and more efficient workplaces across Africa.
              </p>
              <p className="text-white/60 leading-relaxed">
                We achieve this by delivering expert advisory services, world-class training, and practical
                management systems that create lasting positive change in every organisation we serve.
              </p>
            </FadeIn>
            <FadeIn direction="left" className="bg-teal-700 rounded-2xl p-8 text-white">
              <h3 className="text-teal-200 font-bold uppercase tracking-widest text-sm mb-3">Our Vision</h3>
              <p className="text-2xl font-bold text-white leading-snug mb-4">
                Zero harm workplaces. Thriving environments. High-performing organisations.
              </p>
              <p className="text-white/70 leading-relaxed">
                We envision a future where every South African worker returns home safely, where businesses
                operate in harmony with their environment, and where compliance is a competitive advantage.
              </p>
            </FadeIn>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ title, description, icon }) => {
              const Icon = iconMap[icon] || Star;
              return (
                <StaggerItem key={title}>
                  <div className="bg-white rounded-2xl p-6 border border-gray-100 h-full">
                    <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center mb-4">
                      <Icon size={24} />
                    </div>
                    <h3 className="font-bold text-charcoal-800 text-lg mb-2">{title}</h3>
                    <p className="text-charcoal-500 text-sm leading-relaxed">{description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl font-black text-charcoal-800 mb-4">Our Journey</h2>
            <p className="text-charcoal-500 text-lg">15+ years of protecting people and building better workplaces.</p>
          </FadeIn>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-teal-500 to-navy-500" />
            <div className="space-y-8">
              {milestones.map(({ year, event }, index) => (
                <FadeIn key={year} delay={index * 0.1} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-navy-800 text-white flex items-center justify-center font-bold text-xs shrink-0 relative z-10">
                    {year.slice(2)}
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="font-bold text-navy-600 text-sm mb-1">{year}</div>
                    <p className="text-charcoal-700">{event}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="section-padding bg-charcoal-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl lg:text-5xl font-black text-charcoal-800 mb-4">
              Meet the <span className="text-gradient">Team</span>
            </h2>
            <p className="text-charcoal-500 text-lg max-w-2xl mx-auto">
              Experienced, certified professionals passionate about workplace safety and environmental excellence.
            </p>
          </FadeIn>
          <StaggerContainer className="flex flex-col gap-8">
            {teamMembers.map((member) => (
              <StaggerItem key={member.name}>
                <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row">
                  {/* Photo */}
                  <div className="relative w-full sm:w-56 shrink-0 h-64 sm:h-auto">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover object-top"
                    />
                    {/* Blue overlay strip at bottom of photo */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-teal-600" />
                  </div>
                  {/* Content */}
                  <div className="p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-2xl font-black text-charcoal-800">{member.name}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 mb-5">
                      <div className="h-px w-6 bg-teal-600" />
                      <span className="text-teal-600 text-sm font-bold tracking-wide uppercase">{member.role}</span>
                    </div>
                    <p className="text-charcoal-500 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTASection />
    </>
  );
}
