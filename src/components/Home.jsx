import React, { useState, useEffect } from "react";
import {
  FaCreditCard,
  FaBolt,
  FaMoneyCheckAlt,
  FaMobileAlt,
  FaSatelliteDish,
  FaShieldAlt,
  FaPhone,
  FaGlobe,
  FaBurn,
  FaMobile,
} from "react-icons/fa";
import { TbGasStation } from "react-icons/tb";
import { HiArrowNarrowRight } from "react-icons/hi";
import { BsQrCodeScan } from "react-icons/bs";
import { motion } from "framer-motion";
import bharatc from "../assets/bharatc.png";
import Partners from "../components/Partners";

// Simulated fetch for services
const fetchServiceItems = () =>
  Promise.resolve([
    { label: "Credit Card", icon: <FaCreditCard color="#FFD700" /> },
    { label: "Electricity Bill", icon: <FaBolt color="#FFD700" /> },
    { label: "FASTag", icon: <BsQrCodeScan color="#FFD700" /> },
    { label: "LPG", icon: <TbGasStation color="#FFD700" /> },
    { label: "Loan EMI", icon: <FaMoneyCheckAlt color="#FFD700" /> },
    { label: "Mobile Postpaid", icon: <FaMobileAlt color="#FFD700" /> },
    { label: "DTH Recharge", icon: <FaSatelliteDish color="#FFD700" /> },
    { label: "Insurance", icon: <FaShieldAlt color="#FFD700" /> },
    { label: "Landline", icon: <FaPhone color="#FFD700" /> },
    { label: "Broadband", icon: <FaGlobe color="#FFD700" /> },
    { label: "Piped Gas", icon: <FaBurn color="#FFD700" /> },
    { label: "Prepaid", icon: <FaMobile color="#FFD700" /> },
  ]);

// Reusable Tile Component
const Tile = ({ icon, label }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="flex flex-col items-center justify-center rounded-xl p-4 bg-[#111111] text-[#F5F5F5] hover:shadow-md cursor-pointer transition-all duration-200 hover:text-yellow-500"
  >
    <div className="text-3xl sm:text-4xl mb-2">{icon}</div>
    <p className="text-xs sm:text-sm font-medium text-center">{label}</p>
  </motion.div>
);

const Home = () => {
  const [serviceItems, setServiceItems] = useState([]);

  useEffect(() => {
    fetchServiceItems().then(setServiceItems);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black text-white transition-colors duration-300">
      <main className="flex flex-col lg:flex-row gap-6 py-10 px-4 max-w-7xl mx-auto">
        {/* Right Section: Recharge & Pay Bills */}
        <section className="flex-1 rounded-xl p-6 shadow bg-[#1a1a1a]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg text-yellow-500">
              Recharge & Pay Bills
            </h2>
            <img src={bharatc} alt="Bharat Connect" className="h-8" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
            {serviceItems.map((item, index) => (
              <Tile key={index} icon={item.icon} label={item.label} />
            ))}

            {/* View All */}
            <Tile
              icon={<HiArrowNarrowRight color="#FFD700" />}
              label="View All"
            />
          </div>
        </section>
      </main>

      {/* Partners Section */}
      <section className="bg-black text-white">
        <Partners />
      </section>
    </div>
  );
};

export default Home;
