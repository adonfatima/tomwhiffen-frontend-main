import { FaPlay } from "react-icons/fa";

import heroImg from "@/assets/hero-image.png";

import heroBg from "@/assets/hero-bg.png"; // background image
import { useNavigate } from "react-router-dom";
import CustomHeaderWithNav from "@/common/CustomHeaderWithNav";

export default function Hero() {
  const navigate = useNavigate();
  return (
    <>
      {/* Header */}
      <div className=" top-0 z-50">
        {/* <CustomHeader /> */}
        <CustomHeaderWithNav />
      </div>

      {/* HERO SECTION */}
      <section
        className="relative  bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundColor: "#FFF9F0",
        }}
      >
        {/* Background Overlay */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/50 to-transparent pointer-events-none" /> */}
        {/* <div className=" sticky top-0 z-50">
          <CustomHeader />
        </div> */}

        <div className="relative max-w-[1440px] min-h-screen mx-auto flex flex-col-reverse  lg:flex-row items-center justify-between gap-12 py-16 md:py-20 lg:py-[104px]">
          {/* LEFT SIDE */}
          <div className="flex flex-col items-center px-4  lg:items-start text-center lg:text-left w-full lg:w-[636px] gap-6 md:px-4 xl:px-0">
            <h1
              className="font-lora font-normal text-[#000000] leading-[120%]"
              style={{
                fontSize: "clamp(32px, 5vw, 60px)",
                fontWeight: 400,
              }}
            >
              Telling your{" "}
              <span className="text-[#0E6E74] font-normal">life story</span> has
              never been easier.
            </h1>

            <p
              className="text-[#1B1B1B] opacity-90 font-inter"
              style={{
                fontWeight: 400,
                fontSize: "18px",

                maxWidth: "500px",
              }}
            >
              Narratus gently helps you remember, reflect, and preserve your
              journey—without the hard work of writing.
            </p>

            {/* CTA BUTTONS (Responsive + Same Style) */}
            <div
              className="
                mt-4
                flex flex-col sm:flex-row
                items-stretch sm:items-center
                justify-center lg:justify-start
                gap-3 sm:gap-4
                w-full max-w-[480px] sm:max-w-none
              "
            >
              {/* Get Started Button */}
              <button
                onClick={() => navigate("/dashboard")}
                className="
                  flex-1 sm:flex-none
                  bg-[#0E5160] text-white
                  text-[16px] font-medium
                  px-8 py-3
                  cursor-pointer
                  rounded-lg
                  hover:bg-[#083d4b]
                 
                  text-center 
      transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95
                
                "
              >
                Get Started
              </button>

              {/* Try Narratus Free Button */}
              <button
                onClick={() => navigate("/dashboard")}
                className="
                  flex-1 sm:flex-none
                  flex items-center justify-center
                  border border-[#0E5160]/30
                  text-[#0E5160] bg-white
                  text-[16px] font-medium
                  px-8 py-3
                  rounded-lg
                  hover:bg-[#F5F5F5]
                  
                  text-center 
                    transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95 
          cursor-pointer
                "
              >
                <FaPlay
                  className="mr-2 shrink-0"
                  style={{
                    width: "14px",
                    height: "18px",
                    color: "#205E72",
                  }}
                />
                <span className="truncate">Try Narratus Free</span>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="flex justify-center lg:justify-end w-full lg:w-[577px]">
            <div className="relative w-full max-w-[577px] aspect-[577/400] rounded-xl overflow-hidden shadow-xl">
              <img
                src={heroImg}
                alt="Grandfather reading a book with his grandson"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BELOW HERO SECTIONS */}
    </>
  );
}
