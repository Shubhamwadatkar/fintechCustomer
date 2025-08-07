import React from "react";
import logo2 from "../assets/logo2.jpg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();

  const handleChange = (e) => {
    const path = e.target.value;
    if (path) {
      navigate(path);
    }
  };

  return (
    <nav className="bg-[#0b0b0b] w-7xl sticky top-0 z-50 py-4 px-4 sm:px-6 rounded-3xl flex flex-row items-center justify-between max-w-7xl mx-auto mt-2 shadow-sm shadow-[#FFD70080] border border-[#FFD70080] transition duration-300">
      {/* Logo + Brand */}
      <div className="flex items-center gap-2 mb-2">
        <img src={logo2} alt="Logo" className="h-10" />
        <span className="bg-gradient-to-r from-[#DAA520] to-[#FFD700] bg-clip-text text-transparent font-semibold text-xl italic tracking-wide hidden sm:inline">
          BandruPay<sup>®</sup>
        </span>
      </div>

      {/* Links */}
      <div className="flex items-center gap-4">
        <Link
          to={"/"}
          className="bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black px-6 py-2 rounded-full font-semibold shadow-md hover:scale-105 hover:bg-[#FFB800] transition duration-300 text-sm sm:text-base"
        >
          Home
        </Link>
        <Link
          to={"/about"}
          className="bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black px-6 py-2 rounded-full font-semibold shadow-md hover:scale-105 hover:bg-[#FFB800] transition duration-300 text-sm sm:text-base"
        >
          About
        </Link>

        <select
          onChange={handleChange}
          className="appearance-none bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black px-6 py-2 rounded-full font-semibold shadow-md hover:scale-105 hover:bg-[#FFB800] transition duration-300 text-sm sm:text-base"
        >
          <option value="">Policy</option>
          <option value="/privacy">Privacy</option>
          <option value="/terms">Terms</option>
        </select>

        <Link
          to={"/contact"}
          className="bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black px-6 py-2 rounded-full font-semibold shadow-md hover:scale-105 hover:bg-[#FFB800] transition duration-300 text-sm sm:text-base"
        >
          Contact Us
        </Link>
      </div>

      {/* Right Side: Login/Register */}
      <div className="flex items-center">
        <button className="bg-gradient-to-r from-[#FFD700] to-[#FFB800] text-black px-6 py-2 rounded-full font-semibold shadow-md hover:scale-105 hover:bg-[#FFB800] transition duration-300 text-sm sm:text-base">
          Login/Register
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
