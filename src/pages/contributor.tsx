import { ArrowLeft, Plus } from "lucide-react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import ContributerBanner from "@/components/contributerComponents/ContributerBanner";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import {
  useGetCommentsByMemoryIdQuery,
  useCreateCommentMutation,
} from "@/redux/features/comments/commentApi";
import { useGetSingleHistoryByIdQuery } from "@/redux/features/memoryMap/memoryMapApi";
import { toast } from "sonner";
import { useAskQuestionMutation } from "@/redux/features/question/questionApi";
import { RotateLoader } from "react-spinners";

const Contributor = () => {
  const { id } = useParams(); // memoryId
  const user = useAppSelector(selectCurrentUser);
  console.log("iam the user from contributor", user);
  const [askQuestion, { isLoading: isAsking }] = useAskQuestionMutation();

  // Fetch memory data
  const {
    data: memoryResponse,
    isLoading: isMemoryLoading,
    isError: isMemoryError,
  } = useGetSingleHistoryByIdQuery({
    // user_id: user?._id!,?.user
    memoryId: id!,
  });

  console.log("i am the memory res", memoryResponse?.data?.user);
  const userFromMemory = memoryResponse?.data?.user;
  console.log("i am the user from memory", userFromMemory);
  const memory = memoryResponse?.data?.result?.[0];
  console.log("i am the data in the contrebutor page", memory);

  // Comments
  const {
    data: commentsData,
    isLoading: isCommentsLoading,
    refetch,
  } = useGetCommentsByMemoryIdQuery(id!, { skip: !id });
  console.log("hey i am the comment data from contrebutor page", commentsData);

  const [createComment, { isLoading: isPosting }] = useCreateCommentMutation();
  const [newComment, setNewComment] = useState("");
  const [newQuestion, setNewQuestion] = useState("");

  // Handle comment post
  const handlePostComment = async () => {
    if (!newComment.trim()) return toast.error("Please enter a comment");

    const commentData = {
      memoryId: id,
      userId: user?._id!,
      text: newComment,
      category: memory?.category,
    };

    try {
      await createComment(commentData).unwrap();
      toast.success("Comment posted successfully");
      setNewComment("");
      refetch();
    } catch (error) {
      toast.error("Failed to post comment");
      console.error(error);
    }
  };

  //  Handle ask question (based on Postman)
  const handleAskQuestion = async () => {
    if (!newQuestion.trim()) return toast.error("Please type a question");

    const questionData = {
      question: newQuestion,
      questionUserId: user?._id!, // current user (asking)
      questionWonerId: memory?.user_id, // the memory owner's ID
      category: memory?.category,
    };

    console.log("Question Data Sending:", questionData);

    try {
      const res = await askQuestion(questionData).unwrap();
      console.log("Question Response:", res);

      // Show toast based on backend message
      if (res.success) {
        toast.success(res.message || "Question posted successfully!");
        setNewQuestion("");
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

  if (isMemoryLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <RotateLoader color="#205e72" />
      </div>
    );
  }
  if (isMemoryError)
    return (
      <p className="text-center mt-20 text-red-500">Failed to load memory.</p>
    );

  return (
    <div className="container mx-auto mt-22 ">
      <div className="mb-4">
        <button
          onClick={() => window.history.back()}
          className="p-2 bg-[#EFF2F5] cursor-pointer hover:bg-gray-300 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
      <ContributerBanner fullName={userFromMemory?.fullName || "User"} />

      <div className="flex flex-col lg:flex-row gap-8 mt-10 lg:px-0 px-4">
        {/* ========= Main Memory Content ========= */}
        <div className="bg-[#FBFBF9] border border-[#E4E4D6] p-6 rounded-2xl shadow-sm flex-1 max-w-6xl mx-auto">
          {/* Header */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-lora text-[#0A0A0A]">
                {memory?.category || "Memory Detail"}
              </h1>
              <div className="text-sm text-gray-500 font-inter">
                Shared by{" "}
                <span className="text-teal-600">
                  {userFromMemory?.fullName || "User"}
                </span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="p-6">
            {memory?.photos?.length > 0 && (
              <img
                src={memory.photos[0]}
                alt="Memory"
                className="w-full h-96 object-cover rounded-2xl"
              />
            )}
            <h2 className="text-center pt-2 text-gray-400">
              {memory?.photo_caption}
            </h2>
          </div>

          {/* Description */}
          <div className="p-6">
            {/* <p className="text-[#151518] font-inter leading-relaxed">
              {memory?.response ||
                memory?.snippet ||
                memory?.question ||
                "No content available"}
            </p> */}
            <div
              dangerouslySetInnerHTML={{
                __html: memory?.response || memory?.display_text,
              }}
            />
            <p className="text-sm text-gray-400 mt-4">
              {new Date(memory?.timestamp!).toLocaleString()}
            </p>
          </div>

          {/* Comments */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-6">Comments</h2>

            <div className="space-y-6">
              {isCommentsLoading ? (
                <p className="text-gray-500 text-center">Loading comments...</p>
              ) : commentsData?.comments?.length > 0 ? (
                commentsData.comments.map((comment: any) => (
                  <div key={comment._id} className="relative">
                    {/* ===== Main Comment ===== */}
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-lg font-semibold text-white shrink-0">
                        {comment?.userId?.fullName
                          ? comment.userId.fullName.charAt(0).toUpperCase()
                          : "U"}
                      </div>

                      <div className="flex-1">
                        <div className="bg-[#F4F4EB] rounded-2xl px-6 py-4">
                          <h3 className="font-semibold text-gray-900 mb-2">
                            {comment?.userId?.fullName || "Anonymous User"}
                          </h3>
                          <p className="text-[#151518]">{comment.text}</p>
                        </div>
                        <div className="mt-2 ml-6">
                          <span className="text-sm text-gray-500">
                            {new Date(comment.createdAt).toLocaleString()}
                          </span>
                        </div>

                        {/* ===== Replies Section ===== */}
                        {comment.replay?.length > 0 && (
                          <div className="ml-10 mt-4 space-y-3">
                            {comment.replay.map((reply: any) => (
                              <div
                                key={reply._id || reply.createdAt}
                                className="flex gap-3 items-start"
                              >
                                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-700 shrink-0">
                                  {reply?.userId?.fullName
                                    ? reply.userId.fullName
                                        .charAt(0)
                                        .toUpperCase()
                                    : "U"}
                                </div>
                                <div className="flex-1 bg-[#EFFAF6] p-3 rounded-2xl">
                                  <h4 className="font-medium text-gray-900 text-sm mb-1">
                                    {reply?.userId?.fullName || "User"} replied:
                                  </h4>
                                  <p className="text-gray-800 text-sm">
                                    {reply.text}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center">No comments yet.</p>
              )}
            </div>

            {/* Comment Input */}
            <div className="bg-[#F4F4EB] p-4 mt-8 rounded-2xl">
              <div className="mt-8 flex gap-4 items-start">
                <div className="flex-1">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Write your comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full px-6 py-4 pr-12 rounded-full border border-gray-200 focus:outline-none focus:border-gray-300 text-gray-900 placeholder-gray-500"
                    />
                    {/* <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      <Camera size={20} />
                    </button> */}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  onClick={handlePostComment}
                  disabled={isPosting}
                  className="bg-[#205E72] cursor-pointer hover:bg-teal-800 text-white px-8 py-3 rounded-lg font-medium transition-colors disabled:opacity-60"
                >
                  {isPosting ? "Posting..." : "Post Comment"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ========= Sidebar: Ask your own question ========= */}
        <div className="w-full sm:w-96 mx-auto lg:mx-0">
          <div className="bg-[#F6F9F6] rounded-2xl shadow-sm p-6">
            <h2 className="text-2xl py-3 font-medium text-gray-900 mb-4">
              Ask your question?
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
      </div>
    </div>
  );
};

export default Contributor;

// import { Camera, Plus } from "lucide-react";
// import { useState } from "react";
// import { useParams } from "react-router-dom";
// import ContributerBanner from "@/components/contributerComponents/ContributerBanner";
// import { useAppSelector } from "@/hooks/useRedux";
// import { selectCurrentUser } from "@/redux/features/auth/authSlice";
// import {
//   useGetCommentsByMemoryIdQuery,
//   useCreateCommentMutation,
// } from "@/redux/features/comments/commentApi";
// import { useGetSingleHistoryByIdQuery } from "@/redux/features/memoryMap/memoryMapApi";
// import { toast } from "sonner";
// import { useAskQuestionMutation } from "@/redux/features/question/questionApi";

// const Contributor = () => {
//   const { id } = useParams(); // memoryId
//   const user = useAppSelector(selectCurrentUser);
//   const [askQuestion, { isLoading: isAsking }] = useAskQuestionMutation();

//   // Fetch single memory
//   const {
//     data: memoryResponse,
//     isLoading: isMemoryLoading,
//     isError: isMemoryError,
//   } = useGetSingleHistoryByIdQuery({
//     user_id: user?._id!,
//     memoryId: id!,
//   });
//   console.log("iam the memory rex", memoryResponse);

//   const memory = memoryResponse?.data?.[0]; // single memory object
//   console.log("iam data for memory ", memory);

//   // Fetch comments
//   const {
//     data: commentsData,
//     isLoading: isCommentsLoading,
//     refetch,
//   } = useGetCommentsByMemoryIdQuery(id!, { skip: !id });

//   const [createComment, { isLoading: isPosting }] = useCreateCommentMutation();
//   const [newComment, setNewComment] = useState("");
//   const [newQuestion, setNewQuestion] = useState("");

//   const handlePostComment = async () => {
//     if (!newComment.trim()) return toast.error("Please enter a comment");

//     const commentData = {
//       memoryId: id,
//       userId: user?._id!,
//       text: newComment,
//       category: memory?.category,
//     };

//     // Log the data before sending to backend
//     console.log("Comment data to post:", commentData);

//     try {
//       const res = await createComment(commentData).unwrap();
//       console.log(res);

//       toast.success("Comment posted successfully");
//       setNewComment("");
//       refetch(); // Refresh comments
//     } catch (error) {
//       toast.error("Failed to post comment");
//       console.error(error);
//     }
//   };

//   const handleAskQuestion = async () => {
//     if (!newQuestion.trim()) return toast.error("Please type a question");

//     try {
//       await askQuestion({
//         question: newQuestion,
//         questionUserId: user?._id!,
//         questionWonerId: user?._id!,
//         category: memory?.category || "general",
//       }).unwrap();

//       toast.success("Question posted successfully!");
//       setNewQuestion(""); // clear input
//     } catch (error) {
//       toast.error("Failed to post question");
//       console.error(error);
//     }
//   };

//   if (isMemoryLoading)
//     return <p className="text-center mt-20 text-gray-500">Loading memory...</p>;
//   if (isMemoryError)
//     return (
//       <p className="text-center mt-20 text-red-500">Failed to load memory.</p>
//     );

//   return (
//     <div className="container mx-auto mt-6">
//       <ContributerBanner />

//       <div className="flex flex-col lg:flex-row gap-8 mt-16 lg:px-0 px-4">
//         {/* ======= Main Content ======= */}
//         <div className="bg-[#FBFBF9] border border-[#E4E4D6] p-6 rounded-2xl shadow-sm flex-1 max-w-6xl mx-auto">
//           {/* Header */}
//           <div className="p-6 border-b border-gray-100">
//             <div className="flex items-center justify-between">
//               <h1 className="text-2xl font-lora text-[#0A0A0A]">
//                 {memory?.category || "Memory Detail"}
//               </h1>
//               <div className="text-sm text-gray-500 font-inter">
//                 Shared by{" "}
//                 <span className="text-teal-600">
//                   {user?.fullName || "User"}
//                 </span>
//               </div>
//             </div>
//           </div>

//           {/* Hero Image */}
//           <div className="p-6">
//             {memory?.photos?.length > 0 ? (
//               <img
//                 src={memory.photos[0]}
//                 alt="Memory visual"
//                 className="w-full h-96 object-cover rounded-2xl"
//               />
//             ) : (
//               <div className="w-full h-96 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500">
//                 No Image Available
//               </div>
//             )}
//           </div>

//           {/* Memory Text */}
//           <div className="p-6">
//             <p className="text-[#151518] font-inter leading-relaxed">
//               {memory?.response ||
//                 memory?.snippet ||
//                 memory?.question ||
//                 "No content available"}
//             </p>
//             <p className="text-sm text-gray-400 mt-2">
//               {new Date(memory?.timestamp!).toLocaleString()}
//             </p>
//           </div>

//           {/* Comments Section */}
//           <div className="mt-10">
//             <h2 className="text-2xl font-semibold mb-6">Comments</h2>

//             {/* Comments List */}
//             <div className="space-y-6">
//               {isCommentsLoading ? (
//                 <p className="text-gray-500 text-center">Loading comments...</p>
//               ) : commentsData?.comments?.length > 0 ? (
//                 commentsData.comments.map((comment: any) => (
//                   <div key={comment._id} className="relative">
//                     <div className="flex gap-4">
//                       <img
//                         src={
//                           comment?.userId?.avatar ||
//                           "https://cdn-icons-png.flaticon.com/512/9131/9131529.png"
//                         }
//                         alt={comment?.userId?.fullName || "User"}
//                         className="w-12 h-12 rounded-full object-cover shrink-0"
//                       />
//                       <div className="flex-1">
//                         <div className="bg-[#F4F4EB] rounded-2xl px-6 py-4">
//                           <h3 className="font-semibold text-gray-900 mb-2">
//                             {comment?.userId?.fullName || "Anonymous User"}
//                           </h3>
//                           <p className="text-[#151518] font-inter leading-relaxed">
//                             {comment.text}
//                           </p>
//                         </div>
//                         <div className="mt-2 ml-6">
//                           <span className="text-sm text-gray-500">
//                             {new Date(comment.createdAt).toLocaleString()}
//                           </span>
//                         </div>
//                       </div>
//                     </div>

//                     {/* Replies */}
//                     {comment.replay && comment.replay.length > 0 && (
//                       <div className="mt-4 ml-12 space-y-4">
//                         {comment.replay.map((reply: any, idx: number) => (
//                           <div key={idx} className="flex gap-3">
//                             <img
//                               src="https://cdn-icons-png.flaticon.com/512/9131/9131529.png"
//                               alt="Reply user"
//                               className="w-10 h-10 rounded-full object-cover"
//                             />
//                             <div className="bg-[#F4F4EB] px-5 py-3 rounded-2xl flex-1">
//                               <p className="text-[#151518] text-sm">
//                                 {reply.text}
//                               </p>
//                               <span className="text-xs text-gray-500 block mt-1">
//                                 {new Date(reply.createdAt).toLocaleString()}
//                               </span>
//                             </div>
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 ))
//               ) : (
//                 <p className="text-gray-500 text-center">No comments yet.</p>
//               )}
//             </div>

//             {/* Comment Input */}
//             <div className="bg-[#F4F4EB] p-4 mt-8 rounded-2xl">
//               <div className="mt-8 flex gap-4 items-start">
//                 <img
//                   src={
//                     user?.avatar ||
//                     "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
//                   }
//                   alt="Current user"
//                   className="w-12 h-12 rounded-full object-cover shrink-0"
//                 />
//                 <div className="flex-1">
//                   <div className="relative">
//                     <input
//                       type="text"
//                       placeholder="Write your comment..."
//                       value={newComment}
//                       onChange={(e) => setNewComment(e.target.value)}
//                       className="w-full px-6 py-4 pr-12 rounded-full border border-gray-200 focus:outline-none focus:border-gray-300 text-gray-900 placeholder-gray-500"
//                     />
//                     <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
//                       <Camera size={20} />
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               {/* Post Button */}
//               <div className="mt-4 flex justify-end">
//                 <button
//                   onClick={handlePostComment}
//                   disabled={isPosting}
//                   className="bg-[#205E72] hover:bg-teal-800 font-inter text-white px-8 py-3 rounded-lg font-medium transition-colors disabled:opacity-60"
//                 >
//                   {isPosting ? "Posting..." : "Post Comment"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ======= Sidebar ======= */}
//         <div className="w-full sm:w-96 mx-auto lg:mx-0">
//           <div className="bg-[#F6F9F6] rounded-2xl shadow-sm p-6">
//             <h2 className="text-2xl py-3 font-medium text-gray-900 mb-4">
//               Ask your own question?
//             </h2>
//             <div className="flex gap-2">
//               <input
//                 type="text"
//                 placeholder="Type your question"
//                 value={newQuestion} // bind value
//                 onChange={(e) => setNewQuestion(e.target.value)} // update state
//                 className="flex-1 px-4 py-2 border border-[#DAE2DA] bg-[#FDFDFE] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#205E72] focus:border-transparent text-sm"
//               />
//               <button
//                 onClick={handleAskQuestion} // call mutation on click
//                 disabled={isAsking} // disable while sending
//                 className="px-4 py-2 bg-[#205E72] text-white rounded-lg hover:bg-teal-800 transition-colors flex items-center gap-1 text-sm"
//               >
//                 <Plus size={16} />
//                 {isAsking ? "Adding..." : "Add"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Contributor;
