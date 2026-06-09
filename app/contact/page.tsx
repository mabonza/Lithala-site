import type { Metadata } from "next";
import { FadeIn } from "@/components/animations/FadeIn";
import { ContactForm } from "@/components/forms/ContactForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { companyInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us | Lithala Services",
  description:
    "Get in touch with Lithala Services for HSE consulting, training, ISO implementation, and environmental management solutions. Quick response guaranteed.",
};

const contactDetails = [
  { icon: Phone, label: "Phone", value: companyInfo.phone, href: `tel:${companyInfo.phone}` },
  { icon: Mail, label: "Email", value: companyInfo.email, href: `mailto:${companyInfo.email}` },
  { icon: MapPin, label: "Location", value: companyInfo.address, href: "#" },
  { icon: Clock, label: "Response Time", value: "Within 1 business day", href: "#" },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.lithala.com" },
        { name: "Contact", url: "https://www.lithala.com/contact" },
      ]} />

      {/* Hero */}
      <section className="gradient-hero pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-teal-400" />
              <span className="text-teal-400 font-semibold text-sm tracking-widest uppercase">Get In Touch</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-black text-white mb-6">
              Let&apos;s Start a{" "}
              <span className="text-teal-400">Conversation</span>
            </h1>
            <p className="text-white/70 text-xl leading-relaxed">
              Whether you need a consultation, training quote, or have a general enquiry —
              our team is ready to help. We respond within 1 business day.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact section */}
      <section className="section-padding bg-charcoal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info + map */}
            <div className="lg:col-span-2 space-y-6">
              <FadeIn direction="right">
                <h2 className="text-2xl font-black text-charcoal-800 mb-6">Contact Information</h2>

                <div className="space-y-4 mb-8">
                  {contactDetails.map(({ icon: Icon, label, value, href }) => (
                    <a
                      key={label}
                      href={href}
                      className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-teal-200 hover:shadow-sm transition-all duration-200 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-all duration-200">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-charcoal-400 uppercase tracking-wider mb-0.5">{label}</div>
                        <div className="text-charcoal-700 font-medium text-sm">{value}</div>
                      </div>
                    </a>
                  ))}
                </div>

                {/* WhatsApp CTA */}
                <a
                  href={`https://wa.me/${companyInfo.whatsapp}?text=Hello%20Lithala%20Services,%20I%20would%20like%20to%20enquire%20about%20your%20services.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-5 py-4 rounded-xl transition-colors w-full justify-center"
                >
                  <MessageCircle size={20} />
                  Chat on WhatsApp
                </a>
              </FadeIn>

              {/* Map placeholder */}
              <FadeIn direction="right" delay={0.2}>
                <div className="bg-navy-800 rounded-2xl h-52 flex items-center justify-center overflow-hidden">
                  <div className="text-center text-white/50">
                    <MapPin size={32} className="mx-auto mb-2 text-teal-400" />
                    <p className="text-sm">Johannesburg, Gauteng</p>
                    <p className="text-xs text-white/30 mt-1">South Africa</p>
                  </div>
                </div>
              </FadeIn>

              {/* Office hours */}
              <FadeIn direction="right" delay={0.3}>
                <div className="bg-white rounded-2xl p-5 border border-gray-100">
                  <h3 className="font-bold text-charcoal-800 mb-3">Office Hours</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Monday – Friday</span>
                      <span className="font-semibold text-charcoal-700">08:00 – 17:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Saturday</span>
                      <span className="font-semibold text-charcoal-700">By appointment</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-charcoal-500">Sunday / Public Holidays</span>
                      <span className="font-semibold text-charcoal-700">Closed</span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <FadeIn direction="left">
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                  <h2 className="text-2xl font-black text-charcoal-800 mb-2">Send Us a Message</h2>
                  <p className="text-charcoal-500 text-sm mb-7">
                    Fill in the form below and one of our specialists will get back to you within 1 business day.
                  </p>
                  <ContactForm />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ quick links */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-10">
            <h2 className="text-3xl font-black text-charcoal-800 mb-3">Common Enquiries</h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "Request a Consultation", desc: "Discuss your HSE or environmental challenges with an expert.", href: "/contact?enquiry=Consultation" },
              { title: "Training Enquiry", desc: "Get pricing and availability for our training courses.", href: "/contact?enquiry=Training+Enquiry" },
              { title: "ISO Implementation", desc: "Discuss certification requirements and timelines.", href: "/contact?enquiry=ISO+Implementation" },
              { title: "Resource Solutions", desc: "Enquire about HSE professional placement.", href: "/contact?enquiry=Resource+Solutions" },
            ].map(({ title, desc, href }) => (
              <FadeIn key={title}>
                <a href={href} className="block p-5 bg-charcoal-50 rounded-xl border border-gray-100 hover:border-teal-200 hover:shadow-sm transition-all duration-200 group h-full">
                  <h3 className="font-bold text-charcoal-800 group-hover:text-teal-600 mb-2 transition-colors">{title}</h3>
                  <p className="text-charcoal-500 text-xs leading-relaxed">{desc}</p>
                </a>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
