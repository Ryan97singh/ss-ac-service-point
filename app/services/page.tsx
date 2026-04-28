import type { Metadata } from "next";
import Link from "next/link";
import CTAStrip from "@/components/CTAStrip";

export const metadata: Metadata = {
  title: "AC Services & Pricing | SS AC Service Point Bangalore",
  description:
    "Full range of AC services in Bangalore: Split AC Repair from ₹299, Gas Refilling from ₹800, Installation from ₹999, Deep Cleaning from ₹499. AMC plans from ₹1,499/yr.",
};

const services = [
  {
    icon: "🔧",
    name: "Split AC Repair",
    price: "₹299+",
    badge: "Most Popular",
    badgeColor: "bg-[#FF6A3D] text-white",
    description:
      "Comprehensive diagnosis and repair of split AC units. Our certified technicians handle all issues including compressor problems, refrigerant leaks, PCB failures, thermostat faults, fan motor issues, water leaks and remote control problems.",
    includes: [
      "Full system diagnosis",
      "Compressor testing",
      "Electrical fault detection",
      "Refrigerant level check",
      "Test run & performance verification",
      "30-day repair warranty",
    ],
    time: "1–2 hours",
    brands: "All brands",
  },
  {
    icon: "🪟",
    name: "Window AC Repair",
    price: "₹249+",
    badge: null,
    badgeColor: "",
    description:
      "Expert repair of window air conditioners. We service all makes and models, addressing cooling issues, noise problems, drainage faults and electrical failures. Same-day service available across Bangalore.",
    includes: [
      "Diagnosis & troubleshooting",
      "Cooling performance test",
      "Fan & motor inspection",
      "Electrical safety check",
      "Drainage system flush",
      "30-day repair warranty",
    ],
    time: "1–1.5 hours",
    brands: "All brands",
  },
  {
    icon: "❄️",
    name: "Gas Refilling",
    price: "₹800+",
    badge: "Summer Essential",
    badgeColor: "bg-[#1F6FEB] text-white",
    description:
      "Refrigerant refilling for all AC types using genuine R22, R32 and R410A gas. We begin with a thorough leak test to identify and fix leaks before refilling — ensuring the gas is retained for optimal performance.",
    includes: [
      "Leak detection test",
      "Leak repair (if needed — extra)",
      "Refrigerant refilling",
      "Pressure testing",
      "Cooling performance check",
      "Service report",
    ],
    time: "1–2 hours",
    brands: "R22 / R32 / R410A",
  },
  {
    icon: "⚙️",
    name: "AC Installation",
    price: "₹999+",
    badge: null,
    badgeColor: "",
    description:
      "Professional installation of new split, window and cassette ACs. Includes wall mounting, copper pipe running, electrical connections, drain pipe setup and full testing. We also handle multi-split and inverter AC installations.",
    includes: [
      "Indoor & outdoor unit mounting",
      "Copper pipe installation (up to 3m)",
      "Electrical wiring & connections",
      "Drain pipe setup",
      "Gas pressure check",
      "Test run & handover",
    ],
    time: "2–4 hours",
    brands: "All brands",
  },
  {
    icon: "🧹",
    name: "Deep Cleaning",
    price: "₹499+",
    badge: "Health Boost",
    badgeColor: "bg-green-600 text-white",
    description:
      "Thorough cleaning of indoor and outdoor AC units. We use high-pressure water jets to clean evaporator and condenser coils, flush drain pipes, disinfect filters and eliminate bacteria, mould and allergens. Noticeably fresher, cooler air.",
    includes: [
      "Coil deep cleaning (foam wash)",
      "Filter cleaning & sanitisation",
      "Drain pipe flushing",
      "Antibacterial treatment",
      "Outdoor unit coil cleaning",
      "Post-clean performance test",
    ],
    time: "1.5–2.5 hours",
    brands: "All brands",
  },
  {
    icon: "🚚",
    name: "Shift & Uninstall",
    price: "₹599+",
    badge: null,
    badgeColor: "",
    description:
      "Safe uninstallation and reinstallation of your AC when you move home or office. We carefully dismantle, transport-prepare and reinstall your unit at the new location, including pipe extension if required.",
    includes: [
      "Careful uninstallation",
      "Pipe capping & sealing",
      "Transport preparation",
      "Reinstallation at new location",
      "Pipe extension (up to 1m)",
      "Test run & verification",
    ],
    time: "2–3 hours",
    brands: "All brands",
  },
];

const amcPlans = [
  {
    name: "Basic",
    price: "₹1,499",
    period: "/year",
    color: "border-gray-200",
    highlight: false,
    features: [
      { label: "Servicing visits per year", value: "2" },
      { label: "Priority response", value: "Standard" },
      { label: "Repair discount", value: "10%" },
      { label: "Gas top-up check", value: "1x free" },
      { label: "Filter cleaning", value: "Included" },
      { label: "Emergency service", value: "Extra charge" },
      { label: "Part replacement discount", value: "5%" },
    ],
    cta: "Get Basic Plan",
    ctaStyle: "border-2 border-[#1F6FEB] text-[#1F6FEB] hover:bg-[#1F6FEB] hover:text-white",
  },
  {
    name: "Standard",
    price: "₹2,499",
    period: "/year",
    color: "border-[#1F6FEB]",
    highlight: true,
    badge: "Most Popular",
    features: [
      { label: "Servicing visits per year", value: "4" },
      { label: "Priority response", value: "Within 4 hrs" },
      { label: "Repair discount", value: "20%" },
      { label: "Gas top-up check", value: "2x free" },
      { label: "Filter cleaning", value: "Included" },
      { label: "Emergency service", value: "1 free/year" },
      { label: "Part replacement discount", value: "10%" },
    ],
    cta: "Get Standard Plan",
    ctaStyle: "bg-[#1F6FEB] text-white hover:bg-blue-600",
  },
  {
    name: "Premium",
    price: "₹3,999",
    period: "/year",
    color: "border-[#FF6A3D]",
    highlight: false,
    features: [
      { label: "Servicing visits per year", value: "6" },
      { label: "Priority response", value: "Within 60 min" },
      { label: "Repair discount", value: "30%" },
      { label: "Gas top-up check", value: "Free anytime" },
      { label: "Filter cleaning", value: "Included" },
      { label: "Emergency service", value: "Unlimited free" },
      { label: "Part replacement discount", value: "15%" },
    ],
    cta: "Get Premium Plan",
    ctaStyle: "bg-[#FF6A3D] text-white hover:bg-orange-500",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-[#0B2545] py-12 md:py-16" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            AC Services &amp; Pricing
          </h1>
          <p className="text-blue-200 text-base md:text-lg max-w-2xl mx-auto">
            Transparent, upfront pricing. No hidden charges. We quote before we start and you pay only after the job is done.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-14 md:py-20 bg-[#F4F6F8]" aria-labelledby="services-list-heading">
        <div className="max-w-7xl mx-auto px-4">
          <h2 id="services-list-heading" className="sr-only">All services</h2>
          <div className="space-y-8">
            {services.map((service, index) => (
              <article
                key={service.name}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start gap-6">
                    {/* Icon & heading */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="text-4xl md:text-5xl flex-shrink-0" aria-hidden="true">
                        {service.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h2 className="text-xl md:text-2xl font-bold text-[#0B2545]">
                            {service.name}
                          </h2>
                          {service.badge && (
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${service.badgeColor}`}>
                              {service.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
                          {service.description}
                        </p>

                        {/* Meta */}
                        <div className="flex flex-wrap gap-4 text-sm">
                          <div className="flex items-center gap-1.5 text-gray-500">
                            <svg className="w-4 h-4 text-[#1F6FEB]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Time: <strong className="text-[#0B2545]">{service.time}</strong></span>
                          </div>
                          <div className="flex items-center gap-1.5 text-gray-500">
                            <svg className="w-4 h-4 text-[#1F6FEB]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <span>Brands: <strong className="text-[#0B2545]">{service.brands}</strong></span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Price + CTA */}
                    <div className="flex flex-col items-start md:items-end gap-3 flex-shrink-0">
                      <div className="text-right">
                        <div className="text-3xl font-extrabold text-[#0B2545]">
                          {service.price}
                        </div>
                        <div className="text-gray-400 text-xs">starting price</div>
                      </div>
                      <a
                        href="tel:+919876543210"
                        className="flex items-center gap-2 bg-[#FF6A3D] hover:bg-orange-500 text-white font-bold px-5 py-3 rounded-xl transition-colors min-tap"
                        aria-label={`Book ${service.name}`}
                      >
                        Book Now
                      </a>
                      <a
                        href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20AC%20repair%20service"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white font-semibold px-5 py-3 rounded-xl transition-colors min-tap text-sm"
                        aria-label="Get quote on WhatsApp"
                      >
                        Get Quote on WhatsApp
                      </a>
                    </div>
                  </div>

                  {/* Includes list */}
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <h3 className="text-[#0B2545] font-semibold text-sm mb-3">
                      What&apos;s included:
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                      {service.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                          <svg
                            className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* AMC Plans */}
      <section className="py-14 md:py-20 bg-white" aria-labelledby="amc-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="amc-heading" className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3">
              Annual Maintenance Contract (AMC) Plans
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
              Keep your AC running at peak performance all year. Save on repairs and get priority service with our AMC plans.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {amcPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border-2 ${plan.color} bg-white shadow-sm hover:shadow-lg transition-shadow overflow-hidden ${plan.highlight ? "ring-2 ring-[#1F6FEB] ring-offset-2" : ""}`}
              >
                {plan.highlight && plan.badge && (
                  <div className="absolute top-0 right-0 bg-[#1F6FEB] text-white text-xs font-bold px-3 py-1.5 rounded-bl-xl">
                    {plan.badge}
                  </div>
                )}
                <div className="p-6 md:p-8">
                  <h3 className="text-xl font-bold text-[#0B2545] mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-extrabold text-[#0B2545]">{plan.price}</span>
                    <span className="text-gray-400 text-sm">{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature.label} className="flex items-center justify-between text-sm border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                        <span className="text-gray-500">{feature.label}</span>
                        <span className="text-[#0B2545] font-semibold text-right ml-2">{feature.value}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="tel:+919876543210"
                    className={`block w-full text-center font-bold py-3.5 rounded-xl transition-colors min-tap ${plan.ctaStyle}`}
                    aria-label={`Get ${plan.name} AMC plan`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm mt-6">
            All AMC plans valid for one AC unit. Multi-unit discounts available.{" "}
            <a href="tel:+919876543210" className="text-[#1F6FEB] hover:underline font-medium">
              Call us to discuss.
            </a>
          </p>
        </div>
      </section>

      <CTAStrip />
    </>
  );
}
