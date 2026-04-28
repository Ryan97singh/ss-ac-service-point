const steps = [
  {
    number: "1",
    title: "Call or WhatsApp Us",
    description:
      "Reach us by phone or WhatsApp. Tell us your AC problem, model and location in Bangalore. We&apos;ll confirm the visit time instantly.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    number: "2",
    title: "Technician Visits Within 60 Min",
    description:
      "Our certified technician arrives at your doorstep within 60 minutes. He diagnoses the issue and gives you a transparent quote — no surprises.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
  {
    number: "3",
    title: "Fix Completed — Pay Only After",
    description:
      "We complete the repair to your full satisfaction. Payment is collected only after you confirm the AC is working perfectly. 30-day warranty included.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-14 md:py-20 bg-[#F4F6F8]" aria-labelledby="how-it-works-heading">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            id="how-it-works-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3"
          >
            How It Works
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
            Getting your AC repaired is simple. Three easy steps and you&apos;re back to cool comfort.
          </p>
        </div>

        <div className="relative">
          {/* Dotted connector line for desktop */}
          <div
            className="hidden md:block absolute top-12 left-1/2 -translate-x-1/2 w-[66%] h-px"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, #1F6FEB 0px, #1F6FEB 8px, transparent 8px, transparent 16px)",
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative z-10">
            {steps.map((step, index) => (
              <div key={step.number} className="flex flex-col items-center text-center">
                {/* Number circle */}
                <div className="relative mb-6">
                  <div className="w-24 h-24 rounded-full bg-[#0B2545] border-4 border-[#1F6FEB] flex items-center justify-center shadow-lg">
                    <span className="text-3xl font-extrabold text-white">{step.number}</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#1F6FEB] rounded-full flex items-center justify-center text-white shadow">
                    {step.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 w-full">
                  <h3 className="text-lg font-bold text-[#0B2545] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: step.description.replace(/&apos;/g, "'") }} />
                </div>

                {/* Mobile arrow */}
                {index < steps.length - 1 && (
                  <div className="md:hidden mt-4 text-[#1F6FEB]" aria-hidden="true">
                    <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="tel:+919876543210"
            className="inline-flex items-center gap-2 bg-[#FF6A3D] hover:bg-orange-500 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 min-tap"
            aria-label="Book a technician now"
          >
            Book a Technician Now
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
