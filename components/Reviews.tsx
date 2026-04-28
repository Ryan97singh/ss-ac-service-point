const reviews = [
  {
    name: "Priya Sharma",
    date: "March 2024",
    rating: 5,
    text: "Excellent service! The technician arrived within 45 minutes of my call and fixed my Daikin split AC in under an hour. Very professional and explained everything clearly. Highly recommended!",
    location: "HSR Layout",
  },
  {
    name: "Rajesh Kumar",
    date: "February 2024",
    rating: 5,
    text: "My LG AC stopped cooling in the middle of summer. SS AC Service came to the rescue with same-day service. Gas refilling was done at a fair price and the AC is working perfectly now.",
    location: "Koramangala",
  },
  {
    name: "Anita Menon",
    date: "January 2024",
    rating: 5,
    text: "Used their deep cleaning service for two ACs. The difference in air quality and cooling efficiency is remarkable. Technician was thorough, clean and respectful of my home. Will definitely book again.",
    location: "Indiranagar",
  },
  {
    name: "Sanjay Patel",
    date: "December 2023",
    rating: 5,
    text: "Signed up for their AMC plan and it has been worth every rupee. Regular maintenance, priority service and discounted rates. My Voltas AC has been running without any issues all year.",
    location: "JP Nagar",
  },
  {
    name: "Meena Krishnan",
    date: "November 2023",
    rating: 5,
    text: "Had my Samsung AC installed during a home renovation. The team was punctual, the pipe work was neat and they tested everything thoroughly before leaving. Very happy with the quality of work.",
    location: "Whitefield",
  },
  {
    name: "Vikram Nair",
    date: "October 2023",
    rating: 5,
    text: "Great experience! Called at 9 PM for an emergency repair and they still managed to send a technician. Fixed the PCB issue on my Hitachi AC. No hidden charges, transparent billing. 5 stars!",
    location: "BTM Layout",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {[...Array(count)].map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-yellow-400"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section className="py-14 md:py-20 bg-white" aria-labelledby="reviews-heading">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-3">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              aria-label="Google"
              role="img"
            >
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <h2
              id="reviews-heading"
              className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545]"
            >
              150+ Reviews on Google
            </h2>
          </div>
          <div className="flex items-center justify-center gap-2">
            <StarRating count={5} />
            <span className="text-gray-600 font-semibold">4.9 average rating</span>
          </div>
        </div>

        {/* Scrollable row on mobile, grid on desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex-none w-72 md:w-auto flex flex-col"
            >
              {/* Stars + date */}
              <div className="flex items-center justify-between mb-3">
                <StarRating count={review.rating} />
                <span className="text-gray-400 text-xs">{review.date}</span>
              </div>

              {/* Review text */}
              <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-4">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Reviewer info */}
              <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                <div className="w-9 h-9 rounded-full bg-[#1F6FEB] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[#0B2545] font-semibold text-sm">
                    {review.name}
                  </div>
                  <div className="text-gray-400 text-xs">{review.location}</div>
                </div>
                <div className="ml-auto">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    aria-label="Verified Google review"
                    role="img"
                  >
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
