import Link from "next/link";

const areas = [
  "HSR Layout",
  "Koramangala",
  "BTM Layout",
  "Jayanagar",
  "JP Nagar",
  "Indiranagar",
  "Whitefield",
  "Marathahalli",
  "Electronic City",
  "Bellandur",
  "Sarjapur",
  "Banashankari",
  "Rajajinagar",
  "Yeshwanthpur",
  "Malleshwaram",
  "Hebbal",
  "Yelahanka",
  "Kengeri",
  "Vijayanagar",
  "Jayanagar",
];

// Deduplicate
const seen = new Set<string>();
const uniqueAreas = areas.filter((a) => {
  if (seen.has(a)) return false;
  seen.add(a);
  return true;
});

export default function ServiceAreas() {
  return (
    <section className="py-14 md:py-20 bg-white" aria-labelledby="areas-heading">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2
            id="areas-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3"
          >
            We Serve All of Bangalore
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
            Our certified technicians are available across Bangalore — from north to south, east to west. 60-minute response guaranteed.
          </p>
        </div>

        {/* Chips / pills */}
        <div className="flex flex-wrap gap-3 justify-center">
          {uniqueAreas.map((area) => (
            <Link
              key={area}
              href="/areas"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-[#1F6FEB] text-[#1F6FEB] bg-white hover:bg-[#1F6FEB] hover:text-white font-medium text-sm transition-all duration-200 min-tap"
              aria-label={`AC service in ${area}, Bangalore`}
            >
              <svg
                className="w-3.5 h-3.5 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {area}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <Link
            href="/areas"
            className="inline-flex items-center gap-2 text-[#1F6FEB] hover:text-blue-700 font-semibold text-base transition-colors"
          >
            View all service areas and neighbourhoods
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
