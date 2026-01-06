import { useGetDetailsPageCommentBYIdQuery } from "@/redux/features/detailesPageComment/detailesPageComment";
import { RotateLoader } from "react-spinners";

export default function CommentDisplay({ memoryId }: { memoryId: string }) {
  const { data: commentData, isLoading } = useGetDetailsPageCommentBYIdQuery({
    id: memoryId,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <RotateLoader color="#36d7b7" />
      </div>
    );
  }

  return (
    <div className="py-6 mt-8 flex flex-col gap-6">
      {commentData?.comments?.length ? (
        commentData.comments.map((comment: any) => (
          <div
            key={comment._id}
            className="bg-[#FDFBF9] p-4 rounded-xl border border-[#DADADA] flex flex-col gap-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gray-300 rounded-full shrink-0" />
              <div className="flex-1">
                <span className="text-base font-inter font-medium text-[#25252B]">
                  {comment.userId?.fullName || "Unknown User"}:
                </span>
                <p className="text-base text-[#151518] mb-4 mt-2 font-inter">
                  {comment.text}
                </p>

                {/* Replies */}
                {comment.replay?.length > 0 && (
                  <div className="ml-8 mt-2 flex flex-col gap-3">
                    {comment.replay.map((reply: any) => (
                      <div
                        key={reply.createdAt}
                        className="bg-[#EFFAF6] p-3 rounded-lg flex items-start gap-3"
                      >
                        <div className="w-6 h-6 bg-gray-300 rounded-full shrink-0" />
                        <div className="flex-1">
                          <span className="text-base font-inter font-medium text-[#25252B]">
                            {reply.userId?.fullName || "Unknown User"} replied:
                          </span>
                          <p className="text-base text-[#151518] mt-1 font-inter">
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
        <p className="text-center text-gray-500">No comments yet.</p>
      )}
    </div>
  );
}
