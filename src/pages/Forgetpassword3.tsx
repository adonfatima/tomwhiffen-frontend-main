"use client";

import React, { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { toast } from "sonner";

import forimg from "@/assets/forgetpassImg.png";
import messageimage from "@/assets/Group.png";

import { useForgotPasswordMutation } from "@/redux/features/auth/authApi";

export default function Forgetpassword3() {
  const [email, setEmail] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // RTK Query mutation
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    try {
      const response = await forgotPassword({ email }).unwrap();
      console.log("Forgot Password Response:", response);
      toast.success(response?.message || "Reset link sent successfully!");
      setIsDialogOpen(true);
    } catch (err: any) {
      console.error(err);
      toast.error(err?.data?.message || "Failed to send reset link.");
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Left side - Image */}
        <div className="hidden lg:flex items-center justify-end bg-gradient-to-br p-8">
          <div className="w-full max-w-md rounded-lg overflow-hidden">
            <img
              src={forimg}
              alt="Login Illustration"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right side - Form */}
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-4xl md:text-[48px] font-normal text-[#151518] text-center font-[Lora]">
              Forgot Password ?
            </h1>
            <p className="font-[Inter] text-[14px] font-normal text-[#3F3F46] text-center">
              Enter your email and we'll send you a reset link
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-[#151518] font-medium text-sm"
              >
                Email Address <span className="text-[#151518]">*</span>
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

            {/* Send Reset Link Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#205E72] cursor-pointer hover:bg-[#184e60] text-lg text-white font-semibold rounded-lg transition-all"
            >
              {isLoading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        </div>
      </div>
      {/* Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="relative bg-white rounded-xl p-6 max-w-sm w-full flex flex-col items-center text-center py-8">
            <button
              onClick={() => setIsDialogOpen(false)}
              className="absolute top-3 right-5 text-gray-500 hover:text-gray-700 text-lg font-bold"
            >
              ×
            </button>

            <img src={messageimage} alt="Message" className="w-10 mb-6" />

            <p className="text-sm text-gray-600">
              We have sent a reset link to <strong>{email}</strong>. Please
              check your inbox.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
