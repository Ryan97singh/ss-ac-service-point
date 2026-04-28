"use client";

import { useState } from "react";

const faqs = [
  {
    question: "How quickly can a technician arrive?",
    answer:
      "We guarantee a 60-minute response time across most Bangalore neighbourhoods. During peak summer months, response may occasionally extend to 90 minutes. You will receive a confirmation call with the technician's estimated arrival time as soon as you book.",
  },
  {
    question: "What does AC gas refilling cost?",
    answer:
      "AC gas refilling starts at ₹800 and depends on the refrigerant type (R22, R32, R410A), the amount of gas required and your AC's tonnage. We always perform a leak test first to ensure the gas is retained. Transparent pricing — we quote before we start.",
  },
  {
    question: "Which AC brands do you service?",
    answer:
      "We service all major AC brands including Daikin, Voltas, LG, Samsung, Hitachi, Mitsubishi, Panasonic, Blue Star, Carrier and O General. Our technicians are trained for both older and latest models of split, window and cassette ACs.",
  },
  {
    question: "Do you offer a service warranty?",
    answer:
      "Yes — every repair job comes with a 30-day service warranty. If the same problem recurs within 30 days of our visit, we will return and fix it at no additional charge. Replacement parts carry the manufacturer's warranty.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major payment methods: cash, UPI (PhonePe, GPay, Paytm, BHIM), credit/debit cards and bank transfers. Payment is collected only after the job is completed to your satisfaction.",
  },
  {
    question: "Do you provide AMC (Annual Maintenance Contracts)?",
    answer:
      "Yes, we offer three AMC plan tiers — Basic (₹1,499/yr), Standard (₹2,499/yr) and Premium (₹3,999/yr). AMC plans include scheduled servicing visits, priority response, discounted repair rates and free gas top-up checks. Visit our Services page for a full comparison.",
  },
  {
    question: "Can you service cassette and VRV ACs?",
    answer:
      "Absolutely. In addition to standard split and window ACs, our technicians are equipped to service cassette ACs, ceiling-mounted ACs, multi-split systems and commercial VRF/VRV systems. Please mention the AC type when you call so we can assign the right specialist.",
  },
  {
    question: "Is there a free inspection / diagnosis charge?",
    answer:
      "We charge a minimal ₹99 visit fee that covers fuel and technician time for the diagnosis. This fee is waived and fully adjusted against the repair cost if you proceed with the service. We believe in transparent, honest pricing — no surprise charges.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-14 md:py-20 bg-[#F4F6F8]" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-gray-500 text-base md:text-lg">
            Got questions? We&apos;ve got answers. Can&apos;t find what you&apos;re looking for?{" "}
            <a
              href="tel:+919876543210"
              className="text-[#1F6FEB] hover:underline font-medium"
            >
              Call us directly.
            </a>
          </p>
        </div>

        <div className="space-y-3" role="list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                role="listitem"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors min-tap"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >
                  <span className="text-[#0B2545] font-semibold text-sm md:text-base pr-4 leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`flex-shrink-0 w-6 h-6 text-[#1F6FEB] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  style={{
                    maxHeight: isOpen ? "500px" : "0",
                    opacity: isOpen ? 1 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.3s ease, opacity 0.25s ease",
                  }}
                >
                  <div className="px-5 pb-5">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
