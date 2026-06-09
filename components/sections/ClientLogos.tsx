import Image from "next/image";

const clients = [
  { name: "Aqua", src: "/aqua-1.png" },
  { name: "FRS Pty Ltd", src: "/frs-pty-ltd.jpg" },
  { name: "Health", src: "/health.png" },
  { name: "Heineken", src: "/heineken.jpg" },
  { name: "Kellogg's", src: "/Kellogg's-Logo.svg.png" },
  { name: "Lesotho Government", src: "/lesoto.png" },
  { name: "Johannesburg Water", src: "/logo-jhb-water.png" },
  { name: "Transnet", src: "/rail-transport-transnet-south-africa-cargo-business-business.jpg" },
  { name: "Reckitt Benckiser", src: "/Reckitt_Benckiser.svg.png" },
  { name: "Rusmar", src: "/rusmar-logo-B-mcHpBT.png" },
  { name: "SC Johnson", src: "/sc-johnson.jpg" },
  { name: "SGS", src: "/sgs-2.png" },
  { name: "Siqulo Foods", src: "/siqulo-foods.jpg" },
  { name: "The Beverage Company", src: "/The-Beverage-Company.jpg" },
  { name: "Unilever", src: "/Unilever.svg" },
];

function LogoStrip() {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12" style={{ willChange: "transform" }}>
      {clients.map((client) => (
        <div
          key={client.name}
          className="shrink-0 w-32 h-14 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
        >
          <Image
            src={client.src}
            alt={client.name}
            width={128}
            height={56}
            className="object-contain max-h-12 w-auto"
            unoptimized={client.src.endsWith(".svg")}
          />
        </div>
      ))}
    </div>
  );
}

export function ClientLogos() {
  return (
    <section className="py-14 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
        <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-1">
          Trusted By
        </p>
        <h2 className="text-2xl sm:text-3xl font-black text-charcoal-800">
          Organisations That Trust{" "}
          <span className="text-navy-600">Lithala Services</span>
        </h2>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-linear-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-linear-to-l from-white to-transparent pointer-events-none" />

        <div className="flex">
          <div className="flex animate-marquee">
            <LogoStrip />
          </div>
          <div className="flex animate-marquee" aria-hidden="true">
            <LogoStrip />
          </div>
        </div>
      </div>
    </section>
  );
}
