"use client"

import { useState } from "react"

export default function PasswordResetSuccess() {
  const [isOpen, setIsOpen] = useState(true)

  const handleClose = () => {
    setIsOpen(false)
  }

  const handleBackToLogin = () => {
    // Navigate to login page
    window.location.href = "/login"
  }

  if (!isOpen) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <p className="text-gray-600">Modal closed. Redirecting...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Background with blurred image */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="/professional-person-working-at-desk.jpg" 
          alt="Background" 
          className="w-full h-full object-cover blur-sm"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gray-400/40"></div>
      </div>

      {/* Modal */}
      <div className="relative z-10 bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="flex flex-col items-center text-center">
          {/* Success checkmark icon */}
          <div className="mb-6 flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          {/* Success message */}
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Your Password has been changed Successfully!</h2>

          <p className="text-gray-600 text-sm mb-8">
            Your password has been updated. You can now log in with your new password.
          </p>

          {/* Back to Login button */}
          <button
            onClick={handleBackToLogin}
            className="w-full bg-teal-700 hover:bg-teal-800 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
          >
            Back to Login
          </button>
        </div>
      </div>
    </div>
  )
}
