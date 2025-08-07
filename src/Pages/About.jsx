import React from "react";
import mobile4 from "../assets/mobile4.png";
// If you saved the contact section image locally, you can import it too if needed

const About = () => {
  return (
    <div className="bg-gradient-to-b from-black to-black text-yellow-400 min-h-screen font-sans">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center max-w-full mx-auto animate-fade-in bg-gradient-to-b from-via-gray-900 via-gray-900 to-via-gray-900">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-yellow-400 to-yellow-200 text-transparent bg-clip-text drop-shadow-lg">
          About Us
        </h1>
        <p className="text-xl text-yellow-200 leading-relaxed tracking-wide">
          We are on a mission to make digital transactions effortless for
          everyone.
        </p>
      </section>

      {/* Our Story */}
      <section className="py-16 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="animate-slide-in-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-yellow-300">
            Our Story
          </h2>
          <p className="text-yellow-200 text-lg leading-7">
            Our platform is designed to provide a seamless, fast, and secure
            experience for mobile recharges, utility bill payments, and credit
            card settlements. With user-friendly navigation, instant processing,
            and top-notch security, we ensure that your payments are smooth,
            stress-free, and protected at all times. No long queues, no hidden
            charges—just a reliable digital payment solution at your fingertips.
          </p>
        </div>
        <div className="h-64 md:h-full flex items-center justify-center animate-fade-in delay-200 shadow-lg overflow-hidden">
          <img
            src={mobile4}
            alt="App Preview"
            className="max-h-60 md:max-h-[500px] w-auto object-contain"
          />
        </div>
      </section>

      {/* Our Story Reversed */}
      <section className="py-16 px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="h-64 md:h-full flex items-center justify-center animate-fade-in delay-200 shadow-lg overflow-hidden">
          <img
            src={mobile4}
            alt="App Preview"
            className="max-h-60 md:max-h-[500px] w-auto object-contain"
          />
        </div>
        <div className="animate-slide-in-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-yellow-300">
            Smart Experience
          </h2>
          <p className="text-yellow-200 text-lg leading-7">
            We ensure that your payments are smooth, stress-free, and protected
            at all times. No long queues, no hidden charges—just a reliable
            digital payment solution at your fingertips.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 text-center bg-gradient-to-br from-black via-gray-800 to-black">
        <h2 className="text-4xl font-semibold mb-12 text-yellow-300 animate-fade-in">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {[
            { title: "Fast Payments", icon: "⚡" },
            { title: "Real Cashback", icon: "💰" },
            { title: "User-Friendly App", icon: "📱" },
            { title: "Secure & Reliable", icon: "🔒" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-black border border-yellow-500 p-6 rounded-2xl shadow-xl hover:scale-105 hover:shadow-yellow-500/30 transition-transform duration-300 ease-in-out animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-yellow-200">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 bg-gradient-to-b from-black via-gray-900 to-black text-white">
        <h3 className="text-3xl md:text-4xl font-semibold mb-6 text-yellow-300 animate-fade-in-up">
          Ready to experience?
        </h3>

        <a
          href="/contact"
          className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-3 px-8 rounded-full transition-transform hover:scale-105 active:scale-95 shadow-xl animate-fade-in-up delay-200"
        >
          Contact Us
        </a>

        <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
          <div className="bg-white/5 p-6 rounded-xl shadow-lg backdrop-blur-sm border border-white/10 transition-transform hover:scale-105 animate-fade-in-up delay-300">
            <h3 className="text-xl font-bold mb-2 text-yellow-300">Address</h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              NK TAX CONSULTANCY SERVICES <br />
              Dr No: 7-15/62, Ground Floor, Plot No 62,
              <br />
              Road No 4, Sector 2D, Alkapoor Township,
              <br />
              Manikonda Jagir, Hyderabad city,
              <br />
              Ranga Reddy district, TELANGANA
              <br />
              PIN CODE: 500089
              <br />
              Landmark: Near Anuhar Colors Apartment
            </p>
          </div>

          <div className="bg-white/5 p-6 rounded-xl shadow-lg backdrop-blur-sm border border-white/10 transition-transform hover:scale-105 animate-fade-in-up delay-500">
            <h3 className="text-xl font-bold mb-2 text-yellow-300">Contact</h3>
            <p className="text-gray-200 text-sm">contact@bandarupay.com</p>
            <p className="text-gray-200 text-sm mt-2">+91 7997991899</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      {/* <section className="bg-white text-black py-20 px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-green-100 text-green-600 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
            Contact
          </span>
          <h2 className="text-4xl font-bold mt-4 text-blue-900">Contact Us</h2>
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-blue-800 mb-2">Address</h3>
            <p className="text-gray-800">
              NK TAX CONSULTANCY SERVICES <br />
              Dr No: 7-15/62, Ground Floor, Plot No 62,
              <br />
              Road No 4, Sector 2D, Alkapoor Township,
              <br />
              Manikonda Jagir, Hyderabad city,
              <br />
              Ranga Reddy district, TELANGANA
              <br />
              PIN CODE: 500089
              <br />
              Land Mark: Near Anuhar Colors Apartment
            </p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-bold text-blue-800 mb-2">Contact</h3>
            <p className="text-gray-800">contact@bandarupay.com</p>
            <p className="text-gray-800">+91 7997991899</p>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default About;
