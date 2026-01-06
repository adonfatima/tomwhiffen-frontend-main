

"use client"

import { X } from "lucide-react"

interface ForgetSuccessfulProps {
  onClose?: () => void
  email?: string
}

export default function ForgetSuccessfull3({ onClose, email = "jason_smith@gmail.com" }: ForgetSuccessfulProps) {

  return (
    <div style={{ backgroundImage: `url('/bgImg.png')` }} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-no-repeat bg-cover">
     

      {/* White overlay with opacity */}
      <div className="absolute inset-0 bg-gray-500/60 z-10" />

      {/* Content on top */}
      <div className="relative z-20 flex items-center justify-center w-full h-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="w-full max-w-md sm:max-w-lg bg-white rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-10">
          {/* Close Button */}
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-1 hover:bg-slate-100 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6 text-slate-400 hover:text-slate-600" />
            </button>
          )}

          {/* Success Icon */}
          <div className="flex justify-center mb-4 sm:mb-6">
            <div className="inline-flex items-center justify-center">
              {/* <CheckCircle className="h-16 w-16 sm:h-20 sm:w-20 text-green-500" /> */}
            <img className="h-16 w-16 sm:h-20 sm:w-20" src="/Group.png" alt="Success icon" />
            </div>
          </div>

       

          {/* Message */}
          <p className="text-slate-600 text-center text-sm sm:text-base mb-1">
         we have sent a password reset link <br /> successfully to  <span className="text-[#084458] font-semibold">{email}</span>
          </p>

     


        
        </div>
      </div>
    </div>
  )
}
