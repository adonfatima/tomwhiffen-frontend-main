"use client";

import React from "react";

import G from "@/assets/G.png";
import H from "@/assets/H.png";
import K from "@/assets/K.png";
import L from "@/assets/L.png";
import { useNavigate } from "react-router-dom";

type StepCardProps = {
  step: number;
  title: string;
  description: string;
  icon: string;
};

const StepCard: React.FC<StepCardProps> = ({
  step,
  title,
  description,
  icon,
}) => (
  <div
    className="
      relative flex flex-col justify-start items-start
      bg-[#F0F7F4] rounded-[16px]
      w-full max-w-[392px] min-h-[327px]
      px-[20px] pt-[40px] pb-[32px]
      flex-shrink-0
      transition-all duration-300 hover:shadow-lg hover:scale-105
    "
  >
    {/* Step number */}
    <div className="absolute top-5 right-6 text-[64px] font-semibold text-gray-400/40 leading-none">
      {step}.
    </div>

    {/* Icon */}
    <div className="mb-6 flex justify-center items-center w-[64px] h-[64px]">
      <img
        src={icon}
        alt={`${title} Icon`}
        className="w-[64px] h-auto object-contain"
      />
    </div>

    {/* Title */}
    <h3 className="text-2xl font-lora font-medium mt-6 text-[#000000] mb-3">
      {title}
    </h3>

    {/* Description */}
    <p className="text-[16px] text-[#1B1B1B] leading-relaxed opacity-90">
      {description}
    </p>
  </div>
);

const ArrowConnector: React.FC = () => (
  <div className="flex justify-center items-center h-[60px] relative mx-1 sm:mx-2 lg:mx-4 flex-shrink-0">
    <img
      src={L}
      alt="Connector Arrow"
      className="w-[35px] h-[35px] sm:w-[40px] sm:h-[40px] lg:w-[50px] lg:h-[50px] object-contain transition-transform duration-300 hover:scale-110"
    />
  </div>
);

export default function HowItWorks() {
  const navigate = useNavigate();
  return (
    <div
      id="how-it-works"
      className="
        bg-white max-w-[1440px] mx-auto flex flex-col items-center
        py-[60px] 
      "
    >
      {/* ===== Title ===== */}
      <h2 className="text-[28px] sm:text-[32px] md:text-5xl font-lora text-[#000000] text-center mb-12 sm:mb-16 transition-all duration-300">
        How it Works
      </h2>

      {/* ===== Card Row (Desktop & Tablet) ===== */}
      <div className="hidden xl:flex w-full px-4 ">
        <div className="flex items-center justify-center flex-wrap lg:flex-nowrap gap-4 lg:gap-6">
          <StepCard
            step={1}
            title="Share Your Memories"
            description="Answer questions at your own pace. Speak or type – whichever is easiest."
            icon={G}
          />
          <ArrowConnector />
          <StepCard
            step={2}
            title="We Write Your Story"
            description="Narratus organises your memories and compiles your life story. Your unique voice and personality are carefully preserved."
            icon={H}
          />
          <ArrowConnector />
          <StepCard
            step={3}
            title="Keep Forever"
            description="Share digitally with family or order a beautiful hardcover book that becomes a treasured keepsake."
            icon={K}
          />
        </div>
      </div>

      {/* ===== Mobile Stack ===== */}
      <div className="flex flex-col xl:hidden items-center gap-[40px] w-full max-w-[392px]">
        <StepCard
          step={1}
          title="Share Your Memories"
          description="Answer questions at your own pace. Speak or type – whichever is easiest."
          icon={G}
        />
        <img
          src={L}
          alt="Connector"
          className="w-[50px] h-auto object-contain rotate-90 transition-transform duration-300 hover:scale-110"
        />
        <StepCard
          step={2}
          title="We Write Your Story"
          description="Narratus organises your memories and compiles your life story. Your unique voice and personality are carefully preserved."
          icon={H}
        />
        <img
          src={L}
          alt="Connector"
          className="w-[50px] h-auto object-contain rotate-90 transition-transform duration-300 hover:scale-110"
        />
        <StepCard
          step={3}
          title="Keep Forever"
          description="Share digitally with family or order a beautiful hardcover book that becomes a treasured keepsake."
          icon={K}
        />
      </div>

      {/* ===== Button ===== */}
      <button
        onClick={() => navigate("/dashboard")}
        className="
          mt-14 
          cursor-pointer
          bg-[#284F5C] 
          text-white 
          text-sm sm:text-base
          font-medium 
          py-3 sm:py-4 
          px-5 sm:px-6
          rounded-[10px] 
          flex items-center justify-center 
          gap-3
          hover:bg-[#0C4552] 
          transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95
        "
        style={{ minHeight: "48px" }}
      >
        Try It – Answer One Free Question
      </button>
    </div>
  );
}
