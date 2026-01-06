"use client";

import React, { useEffect, useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import loginimg from "@/assets/login.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { useAppDispatch } from "@/hooks/useRedux";
import { setUser } from "@/redux/features/auth/authSlice";
import { SyncLoader } from "react-spinners";
import { scheduleAutoLogout } from "@/utils/auth";

export default function LoginCard3() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [login, { isLoading, isError, error }] = useLoginMutation();

  // const from = location.state?.from?.pathname || null;
  const from = location.state?.from;
  console.log("i am location from", from);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    // try {
    //   const response = await login({ email, password }).unwrap();
    //   const user = response.data.user;
    //   const role = user?.role;
    //   dispatch(
    //     setUser({
    //       user: response.data.user,
    //       token: response.data.token,
    //     })
    //   );
    //   // Schedule auto logout based on token expiration
    //   scheduleAutoLogout(response.data.token, dispatch);

    //   toast.success(response?.message || "Login successful!");
    //   toast.success(response?.message || "Login successful!");
    //   if (role === "ADMIN") {
    //     return navigate("/admin", { replace: true });
    //   }

    //   // Redirect safely preserving query strings
    //   const redirectTo =
    //     from && (from.pathname || from.search)
    //       ? `${from.pathname}${from.search || ""}`
    //       : "/dashboard/memory-map";

    //   navigate(redirectTo, { replace: true });
    // } catch (err: any) {
    //   toast.error(err?.data?.message || "Login failed!");
    // }

    // test code for log in
    try {
      const response = await login({ email, password }).unwrap();
      const user = response.data.user;
      const role = user?.role;

      dispatch(
        setUser({
          user: response.data.user,
          token: response.data.token,
        })
      );

      // Schedule auto logout based on token expiration
      scheduleAutoLogout(response.data.token, dispatch);

      toast.success(response?.message || "Login successful!");

      // Admin redirect
      if (role === "ADMIN") {
        return navigate("/admin", { replace: true });
      }

      // Check if user came from a special invitation link (with query params)
      // Only redirect back if there are query parameters (like invitation links)
      if (from?.pathname && from?.search) {
        // Special case: redirect to invitation or shared link with query params
        navigate(`${from.pathname}${from.search}`, { replace: true });
      } else {
        // Normal case: always redirect to memory map
        navigate("/dashboard/memory-map", { replace: true });
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Login failed!");
    }
  };

  // Disable scroll only for this page
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden flex items-center justify-center bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-5xl rounded-lg overflow-hidden">
        {/* Left Side - Image */}
        <div className="hidden lg:flex items-center justify-end">
          <div className="w-full max-w-md rounded-lg overflow-hidden">
            <img
              src={loginimg}
              alt="Login Illustration"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex items-center justify-center p-6 sm:p-8 md:p-10 bg-white">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center">
              <h1 className="text-4xl md:text-[48px] leading-[120%] font-normal text-[#151518] text-center font-[Lora] mb-2">
                Login to Narratus
              </h1>
              <p className="font-[Inter] text-[14px] md:text-[16px] mt-4 leading-[150%] font-normal text-[#3F3F46] text-center">
                Enter your credentials to access your stories
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-[#151518] font-medium text-sm"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-4 h-5 w-5 text-[#3F3F46]" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    required
                    className="w-full text-black pl-10 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F5F7FB] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2A779E] text-base"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-[#151518] font-medium text-sm"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-4 h-5 w-5 text-[#3F3F46]" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full text-black pl-10 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F5F7FB] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2A779E] text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-[#3F3F46] hover:text-slate-600"
                  >
                    {showPassword ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeOff className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-end -mt-5">
                <a
                  href="/forgotPassword"
                  className="text-[#205E72] hover:text-[#184e60] hover:underline text-sm font-medium"
                >
                  Forgot your password?
                </a>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 cursor-pointer bg-[#205E72] hover:bg-[#184e60] text-lg text-white font-semibold rounded-lg transition-all"
              >
                {isLoading ? (
                  <SyncLoader color="#FFFFFF" size={12} />
                ) : (
                  "Sign in"
                )}
              </button>

              {/* Error Message */}
              {isError && (
                <p className="text-red-500 text-center mt-2">
                  {(error as any)?.data?.message || "Something went wrong"}
                </p>
              )}
            </form>

            {/* Footer Links */}
            <div className="mt-4 text-center text-sm">
              <p className="text-slate-600">
                Don’t have an account?{" "}
                <Link
                  to="/register"
                  state={{ from: location.state?.from }}
                  className="text-[#2A779E] hover:text-[#184e60]"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
