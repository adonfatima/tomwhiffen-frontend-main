import { useAppDispatch, useAppSelector } from "@/hooks/useRedux";
import { logout, selectCurrentUser } from "@/redux/features/auth/authSlice";
import { ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import NarratusLogo from "@/assets/d.png";
export default function NavbarDashboard() {
  const user = useAppSelector(selectCurrentUser);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear auth state
    dispatch(logout());

    // Optionally redirect to login page
    navigate("/login");
  };

  const firstLetter = user?.fullName
    ? user.fullName.charAt(0).toUpperCase()
    : "?";

  // const linkTarget = location.pathname === "/dashboard" ? "/" : "/dashboard";

  return (
    <div>
      <div
        className="navbar bg-base-100 shadow-sm container mx-auto mt-4 rounded-xl fixed top-0 left-0 right-0 z-50 "
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(108, 108, 108, 0.1) 100%), #FFF",
        }}
      >
        <div className="flex-1">
          {/* <a className="btn btn-ghost text-xl">Narratus</a> */}
          {/* <Link to="/" className=" ml-4 font-semibold text-xl">
            Narratus
          </Link> */}
          <Link to="/">
            <div
              className="flex items-center gap-2 ml-4"
              style={{ width: "auto", maxWidth: "184px" }}
            >
              <img
                src={NarratusLogo}
                alt="Narratus Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="text-xl font-medium text-[#000000] lg:text-[24px]">
                Narratus
              </span>
            </div>
          </Link>
        </div>

        <div className="flex gap-4 items-center">
          {/* <Bell /> */}

          {/* Profile Dropdown */}
          <div className="dropdown dropdown-end mr-4">
            <div
              tabIndex={0}
              role="button"
              className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500">
                  <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-white font-semibold">
                    {firstLetter}
                  </div>
                </div>
              </div>
              <span className="font-medium text-gray-700">
                {user?.fullName}
              </span>
              <ChevronDown className="w-4 h-4 text-gray-500" />
            </div>

            <ul className="menu menu-sm  dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
              {/* <li>
                <a className="justify-between">Profile</a>
              </li>
              <li>
                <a>Settings</a>
              </li> */}
              <li>
                <button onClick={handleLogout} className="w-full text-left">
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
