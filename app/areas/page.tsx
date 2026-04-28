import type { Metadata } from "next";
import Link from "next/link";
import CTAStrip from "@/components/CTAStrip";

export const metadata: Metadata = {
  title: "AC Service Areas in Bangalore | SS AC Service Point",
  description:
    "SS AC Service Point provides same-day AC repair across Bangalore — HSR Layout, Koramangala, BTM Layout, Indiranagar, Whitefield, Electronic City and more.",
};

const areas = [
  {
    name: "HSR Layout",
    description:
      "Serving HSR Layout sectors 1–7, Agara, Bommanahalli and surrounding areas. Fast response from our nearest service hub.",
  },
  {
    name: "Koramangala",
    description:
      "Complete AC service coverage across all 8 blocks of Koramangala and adjoining areas like Madiwala and Sony World Junction.",
  },
  {
    name: "BTM Layout",
    description:
      "Reliable AC repair in BTM Layout Stage 1 & 2, Arekere, Dollar Colony and nearby Bilekahalli neighbourhoods.",
  },
  {
    name: "Jayanagar",
    description:
      "Servicing Jayanagar blocks 1–9, J.P. Nagar and surrounding South Bangalore neighbourhoods with same-day availability.",
  },
  {
    name: "JP Nagar",
    description:
      "Full coverage across JP Nagar phases 1–8, Uttarahalli and Konanakunte. AC repair, gas refill and deep cleaning available.",
  },
  {
    name: "Indiranagar",
    description:
      "Expert AC service in Indiranagar 1st–100th Main, Domlur, Jeevan Bima Nagar and adjoining Ulsoor areas.",
  },
  {
    name: "Whitefield",
    description:
      "Covering Whitefield main road, Hope Farm, Varthur, Kadugodi, Nallurhalli and all major IT corridor residential layouts.",
  },
  {
    name: "Marathahalli",
    description:
      "Prompt AC service in Marathahalli, Doddanekundi, Kaikondrahalli and surrounding East Bangalore tech hub neighbourhoods.",
  },
  {
    name: "Electronic City",
    description:
      "Servicing Electronic City Phase 1 & 2, Hebbagodi, Bommasandra and all residential areas along Hosur Road.",
  },
  {
    name: "Bellandur",
    description:
      "AC repair and maintenance in Bellandur, Outer Ring Road tech corridor, Carmelaram and Marathahalli-Sarjapur stretch.",
  },
  {
    name: "Sarjapur",
    description:
      "Coverage across Sarjapur Road, Haralur, Kasavanahalli and the rapidly growing residential townships in South-East Bangalore.",
  },
  {
    name: "Banashankari",
    description:
      "Servicing Banashankari stages 1–6, Kanakapura Road, Kathriguppe, Padmanabhanagar and adjoining localities.",
  },
  {
    name: "Rajajinagar",
    description:
      "AC service in Rajajinagar blocks, Basaveshwara Nagar, Yeshwanthpur and the Chord Road corridor in West Bangalore.",
  },
  {
    name: "Yeshwanthpur",
    description:
      "Covering Yeshwanthpur, Mathikere, Malleshwaram West, Tumkur Road area and all neighbourhoods near the ISRO layout.",
  },
  {
    name: "Malleshwaram",
    description:
      "Traditional Malleshwaram cross streets, Sankey Road, Sadashivanagar and surrounding North-West Bangalore neighbourhoods.",
  },
];

export default function AreasPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-[#0B2545] py-12 md:py-16" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            AC Service Areas in Bangalore
          </h1>
          <p className="text-blue-200 text-base md:text-lg max-w-2xl mx-auto">
            We cover all major neighbourhoods across Bangalore. Same-day service, 60-minute response. If you don&apos;t see your area, call us — we likely cover it.
          </p>
        </div>
      </section>

      {/* Coverage map notice */}
      <section className="bg-[#F4F6F8] py-6 border-b border-gray-200" aria-label="Coverage guarantee">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center">
            {[
              { icon: "📍", text: "15+ neighbourhoods covered" },
              { icon: "⚡", text: "60-min response guaranteed" },
              { icon: "🛠️", text: "8 certified technicians" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-[#0B2545] font-medium text-sm">
                <span aria-hidden="true">{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas grid */}
      <section className="py-14 md:py-20 bg-white" aria-labelledby="areas-grid-heading">
        <div className="max-w-7xl mx-auto px-4">
          <h2 id="areas-grid-heading" className="sr-only">Service areas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {areas.map((area) => (
              <article
                key={area.name}
                className="bg-[#F4F6F8] rounded-2xl p-6 border border-gray-200 hover:border-[#1F6FEB] hover:shadow-md transition-all group"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#1F6FEB]/10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-[#1F6FEB] transition-colors">
                      <svg
                        className="w-4 h-4 text-[#1F6FEB] group-hover:text-white transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <h2 className="text-lg font-bold text-[#0B2545]">{area.name}</h2>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-1 rounded-full flex-shrink-0">
                    Available
                  </span>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {area.description}
                </p>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-1.5 text-[#1F6FEB] group-hover:text-[#FF6A3D] font-semibold text-sm transition-colors"
                  aria-label={`Book AC service in ${area.name}`}
                >
                  Book service in {area.name}
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Not in list CTA */}
      <section className="py-12 bg-[#F4F6F8]" aria-label="Area not listed">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] mb-3">
            Don&apos;t see your area?
          </h2>
          <p className="text-gray-500 text-base mb-6">
            We&apos;re constantly expanding coverage across Bangalore. Call us or WhatsApp your location — we&apos;ll let you know if we can reach you today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 bg-[#FF6A3D] hover:bg-orange-500 text-white font-bold px-7 py-4 rounded-xl transition-colors min-tap"
              aria-label="Call to check area coverage"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call to Check
            </a>
            <a
              href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20AC%20repair%20service"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-7 py-4 rounded-xl transition-colors min-tap"
              aria-label="WhatsApp your location"
            >
              WhatsApp Your Location
            </a>
          </div>
        </div>
      </section>

      <CTAStrip />
    </>
  );
}
