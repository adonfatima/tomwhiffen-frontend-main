import { useParams, useLocation } from "react-router-dom";
import { StoryBanner } from "@/components/storypreview/StoryBanner";
import { RotateLoader } from "react-spinners";
import { useGetGenerateStoryByAiQuery } from "@/redux/features/story/storyPreviewApi";

const SharedStoryPage: React.FC = () => {
  const { userId, category } = useParams();
  // const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const session_id = queryParams.get("session") || "";

  const { data, isLoading, isError } = useGetGenerateStoryByAiQuery({
    user_id: userId || "",
    session_id,
    category: category,
  });

  console.log(data);
  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <RotateLoader color="#007a74" />
      </div>
    );

  if (isError || !data)
    return (
      <div className="text-center mt-20 text-red-500">
        No memory data found.
      </div>
    );

  const chapterText = data?.chapter || "No memory data available";
  const chapterCategory = data?.category || category;

  return (
    <div className="container mt-8 mx-auto md:px-0 px-4 pb-15">
      <StoryBanner />

      <div className="flex flex-col lg:flex-row mt-8 lg:space-x-8">
        <div className="w-full lg:w-3/4 mx-auto">
          <article>
            <div className="bg-[#FBFBF9] pb-12 border border-[#E4E4D6] rounded-2xl p-6">
              <div className="bg-[#F4F4ED] p-6 rounded-2xl shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg sm:text-xl font-medium font-inter text-[#205E72] bg-white px-6 py-2.5 rounded-full">
                    {chapterCategory?.charAt(0).toUpperCase() +
                      chapterCategory?.slice(1)}{" "}
                    Chapter
                  </h2>
                </div>

                <p className="mb-2 text-xs sm:text-base text-gray-700">
                  Page 1 of 1
                </p>
              </div>

              <div className="mt-12">
                {/* <p className="mb-6 text-sm sm:text-base font-inter text-gray-700 leading-relaxed whitespace-pre-line">
                  {chapterText}
                </p> */}
                <p
                  className="mb-6 text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: chapterText }}
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default SharedStoryPage;
