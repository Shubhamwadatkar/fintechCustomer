import React from "react";
import bhratc from "../assets/bhratc.png";
import bharatc from "../assets/bharatc.png";
import axis3 from "../assets/axis3.png";
import idfc from "../assets/idfc.jpg";
import razurepay from "../assets/razurepay.png";
import nk1 from "../assets/nk1.png";
import aarohi from "../assets/aarohi.jpg";
import hostinger from "../assets/hostinger.png";
import rbl1 from "../assets/rbl1.png";
import firewing1 from "../assets/firewing1.png";

const partners = [
  { name: "Bharat Connect", logo: bharatc },
  { name: "Axis Bank", logo: axis3 },
  { name: "IDFC First Bank", logo: idfc },
  { name: "Razure", logo: razurepay },
  { name: "NK1", logo: nk1 },
  { name: "Aarohi", logo: aarohi },
  { name: "Hostinger", logo: hostinger },
  { name: "RBL Bank", logo: rbl1 },
  { name: "Firewing Tech", logo: firewing1 },
];

const Partner = () => {
  return (
    <div className="w-full py-12 px-4 sm:px-8 overflow-hidden relative bg-black transition-colors duration-300">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-[#DAA520] to-[#FFD700]">
        Our Partners
      </h2>

      {/* Marquee Background Strip */}
      <div className="absolute top-[50%] mt-10 left-0 w-full h-32 -translate-y-1/2 blur-md opacity-10 z-0 bg-black"></div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee gap-16 items-center whitespace-nowrap">
          {partners.concat(partners).map((partner, index) => (
            <img
              key={index}
              src={partner.logo}
              alt={partner.name}
              className="h-14 md:h-16 object-contain hover:scale-105 transition-all duration-300 ease-in-out shadow-md rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partner;
