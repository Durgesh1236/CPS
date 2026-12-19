import React, { useState } from 'react';

const ContactUs = () => {
  const [form, setForm] = useState({ name: '', mobile: '', message: '' });
  const [success, setSuccess] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    setSuccess(true);
    setForm({ name: '', mobile: '', message: '' });
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="flex items-center justify-center bg-[#F7F3EA] px-4 py-10 sm:py-14">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-25px_rgba(27,42,74,0.35)] md:grid-cols-[0.75fr_1.25fr]">
        <div className="bg-[#1B2A4A] p-6 text-white sm:p-8">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5A623]">Admissions & enquiries</span>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Let's talk about your child's future</h2>
          <p className="mt-3 text-sm leading-6 text-white/75">Send an enquiry and our school team will get back to you.</p>
          <div className="mt-6 space-y-3 text-sm">
            <p><strong className="text-[#F5A623]">Address:</strong> Kalyanpur, Samastipur, Bihar</p>
            <p><strong className="text-[#F5A623]">Director:</strong> +91 9801496128</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#1B2A4A] sm:text-2xl">Send us a message</h2>
          <div>
            <label className="block text-gray-700 mb-1" htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1" htmlFor="mobile">Mobile Number</label>
            <input
              id="mobile"
              name="mobile"
              type="tel"
              value={form.mobile}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
              required
              pattern="[0-9]{10}"
              maxLength={10}
            />
          </div>
          <div>
            <label className="block text-gray-700 mb-1" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
              rows={4}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            Send Message
          </button>
        </form>
        {success && (
          <div className="mt-6 p-4 bg-green-100 text-green-700 rounded text-center font-semibold">
            Message sent successfully!<br />
            School member will contact you shortly.
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactUs;