"use client";

import React from "react";
import PhotoIcon from "@/assets/Image (4).png";
import ChatIcon from "@/assets/text.png";
import { useNavigate } from "react-router-dom";

type MemoryCardProps = {
  title: string;
  quote: string;
  hasQuestion?: boolean;
  hasPhoto?: boolean;
  userComment?: string;
};

const MemoryCard: React.FC<MemoryCardProps> = ({
  title,
  quote,
  hasQuestion,
  hasPhoto,
  userComment,
}) => {
  const navigate = useNavigate();
  return (
    <div
      className="
      bg-[#FAF7F2] rounded-[20px]
      w-full 
      p-[40px] md:p-[32px]
      flex flex-col justify-between
      shadow-sm
      transition-transform hover:scale-[1.01]
    "
    >
      {/* Title */}
      <h3 className="text-[20px] md:text-2xl  font-lora  text-[#000000] ">
        {title}
      </h3>

      {/* Quote Section */}
      <div className="bg-[#FDFDFE] border border-gray-200 rounded-2xl p-6  mt-10 text-left mb-6">
        <p className="text-gray-800 italic">{quote}</p>

        {(hasQuestion || hasPhoto || userComment) && (
          <div className="mt-4 space-y-4 text-base text-gray-600">
            {hasQuestion && (
              <div className="flex items-center">
                <img
                  src={ChatIcon}
                  alt="Chat icon"
                  className="w-6 mr-4 object-contain"
                />
                <span>Sarah asked a question</span>
              </div>
            )}
            {hasPhoto && (
              <div className="flex items-center ">
                <img
                  src={PhotoIcon}
                  alt="Photo icon"
                  className="w-8 mr-2 object-contain b"
                />
                <span>Photo</span>
              </div>
            )}
            {userComment && (
              <div className="flex items-center">
                <img
                  src={PhotoIcon}
                  alt="Photo icon"
                  className="w-8 mr-2 object-contain"
                />
                <span>{userComment}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => navigate("/dashboard/memory-map")}
          className="flex-1 py-3 px-4 cursor-pointer font-inter bg-[#F2E8D9] text-[#1B1B1B] rounded-lg font-medium hover:bg-[#DCDCDC] transition"
        >
          Explore my memories
        </button>
        {title !== "Hobbies and Adventures" ? (
          <button
            onClick={() => navigate("/dashboard")}
            className="flex-1 py-3 font-inter cursor-pointer px-4 bg-[#EEC792] text-[#1B1B1B] rounded-lg font-medium hover:bg-[#D9B987] transition"
          >
            Record Next Memories
          </button>
        ) : (
          <button
            onClick={() => navigate("/dashboard")}
            className="flex-1 py-3 px-4 font-inter bg-[#284F5C] text-white rounded-lg font-medium hover:bg-[#0C4552] transition"
          >
            + Add Memory
          </button>
        )}
      </div>
    </div>
  );
};

export default function WatchYourUnfoldMemoryMap() {
  const navigate = useNavigate();
  return (
    <section
      className=" py-20  "
      style={{
        width: "100%",
        maxWidth: "1440px",
        margin: "0 auto",
      }}
    >
      {/* ===== Title Section ===== */}
      <div className="text-center mb-20  px-4 xl:px-0">
        <h2 className="text-[32px] md:text-[40px] font-lora w-full md:max-w-[60%] mx-auto  font-normal text-[#000000] mb-4 leading-tight">
          Watch your story unfold on your live memory map
        </h2>
        <p className="text-[16px] md:text-base font-inter text-[#25252B] w-full md:max-w-[50%] mx-auto">
          Each memory and photo you share becomes part of your memory map.
          Invite family to contribute and see your life story develop as you
          share more.
        </p>
      </div>

      {/* ===== Memory Cards Grid ===== */}
      <div
        className="
          grid grid-cols-1 md:grid-cols-2
          gap-[32px] md:gap-[40px]
          justify-items-center
          mb-[80px]
           px-4 xl:px-0
          
        "
      >
        <MemoryCard
          title="Childhood"
          quote="“Dad taught me to ride a bike on the village green.”"
          hasQuestion={true}
          hasPhoto={true}
        />
        <MemoryCard
          title="Career"
          quote="“At 23 I moved to London. It changed everything.”"
          hasPhoto={true}
        />
        <MemoryCard
          title="Family"
          quote="“Our Sunday lunches together are my happiest memories.”"
          userComment="Mike added a photo"
          hasPhoto={true}
        />
        <MemoryCard
          title="Hobbies and Adventures"
          quote="“Let's talk about some of your hobbies...”"
        />
      </div>

      {/* ===== Footer Section ===== */}
      <div className="text-center  px-4 xl:px-0">
        <p className="text-[#0A0A0A] text-base font-inter mb-6">
          Gaps in your story are gently highlighted, inviting you to continue.
        </p>
        <button
          onClick={() => navigate("/dashboard")}
          className="px-8 py-3 cursor-pointer bg-[#284F5C] text-white rounded-[10px] font-medium text-[16px] hover:bg-[#0C4552]   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
        >
          Start Mapping Your Memories →
        </button>
      </div>
    </section>
  );
}
