import React from "react";
import { ArrowLeft, Share2, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";

const StoryHeader: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="w-full bg-[#F9F9F3] flex flex-wrap items-center justify-between px-4 sm:px-8 py-3 border-b border-gray-200">
      {/* Left: Back + Title */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <h1 className="text-base sm:text-lg font-semibold text-gray-800 font-lora">
          Jason’s Life Story
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4 mt-3 sm:mt-0">
        <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-700">
          Preview Mode
        </span>

        <button className="flex items-center gap-2 bg-[#F5F5EE] text-gray-800 text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#EDECE4] transition">
          <Share2 className="w-4 h-4" />
          Share with Family
        </button>

        <button className="flex items-center gap-2 bg-[#FFD467] text-gray-900 text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#f3c84e] transition">
          <Download className="w-4 h-4" />
          Download
        </button>
      </div>
    </header>
  );
};

export default StoryHeader;
