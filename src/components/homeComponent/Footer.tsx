import footerLogo from "@/assets/footer-logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#1C3841] text-gray-400 py-16">
      <div className="max-w-[1440px]  mx-auto   px-4 xl:px-0">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-b border-gray-700 pb-10 mb-8">
          {/* Logo and Tagline */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center mb-4 text-[#FAF7F2]">
              <img
                src={footerLogo}
                alt="footer logo"
                className="w-48 cursor-pointer"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              />
            </div>
            <p className="text-base font-normal max-w-xs text-[#FAF7F2] mt-3">
              Narratus’ intuitive technology makes it easy to record your life
              stories so they can be shared and remembered forever.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-2xl font-lora font-semibold text-[#FAF7F2] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2 text-base">
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    const section = document.getElementById("how-it-works");
                    if (section) {
                      section.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className=" text-[#FAF7F2] hover:underline transition "
                >
                  How it Works
                </a>
              </li>
              <li>
                <a
                  href="/dashboard/memory-map"
                  className=" text-[#FAF7F2] hover:underline transition"
                >
                  Memory Map
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className=" text-[#FAF7F2] hover:underline transition"
                >
                  Features
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-2xl font-semibold text-[#FAF7F2] mb-4">
              Support
            </h4>
            <ul className="space-y-2 text-base">
              <li>
                <a
                  href="#"
                  className="text-[#FAF7F2] hover:underline transition"
                >
                  Privacy & Security
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#FAF7F2] hover:underline transition"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#FAF7F2] hover:underline transition"
                >
                  Help & Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="text-2xl font-semibold text-[#FAF7F2] mb-4">
              Follow Us
            </h4>
            <ul className="space-y-2 text-base">
              <li>
                <a href="#" className="text-[#FFF] hover:underline transition">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="text-[#FFF] hover:underline transition">
                  X (Former Twitter)
                </a>
              </li>
              <li>
                <a href="#" className="text-[#FFF] hover:underline transition">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright and Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center text-base text-[#DBECF2]">
          <p>© 2025 Narratus. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-[#DBECF2] transition">
              Terms of Services
            </a>
            <a href="#" className="text-[#DBECF2] transition">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
