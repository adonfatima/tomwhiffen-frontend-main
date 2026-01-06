//import React from "react";
import GiftIcon from "@/assets/gift.png"; // Make sure this image exists
import rainbo from "@/assets/RAINBO.png";
import { useNavigate } from "react-router-dom";

export default function MakeSureYourStoryDoesnot() {
  const navigate = useNavigate();
  return (
    <section
      className="py-16 md:py-20 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundColor: "#FFD467",
        backgroundImage: `url(${rainbo})`, // <-- Add your image path here
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-lora w-full md:w-[80%] mx-auto font-light text-[#284F5C] mb-4 md:mb-6 leading-tight">
          Make sure your story doesn't go untold with Narratus
        </h2>

        {/* Subtext */}
        <p className="text-base md:text-lg text-gray-700 font-inter w-[50%] mx-auto  mb-8 md:mb-10 leading-relaxed">
          Capture your memories today, and preserve them as a legacy for
          generations to cherish
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center sm:space-x-4 space-y-4 sm:space-y-0">
          {/* Get Started Button */}
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center cursor-pointer justify-center rounded-[10px] font-medium shadow-lg hover:opacity-90  w-[138px] h-[52px]   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
            style={{
              padding: "14px 24px",
              gap: "10px",
              background: "#284F5C",
              color: "#FDFDFE",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "150%",
              letterSpacing: "0.5%",
              verticalAlign: "middle",
            }}
          >
            Get Started
          </button>

          {/* Give as a Gift Button */}
          <button
            // onClick={() => navigate("/dashboard")}
            className="flex items-center cursor-pointer justify-center rounded-[10px] shadow-lg hover:bg-gray-50  w-40 h-[52px]   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
            style={{
              padding: "14px 16px",
              gap: "4px",
              background: "#FDFDFE",
              color: "#284F5C",
              fontFamily: "Family/Family Body, sans-serif",
              fontWeight: 500,
              fontSize: "16px",
              lineHeight: "150%",
              letterSpacing: "0.5%",
            }}
          >
            <img
              src={GiftIcon}
              alt="Gift icon"
              className="w-5 h-5 mr-2 object-contain"
            />
            Give as a gift
          </button>
        </div>
      </div>
    </section>
  );
}
