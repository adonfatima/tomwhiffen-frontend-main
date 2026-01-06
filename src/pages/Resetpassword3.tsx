"use client";

import React, { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import resetImg from "@/assets/resetimg.png";
import success from "@/assets/succes.png";
import { Link } from "react-router-dom";

export default function ResetPassword3() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setIsLoading(false);
      return;
    }

    setError("");
    // Simulate API call
    console.log("New Password:", password);

    // Open dialog on submit
    setIsDialogOpen(true);
    setIsLoading(false);
  };

  return (
    <div className="w-full h-screen overflow-hidden flex items-center justify-center bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Left side - Image */}
        <div className="hidden lg:flex items-center justify-end bg-gradient-to-br  p-8">
          <div className="w-full max-w-md  rounded-lg overflow-hidden">
            <img
              src={resetImg}
              alt="Login Illustration"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right side - Form */}
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-[48px] leading-[120%] font-normal text-[#151518] text-center font-[Lora] mb-2">
              Reset Password?
            </h1>
            <p className="font-[Inter] text-[16px] mt-4 leading-[150%] font-normal text-[#3F3F46] text-center">
              Please enter a new password and confirm password to reset your
              password
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* New Password Field */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-slate-700 font-medium text-sm"
              >
                New Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-2">
              <label
                htmlFor="confirm-password"
                className="block text-slate-700 font-medium text-sm"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                <input
                  id="confirm-password"
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (e.target.value && e.target.value !== password) {
                      setError("Passwords do not match");
                    } else {
                      setError("");
                    }
                  }}
                  placeholder="Confirm Your password"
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
              {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
            </div>

            {/* Reset Password Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#205E72] cursor-pointer hover:bg-[#184e60] text-lg text-white font-semibold rounded-lg  transition-all"
            >
              {isLoading ? "Resetting Password..." : "Reset Password"}
            </button>
          </form>
        </div>
      </div>

      {/* Success Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="relative bg-white rounded-xl p-6 max-w-sm w-full flex flex-col items-center text-center py-8">
            {/* Close button at top-right */}
            <button
              onClick={() => setIsDialogOpen(false)}
              className="absolute top-3 right-5 text-gray-500 hover:text-gray-700 text-lg font-bold"
            >
              ×
            </button>

            {/* Centered Image */}
            <img src={success} alt="Message" className=" w-10 mb-4 " />

            {/* Message Text */}
            <p className="text-sm text-gray-600">
              Your Password has been changed Successfully!!
            </p>
            <Link
              to="/login"
              className="w-full  mt-6 py-2 bg-[#205E72] cursor-pointer hover:bg-[#184e60] text-sm text-white rounded-lg  transition-all"
            >
              Back to Login
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
