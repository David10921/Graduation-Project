import React from "react";

function ContactUs() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12 flex items-center justify-center">
      <div className="max-w-xl w-full bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>
        <form className="space-y-5">
          {/* Name */}
          <div>
            <label className="block mb-1 text-sm font-medium">Name</label>
            <input
              type="text"
              className="w-full p-3 rounded bg-black text-white border border-gray-600 focus:outline-none"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium">Email</label>
            <input
              type="email"
              className="w-full p-3 rounded bg-black text-white border border-gray-600 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block mb-1 text-sm font-medium">Phone Number</label>
            <input
              type="tel"
              className="w-full p-3 rounded bg-black text-white border border-gray-600 focus:outline-none"
              placeholder="Enter your phone number"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block mb-1 text-sm font-medium">Message</label>
            <textarea
              className="w-full p-3 rounded bg-black text-white border border-gray-600 focus:outline-none"
              placeholder="Write your message"
              rows="4"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-[#f8f8f0] text-black px-6 py-2 rounded-full hover:scale-105 transition-transform duration-300 shadow"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactUs;
