"use client";

import { useState } from "react";

const offices = [
  {
    city: "Copenhagen",
    name: "BIG København",
    address: ["Amerikas Plads 15", "1404 Copenhagen K", "Denmark"],
    phone: "+45 72 21 72 72",
  },
  {
    city: "New York",
    name: "BIG NYC",
    address: ["251 Lexington Avenue", "New York, NY 10016", "USA"],
    phone: "+1 212 433 3750",
  },
];

const enquiryTypes = [
  "New Project",
  "Press & Media",
  "Careers",
  "Research & Academia",
  "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organisation: "",
    enquiry: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-24 md:pt-32 pb-24">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        {/* Header */}
        <div className="mb-20 border-b border-gray-200 pb-10">
          <h1 className="text-6xl font-bold tracking-tight">CONTACT</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">

          {/* Left — offices + email */}
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-10">Offices</p>

            <div className="space-y-12 mb-16">
              {offices.map((office) => (
                <div key={office.city}>
                  <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">{office.city}</p>
                  <p className="font-semibold mb-1">{office.name}</p>
                  {office.address.map((line) => (
                    <p key={line} className="text-gray-500 text-sm leading-6">{line}</p>
                  ))}
                  <p className="text-sm text-gray-500 mt-1">{office.phone}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-10">
              <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">General enquiries</p>
              <a
                href="mailto:hello@big.dk"
                className="text-sm hover:opacity-50 transition-opacity"
              >
                hello@big.dk
              </a>
            </div>

            <div className="border-t border-gray-200 pt-10 mt-10">
              <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">Press</p>
              <a
                href="mailto:press@big.dk"
                className="text-sm hover:opacity-50 transition-opacity"
              >
                press@big.dk
              </a>
            </div>
          </div>

          {/* Right — form */}
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-10">Send a message</p>

            {submitted ? (
              <div className="border-t border-gray-200 pt-10">
                <p className="text-2xl font-bold mb-4">Thank you.</p>
                <p className="text-gray-500 text-sm">
                  We have received your message and will be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                      Name <span className="text-[#D62828]">*</span>
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full border-b border-gray-300 focus:border-black outline-none py-2 text-sm bg-transparent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                      Email <span className="text-[#D62828]">*</span>
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="w-full border-b border-gray-300 focus:border-black outline-none py-2 text-sm bg-transparent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Organisation
                  </label>
                  <input
                    name="organisation"
                    value={form.organisation}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 focus:border-black outline-none py-2 text-sm bg-transparent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Enquiry type <span className="text-[#D62828]">*</span>
                  </label>
                  <select
                    name="enquiry"
                    value={form.enquiry}
                    onChange={handleChange}
                    required
                    className="w-full border-b border-gray-300 focus:border-black outline-none py-2 text-sm bg-transparent transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select —</option>
                    {enquiryTypes.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">
                    Message <span className="text-[#D62828]">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full border-b border-gray-300 focus:border-black outline-none py-2 text-sm bg-transparent transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#D62828] text-white text-xs uppercase tracking-wider px-8 py-4 hover:opacity-80 transition-opacity"
                >
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
