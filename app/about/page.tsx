import type { Metadata } from "next";
import Link from "next/link";
import CTAStrip from "@/components/CTAStrip";

export const metadata: Metadata = {
  title: "About Us | SS AC Service Point Bangalore",
  description:
    "Learn about SS AC Service Point — Bangalore's trusted AC repair company. Our certified technicians, values and the brands we service.",
};

const team = [
  {
    name: "Suresh Sharma",
    role: "Founder & Lead Technician",
    experience: "18 years experience",
    initials: "SS",
    bio: "Suresh founded SS AC Service Point in 2006 after years of training with top AC manufacturers. He personally oversees quality on every job.",
  },
  {
    name: "Ravi Nair",
    role: "Senior AC Technician",
    experience: "12 years experience",
    initials: "RN",
    bio: "Ravi specialises in VRF/VRV and commercial AC systems. Factory-trained by Daikin and Mitsubishi.",
  },
  {
    name: "Anand Kumar",
    role: "AC Technician",
    experience: "8 years experience",
    initials: "AK",
    bio: "Anand handles split and window AC repairs with a focus on same-day service delivery in South Bangalore.",
  },
  {
    name: "Mohan Singh",
    role: "Installation Specialist",
    experience: "10 years experience",
    initials: "MS",
    bio: "Mohan leads all installation projects, ensuring precise pipe work, correct gas charging and clean finish every time.",
  },
];

const certifications = [
  "Daikin Certified Service Partner",
  "Voltas Authorised Service Centre",
  "LG Trained Technicians",
  "Samsung Climate Solutions Partner",
  "ISHRAE Member (Indian Society of HVAC Engineers)",
  "R32 Handling Certified (Environment Ministry)",
];

const values = [
  {
    icon: "🎯",
    title: "Honesty First",
    description:
      "We diagnose accurately and recommend only what is genuinely needed. No upselling, no unnecessary parts replacement.",
  },
  {
    icon: "⚡",
    title: "Speed & Reliability",
    description:
      "We know AC failure in Bangalore summer is an emergency. 60-minute response is our promise, not just a tagline.",
  },
  {
    icon: "💎",
    title: "Quality Workmanship",
    description:
      "Every repair is done right the first time. If it isn't, we come back at no extra charge — our 30-day warranty guarantees it.",
  },
  {
    icon: "🤝",
    title: "Customer Respect",
    description:
      "We treat every home and office as if it were our own. Clean work, punctual technicians, and courteous communication always.",
  },
];

const brands = [
  { name: "Daikin", color: "bg-blue-50 border-blue-200 text-blue-800" },
  { name: "Voltas", color: "bg-orange-50 border-orange-200 text-orange-800" },
  { name: "LG", color: "bg-red-50 border-red-200 text-red-800" },
  { name: "Samsung", color: "bg-gray-50 border-gray-200 text-gray-800" },
  { name: "Hitachi", color: "bg-red-50 border-red-200 text-red-800" },
  { name: "Mitsubishi", color: "bg-red-50 border-red-200 text-red-800" },
  { name: "Panasonic", color: "bg-blue-50 border-blue-200 text-blue-800" },
  { name: "Blue Star", color: "bg-blue-50 border-blue-200 text-blue-800" },
  { name: "Carrier", color: "bg-blue-50 border-blue-200 text-blue-800" },
  { name: "O General", color: "bg-orange-50 border-orange-200 text-orange-800" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-[#0B2545] py-12 md:py-16" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            About SS AC Service Point
          </h1>
          <p className="text-blue-200 text-base md:text-lg max-w-2xl mx-auto">
            Serving Bangalore families and businesses since 2006. Built on trust, powered by expertise.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="py-14 md:py-20 bg-white" aria-labelledby="story-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 id="story-heading" className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] mb-4">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 text-base leading-relaxed">
                <p>
                  SS AC Service Point was founded in 2006 by Suresh Sharma, a veteran AC technician with nearly two decades of experience working with leading manufacturers across India. Frustrated by the lack of reliable, transparent AC service providers in Bangalore, Suresh set out to build something different.
                </p>
                <p>
                  The name &ldquo;SS&rdquo; represents our core commitment: <strong className="text-[#0B2545]">S</strong>ame-day service and <strong className="text-[#0B2545]">S</strong>atisfaction guaranteed. From a one-man operation serving HSR Layout, we&apos;ve grown into a team of 8 certified technicians covering all major neighbourhoods across Bangalore.
                </p>
                <p>
                  Today, we&apos;ve completed over 3,000 successful service calls, signed 400+ AMC agreements and maintained a 4.9-star Google rating — all built on word-of-mouth referrals and returning customers who trust us to keep their homes cool.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "18+", label: "Years of Experience" },
                { value: "3,000+", label: "Service Calls Completed" },
                { value: "400+", label: "AMC Customers" },
                { value: "4.9★", label: "Google Rating" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#F4F6F8] rounded-2xl p-5 text-center border border-gray-200"
                >
                  <div className="text-3xl font-extrabold text-[#1F6FEB] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 md:py-20 bg-[#F4F6F8]" aria-labelledby="values-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 id="values-heading" className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3">
              Our Values
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
                <div className="text-4xl mb-4" aria-hidden="true">{value.icon}</div>
                <h3 className="text-lg font-bold text-[#0B2545] mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-14 md:py-20 bg-white" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 id="team-heading" className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3">
              Meet Our Team
            </h2>
            <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
              Every technician on our team is certified, background-verified and trained to the highest standards.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <article key={member.name} className="bg-[#F4F6F8] rounded-2xl p-6 text-center border border-gray-100">
                <div className="w-16 h-16 rounded-full bg-[#0B2545] flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {member.initials}
                </div>
                <h3 className="text-base font-bold text-[#0B2545] mb-0.5">{member.name}</h3>
                <p className="text-[#1F6FEB] text-sm font-medium mb-1">{member.role}</p>
                <p className="text-gray-400 text-xs mb-3">{member.experience}</p>
                <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-14 md:py-20 bg-[#F4F6F8]" aria-labelledby="certs-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 id="certs-heading" className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3">
              Certifications &amp; Credentials
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {certifications.map((cert) => (
              <div key={cert} className="bg-white rounded-xl p-4 flex items-center gap-3 border border-gray-200 shadow-sm">
                <div className="w-8 h-8 bg-[#1F6FEB]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-[#1F6FEB]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-[#0B2545]">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands serviced */}
      <section className="py-14 md:py-20 bg-white" aria-labelledby="brands-heading">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 id="brands-heading" className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-3">
              Brands We Service
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              Our technicians are trained and equipped to service all major AC brands available in India.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {brands.map((brand) => (
              <div
                key={brand.name}
                className={`px-5 py-2.5 rounded-full border font-semibold text-sm ${brand.color}`}
              >
                {brand.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTAStrip />
    </>
  );
}
