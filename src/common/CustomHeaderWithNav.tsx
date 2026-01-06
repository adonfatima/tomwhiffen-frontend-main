// import heroBg from "@/assets/hero-bg.png";
import NarratusLogo from "@/assets/d.png";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { logout, selectCurrentUser } from "@/redux/features/auth/authSlice";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function CustomHeaderWithNav() {
  const user = useAppSelector(selectCurrentUser);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
    setIsMenuOpen(false);
  };

  const handleScroll = (id: any) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header
      className="w-full flex justify-center pt-6 px-4 md:px-6 fixed top-0 z-50 bg-cover bg-center bg-no-repeat"
      style={
        {
          // backgroundImage: `url(${heroBg})`,
          // backgroundColor: "#FFF9F0",
        }
      }
    >
      <div
        className="
          flex items-center justify-between
          w-full max-w-[1440px]
          bg-white/20 border border-[#EBECEC]
          rounded-2xl
          p-4 md:py-4 md:px-[30px] lg:h-20
          backdrop-blur-xs
        "
        style={{ minHeight: "80px" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2" style={{ maxWidth: "184px" }}>
          <img
            src={NarratusLogo}
            alt="Narratus Logo"
            className="w-10 h-10 object-contain"
          />
          <span className="text-xl font-medium text-[#000000] lg:text-[24px]">
            Narratus
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-base font-lora font-medium text-[#1B1B1B]">
          <button
            onClick={() => handleScroll("life-story")}
            className="hover:text-[#0E5160] transition cursor-pointer font-lora"
          >
            Why Choose Us
          </button>
          <button
            onClick={() => handleScroll("how-it-works")}
            className="hover:text-[#0E5160] transition cursor-pointer font-lora"
          >
            How it Works
          </button>
          <a
            href="/dashboard/memory-map"
            className="hover:text-[#0E5160] transition font-lora "
          >
            Memory Map
          </a>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <button
              onClick={handleLogout}
              className="bg-[#0E5160] cursor-pointer text-white text-[16px] font-medium px-6 py-2 rounded-md hover:bg-[#083d4b] transition"
            >
              Log out
            </button>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="text-[#0b414d] text-base bg-[#EEC792]  font-lora cursor-pointer font-medium px-4 py-2 rounded-md hover:bg-[#0E5160] hover:text-white   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate("/register")}
                className="bg-[#0E5160] text-white text-base font-lora cursor-pointer font-medium px-4 py-2 rounded-md hover:bg-[#083d4b]   transition-all duration-300
          hover:scale-105
          hover:shadow-lg
          active:scale-95"
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Hamburger for Mobile */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden flex items-center justify-center p-2 rounded-md text-[#0E5160]"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-[90px] left-0 w-full bg-white border-t border-gray-200 shadow-md md:hidden z-40">
          <nav className="flex flex-col items-start px-6 py-4 space-y-4 text-base font-medium text-[#1B1B1B]">
            <button
              onClick={() => handleScroll("life-story")}
              className="w-full text-left hover:text-[#0E5160] transition"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => handleScroll("how-it-works")}
              className="w-full text-left hover:text-[#0E5160] transition"
            >
              How it Works
            </button>
            <a
              href="/dashboard/memory-map"
              className="w-full text-left hover:text-[#0E5160] transition"
            >
              Memory Map
            </a>

            {/* Divider */}
            <div className="border-t border-gray-200 pt-4 w-full">
              {user ? (
                //  Show Logout if logged in
                <button
                  onClick={handleLogout}
                  className="w-full bg-[#0E5160] text-white py-2 rounded-md hover:bg-[#083d4b] transition"
                >
                  Logout
                </button>
              ) : (
                // Otherwise show Sign In / Up
                <div className="flex flex-col gap-2 w-full">
                  <button
                    onClick={() => {
                      navigate("/login");
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-[#0E5160] py-2 bg-[#EEC792]  font-lora rounded-md hover:bg-[#EAEAEA] transition"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      navigate("/register");
                      setIsMenuOpen(false);
                    }}
                    className="w-full bg-[#0E5160] text-white py-2 rounded-md hover:bg-[#083d4b] transition"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
