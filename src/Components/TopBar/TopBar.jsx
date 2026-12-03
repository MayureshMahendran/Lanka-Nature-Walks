import React, { useState } from "react";
import { Mail, Phone, MapPin, X } from "lucide-react";

const TopBar = () => {
  const [visible, setVisible] = useState(true);

  return (
    <div className="bg-primary text-white px-6 py-3 relative z-50 shadow-md rounded-br-full">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm sm:text-base">
        {/* Contact Info */}
        <div className="flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2">
            <Mail size={18} className="text-white" />
            <span>contact@example.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone size={18} className="text-[rgb(22,163,74)]" />
            <span>+94 77 123 4567</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-[rgb(22,163,74)]" />
            <span>Colombo, Sri Lanka</span>
          </div>
        </div>

        {/* Close Button */}
        {/* <button
          onClick={() => setVisible(false)}
          className="absolute top-2 right-3 text-white hover:text-[rgb(22,163,74)] transition"
          aria-label="Close"
        >
          <X size={20} />
        </button> */}
      </div>
    </div>
  );
};

export default TopBar;
