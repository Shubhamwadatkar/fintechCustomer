import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdLocationOn, MdEmail, MdCall } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="w-full py-12 px-6 sm:px-10 lg:px-20 overflow-hidden bg-black text-white transition-all duration-300 font-sans">
      <hr className="border-gray-700 mb-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {/* Useful Links */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Useful Links</h2>
          <ul className="space-y-3 text-base sm:text-lg">
            <li>
              <a
                href="#"
                className="hover:underline hover:text-blue-500 transition duration-300 ease-in-out"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:underline hover:text-blue-500 transition duration-300 ease-in-out"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:underline hover:text-blue-500 transition duration-300 ease-in-out"
              >
                Contact Us
              </a>
            </li>
          </ul>

          <div className="flex flex-col items-center justify-start md:items-start mt-8">
            <div className="flex items-center justify-center md:justify-start space-x-4 mb-6">
              <a href="#" className="hover:scale-110 transition-all">
                <FaInstagram className="text-3xl bg-white rounded-full p-1 text-black" />
              </a>
              <a href="#" className="hover:scale-110 transition-all">
                <FaFacebookF className="text-3xl bg-white rounded-full p-1 text-black" />
              </a>
              <a href="#" className="hover:scale-110 transition-all">
                <FaTwitter className="text-3xl bg-white rounded-full p-1 text-black" />
              </a>
              <a href="#" className="hover:scale-110 transition-all">
                <FaLinkedinIn className="text-3xl bg-white rounded-full p-1 text-black" />
              </a>
            </div>
          </div>
        </div>

        {/* Policies */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Policies</h2>
          <ul className="space-y-3 text-base sm:text-lg">
            <li>
              <a
                href="#"
                className="hover:underline hover:text-blue-500 transition duration-300 ease-in-out"
              >
                Terms & Conditions
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:underline hover:text-blue-500 transition duration-300 ease-in-out"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="#"
                className="hover:underline hover:text-blue-500 transition duration-300 ease-in-out"
              >
                Refund & Cancellation Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Address */}
        <div className="text-center md:text-left col-span-1">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            Contact & Address
          </h2>
          <ul className="space-y-4 text-base sm:text-lg leading-relaxed">
            <li className="flex items-start justify-center md:justify-start">
              <MdLocationOn className="mt-1 mr-2 text-2xl" />
              <div>
                <p>
                  NK TAX CONSULTANCY SERVICES Dr No: 7-15/62, Ground Floor, Plot
                  No 62,
                </p>
                <p>Road No 4 , Sector 2D , Alkapoor Township, </p>
                <p>Manikonda Jagir, Hyderabad city, Ranga Reddy district,</p>
                <p>TELANGANA state PIN CODE: 500089</p>
              </div>
            </li>
            <li className="flex items-center justify-center md:justify-start">
              <MdEmail className="mr-2 text-2xl" />
              contact@bandarupay.com (24×7)
            </li>
            <li className="flex items-start justify-center md:justify-start">
              <MdCall className="mr-2 mt-1 text-2xl" />
              <div>
                +91 7997991899
                <br />
                Available: 10 AM – 6 PM (Mon–Sat)
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="text-center text-gray-400 mt-10 text-sm sm:text-base px-4 leading-relaxed">
        We are on a mission to make digital transactions effortless for
        everyone. Our platform is designed to provide a seamless, fast, and
        secure experience for mobile recharges, utility bill payments, and
        credit card settlements.
      </div>
    </footer>
  );
};

export default Footer;
