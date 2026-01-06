import React, { useEffect, useState } from "react";

import Boxsection from "./Boxsection";
import {
  ArrowLeft,
  DownloadIcon,
  Eye,
  MessageSquare,
  Share2,
} from "lucide-react";
import pen from "@/assets/pen.png";
import { useNavigate, useParams } from "react-router-dom";
import { StoryBanner } from "@/components/storypreview/StoryBanner";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import { PDFDownloadLink } from "@react-pdf/renderer";
import LifeStoryPDF from "@/components/lifeStory/LifeStoryPDF";
import { RotateLoader } from "react-spinners";
import { useGetGenerateStoryByAiQuery } from "@/redux/features/story/storyPreviewApi";

const writingStyles = [
  "conversational",
  "reflective",
  "formal",
  "literary",
  "light_hearted",
  "concise",
];

const LifeStoryPage: React.FC = () => {
  const navigate = useNavigate();
  // const { category } = useParams();
  const { category } = useParams();
  // const location = useLocation();
  // const queryParams = new URLSearchParams(location.search);
  // const style = queryParams.get("style");
  console.log(" iam the category from edit page", category);
  // console.log(" iam the style from  edit page", style);
  const user = useAppSelector(selectCurrentUser);
  const [selectedStyle, setSelectedStyle] = useState<string>(writingStyles[0]);

  // const [style] = useState("reflective"); // dynamic style

  // Fetch AI-generated chapter
  const { data, isLoading, isError, isFetching, refetch } =
    useGetGenerateStoryByAiQuery({
      user_id: user?._id,
      session_id: user?.session_id,
      category,
      style: selectedStyle,
    });

  console.log("AI chapter data as story: ", data);

  const chapterText = data?.chapter || "No memory data available";
  const chapterCategory = data?.category || category;

  const [copied, setCopied] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const labelRef = React.useRef<HTMLLabelElement | null>(null);

  const handleShare = () => {
    if (!user?._id || !user?.session_id || !category) return;

    const shareableLink = `${window.location.origin}/share/${user._id}/${category}?session=${user.session_id}`;
    navigator.clipboard.writeText(shareableLink).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  useEffect(() => {
    if (previewOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [previewOpen]);

  const formattedStory = chapterText
    .replace(
      /\[Image:\s*(https?:\/\/[^\]]+)\]/g,
      '<img src="$1" alt="" class="my-4 mx-auto" />'
    )
    .replace(
      /\[Caption:\s*"(.*?)"\]/g,
      '<p class="text-center text-gray-500 text-sm mb-4">$1</p>'
    );

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <RotateLoader color="#205E72" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="text-center mt-60 text-3xl text-red-800">
        No memory data found for this category.
        <div className="flex justify-center mt-8">
          <button
            onClick={() => navigate("/dashboard")}
            className="relative px-6 cursor-pointer py-3 flex items-center justify-center gap-2 w-full md:w-auto
               font-inter font-semibold text-[#151518] bg-gradient-to-r from-[#F8E9D3] to-[#f3d1a3]
               rounded-xl shadow-md hover:shadow-lg transition-all duration-300
               hover:scale-[1.03] active:scale-[0.97] group"
          >
            <MessageSquare className="w-5 h-5 text-[#151518] group-hover:text-[#4b3d2f] transition-colors duration-300" />
            Back to Interview Mood
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4 mx-auto md:px-0 px-4 pb-15">
      {/* Header */}
      <header className="bg-white mb-6 border-gray-200 py-4 mt-24">
        <div className="container mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
          <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
            <button
              onClick={() => navigate(-1)}
              className="p-1.5 bg-[#EFF2F5] cursor-pointer hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h1 className="text-lg font-medium text-gray-900 truncate">
              {chapterCategory
                ? `${
                    chapterCategory.charAt(0).toUpperCase() +
                    chapterCategory.slice(1)
                  } Memories`
                : "Life Story"}
            </h1>
          </div>

          <div className="flex flex-wrap sm:flex-row items-start sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
            {/* Preview Button */}
            <button
              onClick={() => setPreviewOpen(true)}
              className="flex items-center text-nowrap gap-2 cursor-pointer px-4 py-2 text-sm font-medium text-[#205E72] hover:bg-gray-50 rounded-lg transition-colors flex-1 sm:flex-none justify-center"
            >
              <Eye className="w-4 h-4" />
              Preview Mode
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-nowrap cursor-pointer px-4 py-2 bg-[#F4F4EB] text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex-1 sm:flex-none justify-center"
            >
              <Share2 className="w-4 h-4" />
              {copied ? "Link Copied!" : "Share with Family"}
            </button>

            {/* PDF Download Button */}
            {chapterText && (
              <PDFDownloadLink
                document={
                  <LifeStoryPDF
                    category={chapterCategory || "Life Story"}
                    memories={[
                      {
                        question: chapterCategory || "Chapter",
                        response: chapterText,
                        category: chapterCategory,
                      },
                    ]}
                  />
                }
                fileName={`${chapterCategory || "life-story"}.pdf`}
              >
                {({ loading }) => (
                  <button className="flex items-center gap-2 cursor-pointer px-4 py-2 text-sm font-medium text-gray-900 bg-yellow-400 hover:bg-yellow-500 rounded-lg transition-colors flex-1 sm:flex-none justify-center">
                    <DownloadIcon className="w-4 h-4" />
                    {loading ? "Generating..." : "Download"}
                  </button>
                )}
              </PDFDownloadLink>
            )}
          </div>
        </div>
      </header>

      <StoryBanner />

      <div className="container mx-auto mt-14">
        <div className="flex flex-col lg:flex-row mt-3 lg:space-x-8">
          {/* Main Content */}
          <div className=" lg:w-3/4 mx-auto w-full">
            <article>
              <div className="bg-[#FBFBF9] pb-12 border border-[#E4E4D6] rounded-2xl p-6">
                <div className="bg-[#F4F4ED] p-6 rounded-2xl">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-base font-medium font-inter text-[#205E72] bg-[#FFFFFF] px-6 py-2.5 rounded-full">
                      {chapterCategory?.charAt(0).toUpperCase() +
                        chapterCategory?.slice(1)}{" "}
                      Chapter
                    </h2>
                    {/* DEVELOPER NOTE: this is for testing, will remove it later */}
                    <div className="dropdown dropdown-end">
                      <label
                        ref={labelRef}
                        tabIndex={0}
                        className="flex items-center px-3 py-2 md:px-4 md:py-4 text-[#205E72] rounded-lg  bg-[#FBFBF9] border border-[#C4CDD0] cursor-pointer transition-colors text-xs md:text-sm font-medium"
                      >
                        <img src={pen} alt="pen" className="md:mr-2" />
                        <span className="hidden md:inline">
                          Change Writing Style
                        </span>
                      </label>
                      <ul
                        // tabIndex={0}
                        className="dropdown-content menu p-2 shadow bg-white rounded-box w-52 text-black"
                      >
                        {writingStyles.map((style) => (
                          <li key={style}>
                            <button
                              tabIndex={0}
                              className={`w-full text-left px-2 py-1 rounded ${
                                selectedStyle === style
                                  ? "bg-[#205E72] text-white"
                                  : "hover:bg-gray-100"
                              }`}
                              onClick={() => {
                                setSelectedStyle(style);

                                // FORCE CLOSE DROPDOWN
                                setTimeout(() => {
                                  labelRef.current?.blur();
                                }, 50);
                              }}
                            >
                              {style}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* <p className="mb-2 text-xs sm:text-base text-[#3F3F46]">
                    Page 1 of 1
                  </p> */}
                </div>

                <div className="mt-12">
                  {/* <p className="mb-6 text-sm font-inter sm:text-base text-gray-700 leading-relaxed whitespace-pre-line">
                    {chapterText}
                  </p> */}
                  {isFetching ? (
                    <div className="flex justify-center py-20">
                      <RotateLoader color="#205E72" />
                    </div>
                  ) : (
                    // <p className="mb-6 text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-line">
                    //   {chapterText}
                    // </p>
                    <p
                      className="mb-6 text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-line"
                      // dangerouslySetInnerHTML={{ __html: chapterText }}
                      dangerouslySetInnerHTML={{ __html: formattedStory }}
                    />
                  )}
                </div>
              </div>

              <Boxsection
                category={chapterCategory}
                data={data}
                user={user}
                refetch={refetch}
              />
            </article>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center p-4">
          <div className="bg-white p-8 rounded-3xl max-w-4xl w-full relative shadow-xl overflow-auto max-h-[90vh]">
            <button
              onClick={() => setPreviewOpen(false)}
              className="absolute top-4 cursor-pointer right-4 text-gray-600 hover:text-gray-900 font-bold text-lg"
            >
              ✕
            </button>

            <div className="border border-[#E4E4D6] p-6 rounded-2xl mt-6 ">
              <h2 className="text-xl sm:text-xl font-lora font-medium mb-6 text-gray-900">
                {chapterCategory?.charAt(0).toUpperCase() +
                  chapterCategory?.slice(1)}{" "}
                Chapter
              </h2>

              <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                {/* {chapterText} */}
              </p>
              <p
                className="mb-6 text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-line"
                // dangerouslySetInnerHTML={{ __html: chapterText }}
                dangerouslySetInnerHTML={{ __html: formattedStory }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LifeStoryPage;
