import React, { useState } from "react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-[#000000] text-white flex justify-center items-start pt-12">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 bg-[#1a1a1a] rounded-xl p-10 shadow-lg border border-yellow-600">
        {/* Left - Contact Info */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold mb-6 text-yellow-400">
            Contact Information
          </h2>

          <div className="flex items-start gap-3 mb-4">
            <span className="text-xl text-yellow-400">📞</span>
            <div>
              <p>+91 7997991899</p>
              <p className="text-sm text-gray-400">
                (10 A.M to 6 P.M) on all working days
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 mb-4">
            <span className="text-xl text-yellow-400">📧</span>
            <div>
              <p className="break-all">contact@bandarupay.com</p>
              <p className="text-sm text-gray-400">(24/7)</p>
            </div>
          </div>

          <div className="flex items-start gap-3 mb-4">
            <span className="text-xl text-yellow-400">📍</span>
            <div>
              <p>
                NK TAX CONSULTANCY SERVICES Dr No: 7-15/62, Ground Floor, Plot
                No 62,
              </p>
              <p>
                Road No 4 , Sector 2D , Alkapoor Township, Manikonda Jagir,
                Hyderabad city,
              </p>
              <p>Ranga Reddy district, TELANGANA state PIN CODE: 500089.</p>
            </div>
          </div>
        </div>

        {/* Right - Form */}
        <form className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold block mb-1 text-yellow-400">
                FIRST NAME
              </label>
              <input
                type="text"
                placeholder="Jane"
                className="w-full bg-transparent border-b border-yellow-400 outline-none py-1 placeholder-gray-500"
              />
            </div>
            <div>
              <label className="text-sm font-semibold block mb-1 text-yellow-400">
                LAST NAME
              </label>
              <input
                type="text"
                placeholder="Doe"
                className="w-full bg-transparent border-b border-yellow-400 outline-none py-1 placeholder-gray-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-semibold block mb-1 text-yellow-400">
                EMAIL
              </label>
              <input
                type="email"
                placeholder="jane@exp.com"
                className="w-full bg-transparent border-b border-yellow-400 outline-none py-1 placeholder-gray-500"
              />
            </div>
            <div>
              <label className="text-sm font-semibold block mb-1 text-yellow-400">
                PHONE NUMBER
              </label>
              <input
                type="tel"
                placeholder="98xxxxxxxx"
                className="w-full bg-transparent border-b border-yellow-400 outline-none py-1 placeholder-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold block mb-1 text-yellow-400">
              YOUR MESSAGE
            </label>
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full bg-transparent border-b border-yellow-400 outline-none py-1 placeholder-gray-500 resize-none"
            />
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-semibold px-6 py-2 rounded-md hover:scale-105 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
