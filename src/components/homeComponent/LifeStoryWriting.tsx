import React from "react";

// --- Import Image Assets for Icons ---
// Assuming these paths are correct relative to your project structure
import ko from "@/assets/ko.png";
import kho from "@/assets/kho.png";
import go from "@/assets/go.png";
import gho from "@/assets/gho.png";
import yo from "@/assets/yo.png";
import cho from "@/assets/cho.png";
// ------------------------------------

type CardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const FeatureCard: React.FC<CardProps> = ({ icon, title, description }) => (
  <div
    className="flex flex-col font-lora justify-start h-full w-full bg-[#F6F2EBE5] rounded-2xl px-6 pt-8 pb-12 transition-all duration-300 hover:shadow-xl hover:scale-105 hover:-translate-y-1 cursor-pointer"
    style={{
      fontWeight: 400,
      fontSize: "16px",
      lineHeight: "150%",
      letterSpacing: "0%",
    }}
  >
    {/* Icon Container - Changed to use <img> for the imported asset */}
    <div className="mb-6 h-10 w-10 flex items-center justify-start transition-transform duration-300 group-hover:scale-110">
      {/* If the icon prop is an image source (string), render an <img> */}
      {typeof icon === "string" ? (
        <img
          src={icon}
          alt={`${title} Icon`}
          className="h-10 w-10 object-contain text-[#0C3D3D]"
        />
      ) : (
        // If the icon prop is still a ReactNode (like an SVG or component), render it
        <div className="text-[#0C3D3D] h-10 w-10">{icon}</div>
      )}
    </div>

    <h3 className="text-2xl font-lora text-[#0C3D3D] mb-3 leading-snug">
      {title}
    </h3>
    <p className="text-[#3A3A3A] font-inter text-base">{description}</p>
  </div>
);

export default function LifeStory() {
  return (
    <section
      id="life-story"
      className="w-full bg-[#FDFBF9] flex flex-col items-center py-12   md:py-16 lg:py-20 xl:py-20 "
    >
      <div className="text-center mb-12 sm:mb-16 lg:mb-20 w-full max-w-[1400px]">
        <h2 className="text-[32px] sm:text-[36px] md:text-[42px] lg:text-5xl font-lora font-light text-[#0C3D3D] mb-4 leading-[120%] px-4">
          Life story writing made simple
        </h2>
        <p className="text-sm sm:text-base font-inter text-[#3A3A3A] w-full md:max-w-[70%] lg:max-w-[60%] xl:max-w-[50%] mx-auto mt-4 sm:mt-6 px-4">
          Narratus doesn't just record your memories, it helps you to remember
          more, guides you to express them fully, and shapes them into a
          beautiful story you and your family will treasure.
        </p>
      </div>

      {/* 6 Feature Boxes - RESPONSIVE WITH HOVER */}
      <div
        className="
          w-full max-w-[1440px]
          grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
          gap-4 sm:gap-5 md:gap-6
          justify-items-stretch
          px-4 xl:px-0
           
          
        "
      >
        <FeatureCard
          icon={ko}
          title="Deep Memory Prompt"
          description="Thoughtful, personalised questions help you to recall even the stories you may have forgotten."
        />
        <FeatureCard
          icon={kho}
          title="Follow-Up Questions"
          description="Like a good conversation, we ask the right things to bring out details, people, and feelings."
        />
        <FeatureCard
          icon={go}
          title="Personal Voice Preservation"
          description="Your story stays in your words. Narratus does the hard work with the writing, while protecting your tone and personality."
        />
        <FeatureCard
          icon={gho}
          title="Family Collaboration"
          description="Invite loved ones to read along, ask questions, and add their own reflections or photos. Your story can become a shared journey, enriched by the people who know you best."
        />
        <FeatureCard
          icon={yo}
          title="Automatic Story Organisation"
          description="Each response becomes part of your private memory map. Over time, watch these build into chapters."
        />
        <FeatureCard
          icon={cho}
          title="Your story, forever"
          description="Keep updating your story at your own pace. When you're ready, Narratus turns memories into your complete life story. Share digitally, or order a hardcover book that becomes a treasured keepsake."
        />
      </div>
    </section>
  );
}
