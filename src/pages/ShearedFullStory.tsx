import { StoryBanner } from "@/components/storypreview/StoryBanner";

import { useLocation } from "react-router-dom";

export default function ShearedFullStory() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const story = params.get("story");

  if (!story) {
    return <p className="text-center mt-20">No story found</p>;
  }

  return (
    <div>
      <div className="container mt-8 mx-auto md:px-0 px-4 pb-15">
        <StoryBanner />

        <div className="flex flex-col lg:flex-row mt-8 lg:space-x-8">
          <div className="w-full lg:w-3/4 mx-auto">
            <article>
              <div className="bg-[#FBFBF9] pb-12 border border-[#E4E4D6] rounded-2xl p-6">
                <div className="mt-12">
                  {/* <p className="mb-6 text-sm sm:text-base font-inter text-gray-700 leading-relaxed whitespace-pre-line">
                        {chapterText}
                      </p> */}
                  <p
                    className="mb-6 text-sm sm:text-base text-gray-700 leading-relaxed whitespace-pre-line"
                    dangerouslySetInnerHTML={{
                      __html: decodeURIComponent(story),
                    }}
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
