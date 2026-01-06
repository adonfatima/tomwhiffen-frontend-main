"use client";

import React, { useEffect, useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import regImg from "@/assets/regImg.png";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import { toast } from "sonner";
import { useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/hooks/useRedux";
import { setUser } from "@/redux/features/auth/authSlice";
import { SyncLoader } from "react-spinners";
import { scheduleAutoLogout } from "@/utils/auth";

export default function RegisterCard3() {
  const [showPassword, setShowPassword] = useState(false);

  // RTK Query register mutation
  const [register, { isLoading, isError, error }] = useRegisterMutation();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  // const location = useLocation();

  const from = location.state?.from;
  // const from = location.state?.from?.pathname || null;
  // Check if user was redirected here from a protected page
  // const from = location.state?.from?.pathname || null;

  // manage form data
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreement: false, // for checkbox validation
  });

  // Derived state: password match check
  const isPasswordMatch =
    formData.confirmPassword === "" ||
    formData.password === formData.confirmPassword;

  // handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Checkbox validation
    if (!formData.agreement) {
      toast.error("You must agree to the terms before continuing.");
      return;
    }

    // Password match validation
    if (!isPasswordMatch) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      const response = await register({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      }).unwrap();
      console.log("ï am  register response", response);
      dispatch(
        setUser({
          user: response.data.result,
          token: response.data.token,
        })
      );
      // Schedule auto logout based on token expiration
      scheduleAutoLogout(response.data.token, dispatch);
      // console.log("iam the log in response", response);
      toast.success(response?.message || "Login successful!");
      // navigate("/dashboard");
      // const redirectTo =
      //   from && (from.pathname || from.search)
      //     ? `${from.pathname}${from.search || ""}`
      //     : "/dashboard/memory-map";

      // navigate(redirectTo, { replace: true });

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
    <div className="bg-white w-full min-h-screen flex items-center justify-center pb-6 md:pb-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-5xl rounded-lg overflow-hidden">
        {/* Left side - Image */}
        <div className="hidden lg:flex items-center justify-end bg-gradient-to-br">
          <div className="w-full max-w-md rounded-lg overflow-hidden">
            <img
              src={regImg}
              alt="Login Illustration"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right side - Form */}
        <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center w-full">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-6 sm:mb-8 text-center ">
              <h1 className="text-3xl sm:text-[42px] font-normal text-[#151518] font-lora mb-2">
                Register to Narratus
              </h1>
              <p className="font-inter text-base mt-4 font-normal text-[#3F3F46] text-center">
                Enter your information and credentials to narratus and start
                your preserving memory
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <div className="space-y-2">
                <label
                  htmlFor="fullName"
                  className="block text-[#151518] font-medium text-sm"
                >
                  Full Name <span className="text-[#151518]">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-4 h-5 w-5 text-[#3F3F46]" />
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Jason Smith"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full text-black pl-10 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F5F7FB] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2A779E] text-base"
                  />
                </div>
              </div>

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
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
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
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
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

              {/* Confirm Password Field */}
              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="block text-[#151518] font-medium text-sm"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-4 h-5 w-5 text-[#3F3F46]" />
                  <input
                    id="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        confirmPassword: e.target.value,
                      })
                    }
                    placeholder="••••••••"
                    required
                    className="w-full text-black pl-10 pr-4 py-3 border border-slate-200 rounded-xl bg-[#F5F7FB] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2A779E] text-base"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeOff className="h-5 w-5" />
                    )}
                  </button>
                </div>

                {/* Inline Password Mismatch Message */}
                {!isPasswordMatch && (
                  <p className="text-red-500 text-sm ml-7">
                    Passwords do not match!
                  </p>
                )}
              </div>

              {/* Checkbox Section */}
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="agreement"
                    checked={formData.agreement}
                    onChange={(e) =>
                      setFormData({ ...formData, agreement: e.target.checked })
                    }
                    className="checkbox checkbox-neutral w-4 h-4 rounded-sm accent-pink-500"
                  />
                  <label
                    htmlFor="agreement"
                    className="text-sm text-black cursor-pointer"
                  >
                    I agree to Narratus{" "}
                    <span className="text-[#205E72] underline">
                      License Agreement
                    </span>{" "}
                    and{" "}
                    <span className="text-[#205E72] underline">
                      Privacy Policy
                    </span>
                  </label>
                </div>

                {/* Inline Checkbox Error Message */}
                {!formData.agreement && (
                  <p className="text-red-500 text-sm ml-7">
                    You must agree to the terms before signing up.
                  </p>
                )}
              </div>

              {/* Sign Up Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-[#205E72] cursor-pointer hover:bg-[#184e60] text-lg text-white font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <SyncLoader color="#FFFFFF" size={12} />
                ) : (
                  "Sign up"
                )}
              </button>

              {/* Error Message */}
              {isError && (
                <p className="text-red-500 text-center mt-2">
                  {(error as any)?.data?.message || "Something went wrong"}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
