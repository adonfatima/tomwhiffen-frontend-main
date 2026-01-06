import React from "react";
import comm from "@/assets/cmnt.png";

type TestimonialCardProps = {
  quote: React.ReactNode;
  name: string;
  role: string;
  avatarSrc: string;
};

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  quote,
  name,
  role,
  avatarSrc,
}) => (
  <div
    className="testimonial-card min-w-[280px] h-[330px] flex-shrink-0 bg-[#F6F2EB] rounded-3xl shadow-xs border border-gray-200
               flex flex-col text-left p-6 mx-3 relative"
  >
    <blockquote className="text-gray-700 flex-grow mb-4 leading-relaxed flex flex-col items-start">
      {/* Comment Icon with more space below */}
      <img
        src={comm} // Path to your cmnt.png
        alt="comment"
        className="w-8 h-8 mb-2" // Adjust the size of the image and add bottom margin for gap
      />
      <div>{quote}</div> {/* Quote text starts here, below the comment icon */}
    </blockquote>
    <div className="flex items-center mt-auto absolute bottom-6 left-6">
      <img
        src={avatarSrc}
        alt={name}
        className="w-12 h-12 rounded-full object-cover mr-4"
      />
      <div>
        <p className="font-semibold text-[#205E72]">{name}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  </div>
);

export default TestimonialCard;
