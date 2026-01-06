import {
  ArrowLeft,
  Calendar,
  Edit,
  Sparkles,
  Map,
  ArrowRight,
  Mail,
  Plus,
  Eye,
} from "lucide-react";
// import banner from "@/assets/memory-detailes-banner.png";
import WellComeHeader from "@/common/WellComeHeader";
import { useNavigate, useParams } from "react-router-dom";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import { useGetSingleMemoryCatagoryForDetailesPageQuery } from "@/redux/features/memoryMap/memoryMapApi";

import MemoryMapDetailesComment from "@/components/MemoryMapComponent/MemoryMapDetailesComment";
import { RotateLoader } from "react-spinners";
import {
  useAskQuestionMutation,
  useDeleteQuestionMutation,
  useGetSingleCategoryQuestionQuery,
} from "@/redux/features/question/questionApi";
import { useEffect, useState } from "react";
import { useInviteUserMutation } from "@/redux/features/invietion/invietionApi";
import { toast } from "sonner";
import { useGetProgressQuery } from "@/redux/features/progress/progressApi";
import AnswerPopup from "@/components/memoryMapDetailes/AnswerPopup";

export default function MemoryMapDetailes2() {
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteUser, { isLoading: isInviting }] = useInviteUserMutation();
  // const [answerQuestion] = useAnswerQuestionMutation();
  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  // const [answer, setAnswer] = useState("");
  const [deleteQuestion] = useDeleteQuestionMutation();
  const [loadingQuestionId, setLoadingQuestionId] = useState<string | null>(
    null
  );
  const [newQuestion, setNewQuestion] = useState("");
  const [askQuestion, { isLoading: isAsking }] = useAskQuestionMutation();

  console.log("iam the select Question", selectedQuestion);
  const navigate = useNavigate();
  const { category } = useParams();
  const user = useAppSelector(selectCurrentUser);

  const {
    data,
    isLoading,
    isError,
    refetch: refetchCategoryAllData,
  } = useGetSingleMemoryCatagoryForDetailesPageQuery({
    user_id: user?._id,
    category: category,
  });

  console.log("i am the data for memory detailes page...", data);

  // const { data: progressData } = useGetProgressQuery(
  //   { user_id: user?._id, session_id: user?.session_id },
  //   { skip: !user?._id || !user?.session_id }
  // );

  const { data: progressData, refetch: refetchProgress } = useGetProgressQuery(
    { user_id: user?._id, session_id: user?.session_id },
    {
      skip: !user?._id || !user?.session_id,
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
      refetchOnReconnect: true,
    }
  );
  console.log("iam the category  progress data..", progressData);
  useEffect(() => {
    if (user?._id && user?.session_id) {
      refetchProgress();
    }
  }, [user?._id, user?.session_id]);

  // Format timestamp
  const formatDate = (ts: string) => {
    if (!ts) return "N/A";
    return new Date(ts).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const {
    data: question,
    isLoading: questionLoading,
    refetch,
  } = useGetSingleCategoryQuestionQuery({
    userId: user?._id,
    category: category,
  });

  console.log("i am the data for question", question);

  if (questionLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <RotateLoader color="#205e72" />
      </div>
    );
  }

  // invite  user by email
  const handleInvite = async () => {
    if (!inviteEmail) return toast.error("Please enter an email address");
    if (!user?._id) return toast.error("User info not loaded yet");

    //  log the exact body being sent
    const payload = {
      inviteEmail: inviteEmail,
      storyOwnerId: user._id,
      category: category,
    };
    console.log(" Sending invite payload:", payload);

    try {
      const response = await inviteUser(payload).unwrap();

      console.log("Invite API Response:", response);

      toast.success("Invitation sent successfully!");
      setInviteEmail("");
    } catch (err: any) {
      console.error(" Invite error:", err);
      toast.error(err?.data?.message || "Failed to send invite");
    }
  };

  // Open popup
  const openPopup = (q: any) => {
    setSelectedQuestion(q);
  };

  // Close popup
  const closePopup = () => {
    setSelectedQuestion(null);
  };

  // Submit answer
  // Submit answer
  // const submitAnswer = async () => {
  //   if (!answer.trim()) {
  //     toast.error("Please enter an answer");
  //     return;
  //   }

  //   const payload = {
  //     questionId: selectedQuestion._id,
  //     question: selectedQuestion.question,
  //     answar: answer,
  //     category: category,
  //     user_id: user?._id,
  //     session_id: user?.session_id,
  //   };
  //   console.log("Sending answer payload:", payload);

  //   try {
  //     const response = await answerQuestion(payload).unwrap();
  //     console.log("Backend replay answer response:", response);

  //     // Show backend message in toast if available
  //     toast.success(response?.message);
  //     refetch();
  //     closePopup();
  //     setAnswer("");
  //     refetch();
  //   } catch (err: any) {
  //     console.error("Error submitting answer:", err);
  //     // Some APIs may return err.data.message or err.error
  //     toast.error(
  //       err?.data?.message || err?.error || "Failed to submit answer"
  //     );
  //   }
  // };

  // handel dclient answer
  const handleDelete = async (questionId: string) => {
    try {
      setLoadingQuestionId(questionId); // mark this one as loading
      const response = await deleteQuestion({ questionId }).unwrap();

      if (response.success) {
        toast.success(response.message || "Question deleted successfully!");
      } else {
        toast.error(response.message || "Failed to delete question.");
      }

      console.log("Delete response:", response);
    } catch (err) {
      console.error("Failed to delete question:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoadingQuestionId(null); // reset loading
    }
  };

  // handel won question
  const handleAskQuestion = async () => {
    if (!newQuestion.trim()) return toast.error("Please type a question");

    const questionData = {
      question: newQuestion,
      questionUserId: user?._id!, // current user (asking)
      questionWonerId: user?._id, // the memory owner's ID
      category: category,
    };

    console.log("Question Data Sending:", questionData);

    try {
      const res = await askQuestion(questionData).unwrap();
      console.log("Question Response:", res);

      // Show toast based on backend message
      if (res.success) {
        toast.success(res.message || "Question posted successfully!");
        setNewQuestion("");
        refetch();
      } else {
        toast.error(res.message || "Failed to post question");
      }
    } catch (error: any) {
      // If error is an RTK query error
      const errMsg = error?.data?.message || "Failed to post question";
      toast.error(errMsg);
      console.error("Ask question error:", error);
    }
  };

  console.log("i am catagory progress data from detailes page", progressData);
  return (
    <div className="container mx-auto md:px-0 px-4 mt-28">
      <WellComeHeader />
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8  ">
        {/* Left Column - Memory Content */}
        <div className="lg:col-span-2 order-2 lg:order-1 overflow-y-auto ">
          <div className="py-0 flex items-center justify-between  ">
            <div className="flex items-center gap-4">
              <button
                onClick={() => window.history.back()}
                className="p-2 bg-[#EFF2F5] cursor-pointer hover:bg-gray-300 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div>
                <h1 className="text-xl font-semibold text-[#284F5C]">
                  {category || "Category"}
                </h1>
              </div>
            </div>
          </div>
          {/* {progressData && (
            <div className="space-y-2 mt-4 mb-6">
             
              {(() => {
                const categoryProgress = category
                  ? progressData.category_progress?.[category] ?? 0
                  : 0;
                const maxCategoryProgress = 600; // adjust based on your backend
                const categoryProgressPercent = Math.min(
                  100,
                  Math.round((categoryProgress / maxCategoryProgress) * 100)
                );
                return (
                  <>
                    <div className="text-sm font-medium text-foreground">
                      Category Progress: {categoryProgressPercent}%
                    </div>
                    <div className="w-full h-2 bg-[#EFEDEA] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#EEC792] transition-all duration-300 ease-out rounded-full"
                        style={{ width: `${categoryProgressPercent}%` }}
                      />
                    </div>
                  </>
                );
              })()}
            </div>
          )} */}

          {progressData && (
            <div className="space-y-2 mt-4 mb-6">
              {(() => {
                // get progress directly from backend
                const categoryProgressPercent = category
                  ? progressData.category_progress?.[category] ?? 0
                  : 0;

                return (
                  <>
                    <div className="text-sm font-medium text-foreground">
                      Category Progress: {categoryProgressPercent}%
                    </div>
                    <div className="w-full h-2 bg-[#EFEDEA] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#EEC792] transition-all duration-300 ease-out rounded-full"
                        style={{ width: `${categoryProgressPercent}%` }}
                      />
                    </div>
                  </>
                );
              })()}
            </div>
          )}
          <h2 className="text-xl font-medium font-lora text-[#0A0A0A] mt-3 mb-6">
            Your Memory
          </h2>

          {/* Memory Cards */}
          {isLoading && (
            <div className="flex justify-center items-center ">
              <RotateLoader color="#205E72" />
            </div>
          )}
          {isError && <p>Error loading memories.</p>}

          {!isLoading &&
            !isError &&
            (!data?.data || data.data.length === 0) && (
              <p className="text-center text-gray-500 mt-10">
                No data available.
              </p>
            )}

          {data?.data?.map((item: any) => {
            return (
              <div
                key={item._id}
                className="bg-[#FBFBF9] rounded-2xl border border-[#E4E4D6] p-6 mb-6"
              >
                <div className="flex items-center justify-between mb-4">
                  {/* <h3>i am catagory: {item.category}</h3>
                  <h3>Serial No: {index + 1}</h3> */}
                  <div className="flex items-center gap-2 text-sm text-gray-600 font-base font-inter">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(item.timestamp)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        navigate(`/dashboard/editstory/${item.category}`)
                      }
                      className="px-3 py-1.5 text-sm bg-[#F6EDE0] cursor-pointer font-inter text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-1.5"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                  </div>
                </div>

                {/* Memory Image */}
                {/* <div className="mb-4 rounded-xl overflow-hidden mt-10">
                  {item.photos?.[0] && (
                    <img
                      src={item.photos[0]}
                      alt="Memory Banner"
                      className="w-full h-96 object-top rounded-2xl"
                    />
                  )}
                </div> */}

                {/* Memory Text */}
                <div className="flex items-start justify-between mb-2 gap-2 space-x-5 mt-8">
                  <h4 className="text-base sm:text-xl font-lora text-gray-900 flex-1 wrap-break-word">
                    {item.question}
                  </h4>
                </div>
                {/* <p className="text-[#151518] text-base font-inter mt-4 leading-relaxed mb-4 ">
                  {item.response}
                 
                </p> */}

                <div
                  className="mt-4 text-gray-600 mb-3 w-[90%] line-clamp-3 font-inter text-base"
                  dangerouslySetInnerHTML={{
                    __html: item.response,
                  }}
                />

                {/* Read More Button */}
                <button
                  onClick={() => navigate(`/dashboard/contributor/${item._id}`)}
                  className="text-[#205E72] font-inter mt-8 mb-1 cursor-pointer font-medium text-sm hover:text-teal-800 transition-colors flex items-center gap-1 text-lg"
                >
                  Read More <ArrowRight className="w-4 h-4 ml-2" />
                </button>
                <div className="  mt-4">
                  <MemoryMapDetailesComment memory={item._id} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column - Upcoming Questions */}
        <div className="lg:col-span-1 space-y-6 order-1 lg:order-2">
          <div className="flex flex-col sm:flex-row gap-3 border border-red-50 p-2 rounded-2xl">
            {/* <button
              onClick={() => navigate("/dashboard")}
              className="px-4 py-3 flex-1 justify-center bg-[#F8E9D3] cursor-pointer hover:bg-[#f3d1a3] font-inter text-[#151518] font-semibold rounded-xl transition-colors flex items-center gap-2 w-full"
            >
              <MessageSquare className="w-4 h-4" />
              Interview Mode
            </button> */}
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

          <div className="bg-white rounded-xl  p-5 border border-gray-200">
            <h3 className="text-2xl font-lora font-medium text-[#284F5C] mb-2">
              Invite Family
            </h3>
            <p className="text-base text-gray-600 mb-4">
              Invite family members to contribute memories and stories.
            </p>
            <div className="flex flex-col sm:flex-row sm:space-x-3 space-y-3 sm:space-y-0 w-full max-w-md mx-auto">
              <input
                type="email"
                placeholder="family@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="flex-1 px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#205E72] focus:border-[#205E72] transition"
              />

              <button
                onClick={handleInvite}
                disabled={isInviting}
                className="px-4 py-2 cursor-pointer bg-[#205E72] text-white rounded-lg hover:bg-teal-800 transition font-medium flex items-center justify-center gap-2 text-sm shadow-teal-500/30 disabled:opacity-50 sm:w-auto w-full"
              >
                <Mail className="w-4 h-4" />
                {isInviting ? "Sending..." : "Send Invite"}
              </button>
            </div>
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Upcoming Questions
          </h2>

          {/* Question Cards */}
          <div className="space-y-6">
            {question?.data?.data?.map((q: any) => (
              <div
                key={q._id}
                className="border border-[#B4B4B4] py-6 rounded-2xl p-4"
              >
                <div className="flex justify-end  mb-2">
                  {user?._id === q.questionUserId && (
                    <span className="ml-2 text-sm font-semibold text-[#205e72]">
                      (Me)
                    </span>
                  )}
                </div>
                <p className="text-lg font-inter text-gray-800 mb-2 ">
                  {q.question}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  {/* Answer Button */}
                  <button
                    onClick={() => openPopup(q)}
                    className="flex-1 px-4 py-3 border border-[#205E72] hover:bg-[#205E72] 
          hover:text-white rounded-xl cursor-pointer transition-colors 
          text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Answer This
                  </button>

                  {/* Decline Button */}
                  <button
                    onClick={() => handleDelete(q._id)}
                    disabled={loadingQuestionId === q._id}
                    className="flex-1 px-4 py-3 border border-[#f3b1bd] hover:bg-[#FB6F9E] 
          hover:text-white rounded-xl cursor-pointer transition-colors 
          text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    {loadingQuestionId === q._id ? "Declining..." : "Decline"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* add here won question  */}
          <div>
            <div className="bg-[#F6F9F6] rounded-2xl shadow-sm p-6">
              <h2 className="text-2xl py-3 font-medium text-gray-900 mb-4">
                Ask your own question?
              </h2>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your question"
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  className="flex-1 px-4 py-2 border border-[#DAE2DA] bg-[#FDFDFE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#205E72] text-sm"
                />
                <button
                  onClick={handleAskQuestion}
                  disabled={isAsking}
                  className="px-4 py-2 bg-[#205E72] cursor-pointer text-white rounded-lg hover:bg-teal-800 transition-colors flex items-center gap-1 text-sm"
                >
                  <Plus size={16} />
                  {isAsking ? "Adding..." : "Add"}
                </button>
              </div>
            </div>
          </div>
          {/* Answer Popup */}
          {/* {selectedQuestion && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-2xl w-full max-w-md">
                <h2 className="text-lg font-semibold mb-4">
                  Answer the question
                </h2>
                <p className="text-gray-700 mb-4">
                  {selectedQuestion.question}
                </p>
                <textarea
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Type your answer..."
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg p-2 mb-4"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={closePopup}
                    className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={submitAnswer}
                    className="px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          )} */}

          <AnswerPopup
            selectedQuestion={selectedQuestion}
            closePopup={closePopup}
            category={category}
            user={user}
            refetch={refetch} // to refresh questions after answering
            refetchCategoryAllData={refetchCategoryAllData}
          />
        </div>
      </div>
    </div>
  );
}
