"use client";

import { useState } from "react";
import CTAStrip from "@/components/CTAStrip";

const serviceTypes = [
  "Select a service...",
  "AC Repair",
  "Gas Refilling",
  "AC Installation",
  "Deep Cleaning",
  "AMC Plan Enquiry",
  "Shift / Uninstall",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name.";
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Please enter a valid 10-digit Indian mobile number.";
    }
    if (!formData.service || formData.service === "Select a service...") {
      newErrors.service = "Please select a service type.";
    }
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    // In production, send to API endpoint
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  return (
    <>
      {/* Page header */}
      <section className="bg-[#0B2545] py-12 md:py-16" aria-label="Page header">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-blue-200 text-base md:text-lg max-w-2xl mx-auto">
            Get in touch for same-day AC service in Bangalore. We respond within minutes.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-[#F4F6F8]" aria-labelledby="contact-heading">
        <div className="max-w-7xl mx-auto px-4">
          <h2 id="contact-heading" className="sr-only">Contact information and enquiry form</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left: contact info */}
            <div>
              <h2 className="text-2xl font-bold text-[#0B2545] mb-6">Get In Touch</h2>

              <div className="space-y-4 mb-8">
                {/* Phone */}
                <div className="bg-white rounded-2xl p-5 border border-gray-200 flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#1F6FEB]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#1F6FEB]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">Phone</div>
                    <a href="tel:+919876543210" className="text-[#0B2545] font-bold text-lg hover:text-[#1F6FEB] transition-colors">
                      +91 98765 43210
                    </a>
                    <div className="text-gray-400 text-xs mt-0.5">Mon–Sat 8AM–8PM, Sun 9AM–6PM</div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="bg-white rounded-2xl p-5 border border-gray-200 flex items-start gap-4">
                  <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">WhatsApp</div>
                    <a
                      href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20AC%20repair%20service"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B2545] font-bold text-lg hover:text-green-600 transition-colors"
                    >
                      +91 98765 43210
                    </a>
                    <div className="text-gray-400 text-xs mt-0.5">Typically replies within 5 minutes</div>
                  </div>
                </div>

                {/* Address */}
                <div className="bg-white rounded-2xl p-5 border border-gray-200 flex items-start gap-4">
                  <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#FF6A3D]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">Address</div>
                    <address className="text-[#0B2545] font-semibold text-sm not-italic leading-relaxed">
                      SS AC Service Point<br />
                      27, 2nd Cross, Service Road<br />
                      HSR Layout, Bangalore<br />
                      Karnataka — 560102
                    </address>
                  </div>
                </div>

                {/* Hours */}
                <div className="bg-white rounded-2xl p-5 border border-gray-200 flex items-start gap-4">
                  <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[#1F6FEB]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-1">Working Hours</div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm gap-6">
                        <span className="text-gray-500">Monday – Saturday</span>
                        <span className="text-[#0B2545] font-semibold">8:00 AM – 8:00 PM</span>
                      </div>
                      <div className="flex justify-between text-sm gap-6">
                        <span className="text-gray-500">Sunday</span>
                        <span className="text-[#0B2545] font-semibold">9:00 AM – 6:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.0547!2d77.6437!3d12.9116!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU0JzQxLjgiTiA3N8KwMzgnMzcuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SS AC Service Point location on Google Maps"
                />
              </div>
            </div>

            {/* Right: enquiry form */}
            <div>
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-[#0B2545] mb-1">
                  Send an Enquiry
                </h2>
                <p className="text-gray-400 text-sm mb-6">
                  We&apos;ll call you back within 15 minutes.
                </p>

                {submitted ? (
                  <div className="text-center py-10">
                    <div className="text-5xl mb-4" aria-hidden="true">✅</div>
                    <h3 className="text-xl font-bold text-[#0B2545] mb-2">
                      Enquiry Received!
                    </h3>
                    <p className="text-gray-500 text-sm">
                      Thank you, {formData.name}! We&apos;ll call you at{" "}
                      <strong>{formData.phone}</strong> within 15 minutes to confirm your booking.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", phone: "", service: "", message: "" });
                      }}
                      className="mt-6 text-[#1F6FEB] font-medium text-sm hover:underline"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate aria-label="Service enquiry form">
                    <div className="space-y-4">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                        >
                          Full Name <span className="text-red-500" aria-hidden="true">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Priya Sharma"
                          required
                          aria-required="true"
                          aria-describedby={errors.name ? "name-error" : undefined}
                          className={`w-full px-4 py-3 rounded-xl border text-[#0B2545] placeholder-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] transition-shadow ${
                            errors.name
                              ? "border-red-400 bg-red-50"
                              : "border-gray-200 bg-[#F4F6F8] focus:bg-white"
                          }`}
                          style={{ minHeight: "48px" }}
                        />
                        {errors.name && (
                          <p id="name-error" className="text-red-500 text-xs mt-1" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                        >
                          Mobile Number <span className="text-red-500" aria-hidden="true">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="10-digit mobile number"
                          required
                          aria-required="true"
                          aria-describedby={errors.phone ? "phone-error" : undefined}
                          inputMode="tel"
                          className={`w-full px-4 py-3 rounded-xl border text-[#0B2545] placeholder-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] transition-shadow ${
                            errors.phone
                              ? "border-red-400 bg-red-50"
                              : "border-gray-200 bg-[#F4F6F8] focus:bg-white"
                          }`}
                          style={{ minHeight: "48px" }}
                        />
                        {errors.phone && (
                          <p id="phone-error" className="text-red-500 text-xs mt-1" role="alert">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {/* Service type */}
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                        >
                          Service Type <span className="text-red-500" aria-hidden="true">*</span>
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          aria-required="true"
                          aria-describedby={errors.service ? "service-error" : undefined}
                          className={`w-full px-4 py-3 rounded-xl border text-[#0B2545] text-sm focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] transition-shadow appearance-none ${
                            errors.service
                              ? "border-red-400 bg-red-50"
                              : "border-gray-200 bg-[#F4F6F8] focus:bg-white"
                          }`}
                          style={{ minHeight: "48px" }}
                        >
                          {serviceTypes.map((type) => (
                            <option key={type} value={type === "Select a service..." ? "" : type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.service && (
                          <p id="service-error" className="text-red-500 text-xs mt-1" role="alert">
                            {errors.service}
                          </p>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="message"
                          className="block text-sm font-semibold text-[#0B2545] mb-1.5"
                        >
                          Message{" "}
                          <span className="text-gray-400 font-normal">(optional)</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Describe the issue, AC brand/model, location in Bangalore..."
                          rows={4}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#F4F6F8] focus:bg-white text-[#0B2545] placeholder-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1F6FEB] transition-shadow resize-none"
                        />
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        className="w-full bg-[#FF6A3D] hover:bg-orange-500 active:bg-orange-600 text-white font-bold text-base py-4 rounded-xl transition-colors shadow-md hover:shadow-lg min-tap"
                      >
                        Send Enquiry — We&apos;ll Call Back in 15 Min
                      </button>

                      <p className="text-gray-400 text-xs text-center">
                        Or call us directly:{" "}
                        <a href="tel:+919876543210" className="text-[#1F6FEB] font-medium hover:underline">
                          +91 98765 43210
                        </a>
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTAStrip />
    </>
  );
}
