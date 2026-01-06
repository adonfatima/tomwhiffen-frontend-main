import FamilyPhoto1 from "@/assets/image-1.png"; // Updated from 'Image 1.png'
import FamilyPhoto2 from "@/assets/regImg.png"; // Updated from 'Image 2.png'
import GenerationsPhoto3 from "@/assets/image  03.png"; // Updated from 'Image 3.png'
import GenerationsPhoto4 from "@/assets/image-4.png"; // Updated from 'Image 4.png'

import One from "@/assets/one.png";
import Two from "@/assets/two.png";
import Three from "@/assets/three.png";
import Four from "@/assets/four.png";
import { ChevronsRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DontLetYourStoryUntold() {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-white">
      <div className=" px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-end">
          {/* Image 1 */}
          <div className="col-span-1 md:col-span-1 rounded-2xl overflow-hidden  flex flex-col">
            <img
              src={FamilyPhoto1}
              alt="Family reading a book together"
              className="w-full object-cover grow   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
            />
          </div>

          {/* Image 2 */}
          <div className="col-span-1 md:col-span-1 bg-amber-600 rounded-2xl overflow-hidden flex flex-col">
            <img
              src={FamilyPhoto2}
              alt="Father and daughter looking at a photo album"
              className="w-full object-cover grow   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
            />
          </div>

          {/* Center Callout Box */}
          <div className="col-span-2 md:col-span-1 p-6 bg-[#EEC792] rounded-2xl flex flex-col items-center justify-end text-center  h-[280px]">
            <div className="flex -space-x-2 mb-4">
              <img
                src={One}
                alt="one"
                className="w-8 h-8 rounded-full border-2 border-white object-cover   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
              />
              <img
                src={Two}
                alt="two"
                className="w-8 h-8 rounded-full border-2 border-white object-cover   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
              />
              <img
                src={Three}
                alt="three"
                className="w-8 h-8 rounded-full border-2 border-white object-cover   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
              />
              <img
                src={Four}
                alt="four"
                className="w-8 h-8 rounded-full border-2 border-white object-cover   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
              />
            </div>
            <p className="text-xl font-serif text-gray-800 font-light mb-4">
              Don't let your story go untold
            </p>
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center px-6 py-3 cursor-pointer bg-[#FDFBF9] text-[#0A0A0A] rounded-xl font-medium text-lg hover:bg-gray-50  shadow-md   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
            >
              <span
                className="bg-[#284F5C] p-2 rounded-md mr-2 flex items-center justify-center   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
              >
                <ChevronsRight className="text-white w-6 h-6" />
              </span>
              Get Started
            </button>
          </div>

          {/* Image 3 */}
          <div className="col-span-1 md:col-span-1 rounded-2xl overflow-hidden  flex flex-col">
            <img
              src={GenerationsPhoto3}
              alt="Grandmother and grandson sitting on a porch"
              className="w-full object-cover grow   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
            />
          </div>

          {/* Image 4 */}
          <div className="col-span-1 md:col-span-1 rounded-2xl overflow-hidden  flex flex-col">
            <img
              src={GenerationsPhoto4}
              alt="Grandfather and grandson reading a book"
              className="w-full object-cover grow   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
