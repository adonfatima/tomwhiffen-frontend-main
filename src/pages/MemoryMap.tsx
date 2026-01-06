import { useState, useEffect } from "react";
import {
  Plus,
  Eye,

  // Camera,
  // MessageSquareText,
  Calendar,
  Map,
} from "lucide-react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import { useGetAllHistoryForMemoryMapQuery } from "@/redux/features/memoryMap/memoryMapApi";
import WellComeHeader from "@/common/WellComeHeader";

import Early from "@/assets/Early.png";
import Teenage from "@/assets/Teenage.png";
import School from "@/assets/School.png";
import Career from "@/assets/Career.png";
// import { useInviteUserMutation } from "@/redux/features/invietion/invietionApi";
import { RotateLoader } from "react-spinners";
import { useCreatedInterviewMutation } from "@/redux/features/Interview/interviewApi";
import { toast } from "sonner";
import { useGetProgressQuery } from "@/redux/features/progress/progressApi";

export default function MemoryMap() {
  const [lifeChapters, setLifeChapters] = useState<any[]>([]);
  // const [inviteEmail, setInviteEmail] = useState("");
  const [visibleCounts, setVisibleCounts] = useState<Record<string, number>>(
    {}
  );

  const [createInterview] = useCreatedInterviewMutation();

  // const observer = useRef<IntersectionObserver | null>(null);

  const user = useAppSelector(selectCurrentUser);
  console.log("iam user from memory", user);
  const navigate = useNavigate();
  // const [inviteUser] = useInviteUserMutation();
  const categoryImages: Record<string, string> = {
    childhood: Early,
    "teenage years": Teenage,
    "school years": School,
    "early adulthood": Teenage,
    "career work": Career,
    "relationships & family": Career,
    "hobbies & adventures": Career,
    "home & community": Career,
    "challenges & growth": Career,
    "later life & reflections": Career,
  };

  const { data, isLoading, isError } = useGetAllHistoryForMemoryMapQuery({
    user_id: user?._id || "",
  });
  console.log("iam data from memoryeeeeeeeee", data);
  const { data: categoryProgress } = useGetProgressQuery(
    { user_id: user?._id, session_id: user?.session_id },
    { skip: !user?._id || !user?.session_id } // Skip until user is available
  );
  console.log("i am the raw data for progress bar", data);
  // format data
  useEffect(() => {
    if (data?.data) {
      const formatted = data.data.map((cat: any) => ({
        id: cat._id,
        title:
          cat._id
            ?.split(" ")
            .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" ") || "Untitled Category",
        totalMemories: cat.data?.length || 0,
        memories:
          cat.data?.map((m: any, index: number) => ({
            id: m._id || index,
            title: m.question || "Untitled Memory",
            content: m.response || m.response || "",
            category: m.category || "",
            timestamp: m.createdAt
              ? new Date(m.createdAt).toLocaleDateString()
              : "Recently",
          })) || [],
      }));

      const preferredOrder = [
        "childhood",
        "teenage years",
        "school years",
        "career work",
      ];

      const sorted = [
        ...formatted.filter((f: any) =>
          preferredOrder.includes(f.id.toLowerCase())
        ),
        ...formatted.filter(
          (f: any) => !preferredOrder.includes(f.id.toLowerCase())
        ),
      ];

      // initialize visible count (3 per chapter)
      const initVisible: Record<string, number> = {};
      sorted.forEach((ch) => (initVisible[ch.id] = 3));

      setVisibleCounts(initVisible);
      setLifeChapters(sorted);
    }
  }, [data]);

  // const handleAddMemory = async (chapterTitle: string) => {
  //   console.log("iam the chapter Title and go for interview", chapterTitle);
  //   if (!user?._id) {
  //     console.error("User ID missing");
  //     return;
  //   }

  //   //  Create FormData
  //   const formData = new FormData();
  //   formData.append("user_id", user?._id);
  //   formData.append("session_id", user?.session_id);
  //   formData.append("text", `I want to shear my ${chapterTitle} memory`);
  //   // You can also append audio if needed:
  //   // formData.append("audio", audioFile);

  //   console.log(" Sending FormData:", Object.fromEntries(formData));

  //   try {
  //     const response = await createInterview(formData).unwrap();
  //     console.log(" Interview created: from  the memory map page", response);
  //     navigate("/dashboard");
  //   } catch (error: any) {
  //     console.error(" API Error:", error);

  //     toast.error(error?.data?.message);
  //   }
  // };

  // here implement the logic to check  progress is 100 then fire tost
  const handleAddMemory = async (chapterTitle: string) => {
    console.log("iam the chapter Title and go for interview", chapterTitle);

    // 🔥 Convert title to lowercase to match category_progress keys
    const key = chapterTitle.toLowerCase();

    // 🔥 Check progress
    const selectedCategoryProgress =
      categoryProgress?.progress?.category_progress ||
      categoryProgress?.category_progress ||
      {};

    const progressValue = selectedCategoryProgress[key] ?? 0;

    console.log("Progress check:", key, progressValue);

    // ❌ If progress is 100 → show popup + stop
    // if (progressValue === 100) {
    //   toast.info(
    //     "You completed all questions in this category, please try another."
    //   );
    //   return; // STOP here
    // }

    if (progressValue === 100) {
      Swal.fire({
        // title: `${chapterTitle} Category Completed!`,
        title: ` Completed!`,
        html: `You completed all questions in this <strong>${chapterTitle}</strong> category, please try another.`,
        // text: `You completed all questions in this ${chapterTitle} category, please try another.`,
        icon: "info",
        confirmButtonText: "OK",
        confirmButtonColor: "#0d9488", // teal-600
        allowOutsideClick: true,
        backdrop: true,
        timer: 2000,
      });
      return;
    }

    // 👉 If not 100 → continue as normal
    if (!user?._id) {
      console.error("User ID missing");
      return;
    }

    const formData = new FormData();
    formData.append("user_id", user?._id);
    formData.append("session_id", user?.session_id);
    formData.append("text", `I want to shear my ${chapterTitle} memory`);

    try {
      const response = await createInterview(formData).unwrap();
      console.log(" Interview created: from  the memory map page", response);
      navigate("/dashboard");
    } catch (error: any) {
      console.error(" API Error:", error);
      toast.error(error?.data?.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      {/* Welcome Section */}
      <div className="container mx-auto mb-6 mt-28">
        <WellComeHeader />
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Left Section */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          {isLoading ? (
            <div className="text-center py-10 text-gray-500 text-lg">
              <div className="flex justify-center items-center h-screen">
                <RotateLoader color="#007a74" />
              </div>
            </div>
          ) : isError ? (
            <div className="text-center py-10 text-red-500 text-lg">
              Something went wrong loading memories.
            </div>
          ) : (
            <div className="space-y-10 sm:space-y-12">
              {lifeChapters.map((chapter) => {
                const visible = visibleCounts[chapter.id] || 3;
                const visibleMemories = chapter.memories.slice(0, visible);
                console.log("i am the life chapter", lifeChapters);

                return (
                  <div key={chapter.id}>
                    {/* === Chapter Header === */}
                    <div className="mb-4 sm:mb-6">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-lg sm:text-xl shrink-0 overflow-hidden bg-gray-100">
                          <img
                            src={
                              categoryImages[chapter.id?.toLowerCase()] ||
                              "/images/memory/default.jpg"
                            }
                            alt={chapter.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h3 className="text-xl sm:text-2xl font-lora text-gray-900">
                            {chapter.title}
                          </h3>
                          <h3 className="text-xl sm:text-2xl font-lora text-gray-900">
                            {chapter.content}
                          </h3>
                        </div>

                        {/* Show visible count / total */}
                        <div>
                          <p className="text-xs sm:text-base text-[#3F3F46] font-inter">
                            {visibleMemories.length} of {chapter.totalMemories}{" "}
                            memories shared
                          </p>
                        </div>

                        <button
                          onClick={() =>
                            navigate(
                              `/dashboard/story-preview/${encodeURIComponent(
                                chapter.title.toLowerCase()
                              )}`
                            )
                          }
                          className="flex items-center cursor-pointer font-inter gap-2 px-3 sm:px-4 py-3 bg-[#EFF2F5] text-xs sm:text-sm text-black rounded-lg transition hover:bg-gray-200 whitespace-nowrap"
                        >
                          <Eye className="w-4 h-4" />
                          <span className="hidden sm:inline">
                            Preview Chapter
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* === Memories === */}
                    <div className="space-y-3 sm:space-y-4 ml-0 sm:ml-8 border-l-2 border-dashed border-gray-300 pl-4 sm:pl-6">
                      {visibleMemories.length === 0 ? (
                        <p className="text-base text-amber-500 ">
                          No memories yet in this chapter.
                        </p>
                      ) : (
                        visibleMemories.map((memory: any) => (
                          <div
                            key={memory.id}
                            onClick={() =>
                              navigate(
                                `/dashboard/memory-map-details/${memory.category}`
                              )
                            }
                            className="bg- mb-6 rounded-xl cursor-pointer p-6 min-h-42 border border-[#E4E4D6] transition transform hover:scale-[1.01] "
                          >
                            <div className="flex items-start justify-between mb-2 gap-2 space-x-5">
                              <h4 className="text-base sm:text-xl font-lora text-gray-900 flex-1 wrap-break-word">
                                {memory.title}
                              </h4>
                            </div>

                            {/* <p className="mt-4 text-gray-600 mb-3 w-[90%] line-clamp-3 font-inter text-base">
                              {memory.content}
                            </p> */}

                            <div
                              className="mt-4 text-gray-600 mb-3 w-[90%] line-clamp-3 font-inter text-base"
                              dangerouslySetInnerHTML={{
                                __html: memory.content,
                              }}
                            />
                            <div className="flex justify-between items-center mt-6">
                              <span className="text-gray-500 flex items-center gap-1">
                                <Calendar className="w-4 h-4 text-gray-600" />
                                {memory.timestamp}
                              </span>
                              <a
                                href="#"
                                className="text-teal-700 hover:text-teal-800 font-semibold whitespace-nowrap"
                              >
                                Read Full Story →
                              </a>
                            </div>
                          </div>
                        ))
                      )}

                      {/* Add Memory Button */}
                      <button
                        onClick={() => handleAddMemory(chapter.title)}
                        className="w-full cursor-pointer py-3 border-2 border-dashed border-teal-500 rounded-xl text-teal-700 hover:bg-teal-50 transition flex items-center justify-center gap-2 font-medium text-sm sm:text-base mt-4 shadow-inner"
                      >
                        <Plus className="w-5 h-5" />
                        Add a new memory to {chapter.title}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column untouched */}
        <div className="lg:col-span-1 space-y-6 order-1 lg:order-2">
          <div className="flex flex-col sm:flex-row gap-3 border border-red-50 p-2 rounded-2xl">
            <button
              // onClick={() => navigate("/dashboard")}
              onClick={() => navigate("/dashboard/fullStory")}
              className="px-4 py-3 flex-1 justify-center bg-[#F8E9D3] cursor-pointer hover:bg-[#f3d1a3] font-inter text-[#151518] font-semibold rounded-xl transition-colors flex items-center gap-2 w-full"
            >
              <Eye className="w-6 h-6" />
              View Full Story
            </button>
            <button
              onClick={() => navigate("/dashboard/memory-map")}
              className="flex-1 px-4 py-3 justify-center cursor-pointer font-inter bg-[#FFD467] rounded-xl hover:bg-[#d4aa3d] text-gray-700 font-medium transition-colors flex items-center gap-2 w-full"
            >
              <Map className="w-4 h-4" />
              Memory Map
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
