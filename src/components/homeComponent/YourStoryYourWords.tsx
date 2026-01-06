import React from "react";

// --- Import Image Assets for Icons from src/assets ---
import ko1 from "@/assets/ko1.png";
import kho1 from "@/assets/kho1.png";
import go1 from "@/assets/go1.png";
import gho1 from "@/assets/gho1.png";
// ----------------------------------------------------

type PrivacyCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const PrivacyCard: React.FC<PrivacyCardProps> = ({
  icon,
  title,
  description,
}) => (
  <div className="flex  flex-col items-center text-center p-6 transition-all duration-300 hover:scale-105 hover:-translate-y-2 cursor-pointer group">
    {/* Icon Container: Centered, fixed size, and styled background */}
    <div className="flex items-center justify-center w-18 h-18 mb-5 bg-[#E5EFF3] rounded-2xl text-teal-800 transition-all duration-300 group-hover:bg-[#D0E4EB] group-hover:shadow-lg">
      {/* Logic to render either an <img> tag for imported assets or the JSX ReactNode (e.g., SVG) */}
      {typeof icon === "string" ? (
        <img
          src={icon}
          alt={`${title} Icon`}
          className="w-16 h-16 object-contain transition-transform duration-300 group-hover:scale-110" // Constrain the image size
        />
      ) : (
        <div className="w-8 h-8 text-teal-800 transition-transform duration-300 group-hover:scale-110">
          {icon}
        </div>
      )}
    </div>
    <h3 className="text-lg md:text-xl lg:text-2xl font-lora text-[#0A0A0A] mb-3 transition-colors duration-300 group-hover:text-[#0C3D3D]">
      {title}
    </h3>
    <p className="text-sm md:text-base text-[#25252B] max-w-xs">
      {description}
    </p>
  </div>
);

export default function YourStoryYourWords() {
  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-28 bg-white px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]  text-center">
        {/* Section heading - Responsive sizing */}
        <h2 className="text-[28px] sm:text-3xl md:text-4xl lg:text-5xl font-lora font-light text-gray-900 mb-3 sm:mb-4 px-4">
          Your story. Your words. Your privacy.
        </h2>
        <p className="text-sm sm:text-base md:text-lg font-inter text-[#25252B] max-w-2xl mx-auto mb-12 sm:mb-14 md:mb-16 px-4">
          We believe your memories deserve the highest level of protection and
          respect.
        </p>

        {/* Cards grid - Fully Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-8 sm:gap-y-10 ">
          <PrivacyCard
            icon={ko1}
            title="Privacy first"
            description="Your data belongs to you. We never sell or share it."
          />

          <PrivacyCard
            icon={kho1}
            title="Secure storage"
            description="Your memories are protected with industry-standard encryption."
          />

          <PrivacyCard
            icon={go1}
            title="Human touch, technology to support"
            description="Narratus uses the latest technology to help organise, write and polish, but you remain the author of your story."
          />

          <PrivacyCard
            icon={gho1}
            title="Go at your pace"
            description="There's no deadline. Record memories whenever you're ready."
          />
        </div>
      </div>
    </section>
  );
}
