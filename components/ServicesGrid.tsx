import Link from "next/link";

const services = [
  {
    icon: "🔧",
    name: "AC Repair",
    price: "from ₹299",
    description:
      "Expert diagnosis and repair of all AC faults — compressor, PCB, thermostat, fan motor and more.",
  },
  {
    icon: "❄️",
    name: "Gas Refilling",
    price: "from ₹800",
    description:
      "R22 and R32 refrigerant refilling with leak detection. Restore cooling performance to factory level.",
  },
  {
    icon: "⚙️",
    name: "AC Installation",
    price: "from ₹999",
    description:
      "Professional installation of split, window and cassette ACs with precision piping and testing.",
  },
  {
    icon: "🧹",
    name: "Deep Cleaning",
    price: "from ₹499",
    description:
      "Full coil cleaning, drain flush and disinfection. Removes bacteria, mould and improves air quality.",
  },
  {
    icon: "📋",
    name: "AMC Plans",
    price: "from ₹1,499/yr",
    description:
      "Annual Maintenance Contracts covering routine servicing, priority support and discounted repairs.",
  },
  {
    icon: "🚚",
    name: "Shift / Uninstall",
    price: "from ₹599",
    description:
      "Safe AC uninstallation and reinstallation at your new location. Includes pipe extension if needed.",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-14 md:py-20 bg-white" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2
            id="services-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3"
          >
            Our AC Services
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
            From quick repairs to full installations — we handle all AC brands and models across Bangalore.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {services.map((service) => (
            <Link
              key={service.name}
              href="/services"
              className="group bg-[#F4F6F8] hover:bg-[#0B2545] border border-gray-200 hover:border-[#1F6FEB] rounded-2xl p-5 md:p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
              aria-label={`${service.name} — ${service.price}`}
            >
              <div className="text-3xl md:text-4xl mb-3" aria-hidden="true">
                {service.icon}
              </div>
              <h3 className="text-base md:text-lg font-bold text-[#0B2545] group-hover:text-white mb-1 leading-tight">
                {service.name}
              </h3>
              <div className="text-[#1F6FEB] group-hover:text-blue-300 font-semibold text-sm mb-2">
                {service.price}
              </div>
              <p className="text-gray-500 group-hover:text-blue-200 text-xs md:text-sm leading-relaxed flex-1">
                {service.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-[#1F6FEB] group-hover:text-white text-sm font-semibold">
                Learn more
                <svg
                  className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-[#1F6FEB] hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 min-tap"
          >
            View All Services & Pricing
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
