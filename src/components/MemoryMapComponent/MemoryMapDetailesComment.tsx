import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import {
  useAddReplyToCommentMutation,
  useGetDetailsPageCommentBYIdQuery,
  useSkipCommentDetailsPageMutation,
} from "@/redux/features/detailesPageComment/detailesPageComment";
import { useState } from "react";
import { RotateLoader } from "react-spinners";
import { toast } from "sonner";

export default function MemoryMapDetailesComment({ memory }: { memory: any }) {
  const user = useAppSelector(selectCurrentUser);
  // const memory = "53642b95-341f-4222-9aab-15b088b0e946";
  const {
    data: commentData,
    isLoading,
    refetch,
    // isError,
  } = useGetDetailsPageCommentBYIdQuery({ id: memory });

  const [skipCommentDetailsPage, { isLoading: isSkipping }] =
    useSkipCommentDetailsPageMutation();
  const [addReplyToComment, { isLoading: isReplying }] =
    useAddReplyToCommentMutation();

  // State to track which comment input is open
  const [replyInputOpen, setReplyInputOpen] = useState<{
    [key: string]: boolean;
  }>({});
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});

  const handleReply = async (commentId: string) => {
    if (!replyText[commentId]) return;
    try {
      await addReplyToComment({
        commentId,
        userId: user?._id,
        text: replyText[commentId],
      }).unwrap();

      toast.success("Reply added successfully 🎉");
      setReplyText((prev) => ({ ...prev, [commentId]: "" }));
      setReplyInputOpen((prev) => ({ ...prev, [commentId]: false }));
      refetch(); // refresh comments
    } catch (err) {
      toast.error("Failed to add reply 😢");
      console.error(err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <RotateLoader color="#36d7b7" />
      </div>
    );
  }
  if (!commentData?.comments?.length) return null; // <--- nothing to render if no comments

  return (
    <div>
      {/* Comment section dynamically from backend */}
      <div className=" h-[200px] overflow-y-scroll flex flex-col gap-6">
        {commentData?.comments?.map((comment: any) => (
          <div
            key={comment?._id}
            className="bg-[#FDFBF9] p-4 rounded-xl border border-[#DADADA] flex flex-col gap-4"
          >
            {/* Comment */}
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full shrink-0" />
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-base font-inter font-medium text-[#25252B]">
                    {comment.userId?.fullName || "Unknown User"}
                  </span>
                  {/* <span className="px-3 py-1 bg-[#EEEEE5] text-[#284F5C] text-sm rounded-full">
                    Pending
                  </span> */}
                </div>
                <p className="text-base text-[#151518] mb-6 mt-6 font-inter">
                  {comment.text}
                </p>
                <div className="flex items-center mt-4 gap-2">
                  {/* Toggle input for reply */}
                  <button
                    onClick={() =>
                      setReplyInputOpen((prev) => ({
                        ...prev,
                        [comment._id]: !prev[comment._id],
                      }))
                    }
                    className="px-4 py-3 font-inter cursor-pointer bg-[#205E72] text-white rounded-lg hover:bg-teal-800 transition-colors text-sm font-medium"
                  >
                    Answer this comment
                  </button>

                  {!comment.isSkip && (
                    <button
                      disabled={isSkipping}
                      onClick={async () => {
                        try {
                          await skipCommentDetailsPage(comment._id).unwrap();
                          toast.success("Comment skipped successfully 🎉");
                          refetch();
                        } catch (err) {
                          toast.error("Failed to skip comment 😢");
                          console.error(err);
                        }
                      }}
                      className="px-4 py-3 font-inter cursor-pointer bg-[#F8E9D3] text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
                    >
                      {isSkipping ? "Skipping..." : "Skip for now"}
                    </button>
                  )}
                </div>

                {/* Reply input */}
                {replyInputOpen[comment._id] && (
                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      value={replyText[comment._id] || ""}
                      onChange={(e) =>
                        setReplyText((prev) => ({
                          ...prev,
                          [comment._id]: e.target.value,
                        }))
                      }
                      className="flex-1 p-2 border border-gray-300 rounded-lg text-sm font-inter"
                      placeholder="Write your reply..."
                    />
                    <button
                      onClick={() => handleReply(comment._id)}
                      disabled={isReplying}
                      className="px-4 py-2 bg-[#205E72] text-white rounded-lg text-sm font-medium hover:bg-teal-800 transition-colors"
                    >
                      {isReplying ? "Replying..." : "Reply"}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Replies */}
            {comment.replay?.length > 0 && (
              <div className="ml-12 mt-4 flex flex-col gap-4">
                {comment.replay.map((reply: any) => (
                  <div
                    key={reply.createdAt}
                    className="bg-[#EFFAF6] p-3 rounded-lg flex items-start gap-3"
                  >
                    <div className="w-6 h-6 bg-gray-300 rounded-full shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-base font-inter font-medium text-[#25252B]">
                          {reply.userId?.fullName || "Unknown User"} Replied:
                        </span>
                      </div>
                      <p className="text-base text-[#151518] font-inter">
                        {reply.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
