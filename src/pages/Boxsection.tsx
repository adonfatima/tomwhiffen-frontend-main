import { FiBookOpen } from "react-icons/fi";
import { LucidePenLine } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import EditStoryModal from "@/components/storypreview/EditStoryModal";
import { useGetProgressQuery } from "@/redux/features/progress/progressApi";
import Swal from "sweetalert2";
import { useCreatedInterviewMutation } from "@/redux/features/Interview/interviewApi";
import { toast } from "sonner";

const Boxsection = ({
  category,
  data,
  user,
  refetch,
}: {
  category: any;
  data: any;
  user: any;
  refetch: any;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const [createInterview] = useCreatedInterviewMutation();
  const { data: categoryProgress } = useGetProgressQuery(
    { user_id: user?._id, session_id: user?.session_id },
    { skip: !user?._id || !user?.session_id } // Skip until user is available
  );

  const handleAddMemory = async (category: string) => {
    console.log("iam the chapter Title and go for interview", category);

    // 🔥 Convert title to lowercase to match category_progress keys
    const key = category.toLowerCase();

    // 🔥 Check progress
    const selectedCategoryProgress =
      categoryProgress?.progress?.category_progress ||
      categoryProgress?.category_progress ||
      {};

    const progressValue = selectedCategoryProgress[key] ?? 0;

    console.log("Progress check:", key, progressValue);

    if (progressValue === 100) {
      Swal.fire({
        title: `Completed!`,
        html: `You completed all questions in this <strong>${category}</strong> category, please try another.`,
        icon: "info",
        confirmButtonText: "OK",
        confirmButtonColor: "#0d9488",
        allowOutsideClick: true,
        backdrop: true,
        timer: 2000,
      }).then(() => {
        //  Redirect after the alert closes
        navigate("/dashboard/memory-map");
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
    formData.append("text", `I want to shear my ${category} memory`);

    try {
      const response = await createInterview(formData).unwrap();
      console.log(" Interview created: from  the memory map page", response);
      navigate("/dashboard");
    } catch (error: any) {
      console.error(" API Error:", error);
      toast.error(error?.data?.message);
    }
  };

  console.log("i am the data form edit priview box {data?.category}", data);
  return (
    <div className="mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Box 1 - Edit Story */}
        <div className="p-6 border-1 border-[#DEDEDE] rounded-2xl bg-[#FFFFFF] hover:shadow-md transition duration-200">
          <h4 className="text-lg sm:text-xl font-semibold flex items-center mb-2 text-gray-900">
            <LucidePenLine className="mr-2 w-10 h-10 bg-[#F4F8F6] p-2 rounded-lg" />{" "}
            Edit Your Story
          </h4>

          <p className="text-sm sm:text-base font-inter py-4 text-[#151518] mb-4">
            Make changes to any chapter, add more details, or reorganize your
            story.
          </p>

          <button
            onClick={() => setIsOpen(true)}
            className="w-full py-2.5 font-medium text-gray-900 bg-[#FFD467] rounded-lg hover:bg-[#ffcc33] transition duration-150"
          >
            Edit Story
          </button>
        </div>

        {/* Box 2 - Add Memories */}
        <div className="p-6 border-1 border-[#DEDEDE] rounded-2xl bg-[#FFFFFF] hover:shadow-md transition duration-200">
          <h4 className="text-lg sm:text-xl font-semibold flex items-center mb-2 text-gray-900">
            <FiBookOpen className="mr-2 " /> Continue Adding
          </h4>

          <p className="text-sm sm:text-base py-4 text-[#151518]  mb-4">
            Your story can always hold more memories, photos, or details
            anytime. always hold more memories
          </p>

          <button
            // onClick={() => navigate(`/dashboard`)}
            onClick={() => handleAddMemory(category)}
            className="w-full py-2.5 font-medium cursor-pointer text-gray-900 bg-[#F4F4EB] rounded-lg hover:bg-[#eaeae0] transition duration-150"
          >
            Add More Memories
          </button>
        </div>
      </div>
      {/* edit  story modal  */}
      <EditStoryModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        data={data}
        refetch={refetch}
      />
    </div>
  );
};

export default Boxsection;
