import { TbHexagonLetterD } from "react-icons/tb";
import Image from "@/assets/story-pre-1.png";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";

export function StoryBanner() {
  const user = useAppSelector(selectCurrentUser);
  return (
    <div
      className="relative rounded-lg overflow-hidden"
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="relative rounded-lg p-6 sm:p-8 h-[32rem] sm:h-96 bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${Image})` }}
      >
        <div className="text-center mx-auto max-w-md">
          <span className="inline-flex items-center gap-2 px-4 py-2 text-base font-semibold text-[#0A0A0A] rounded-full mb-2 bg-[#FFD467]">
            <TbHexagonLetterD className="text-xl text-[#0A0A0A]" />
            Story Complete
          </span>
          <h1 className="text-4xl sm:text-5xl font-lora font-bold text-[#284F5C]">
            {user?.fullName}s Life Story
          </h1>
          <p className="mt-3 text-lg sm:text-xl text-gray-600">
            {/* A journey through eight decades */}
          </p>
          <p className="mt-4 text-sm sm:text-base text-gray-500">
            By {user?.fullName}
          </p>
        </div>
      </div>
    </div>
  );
}
