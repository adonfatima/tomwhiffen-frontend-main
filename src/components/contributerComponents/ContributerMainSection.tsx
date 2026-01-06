import React, { useState } from "react";
import threeImg from "@/assets/three.png"
import twoImg from "@/assets/two.png"
// import ContributerAskSection from "./ContributerAskSection";
interface StoryData {
  mainTitle: string;
  sharedBy: string;
  imageUrl: string;
  fullText: string;
}

interface Comment {
  id: string;
  author: string;
  avatarUrl: string;
  text: string;
  timestamp: string;
  isReply?: boolean;
}

interface MemoryMapData {
  story: StoryData;
  comments: Comment[];
  questions: string[];
}

const ContributerMainSection: React.FC = () => {




  // ------------------ MOCK DATA  fetch this section api------------------
  const [data] = useState<MemoryMapData>({
    story: {
      mainTitle: "My Mother’s Garden Sanctuary",
      sharedBy: "Jason Smith",
      imageUrl:
        "https://res.cloudinary.com/dqkczdjjs/image/upload/v1761436737/Frame_241_ffr4sw.png",
      fullText:
        "I grew up in a small village in Cardiganshire, where the fields stretched endlessly and summer evenings seemed to last forever. Our cottage sat at the end of a winding lane, with a garden that my mother tended with such care it became the envy of our neighbors. My father worked at the local mill, and I can still remember the sound of the larks in the grass. He’d come home each evening, boots worn but sturdy, and we’d eat together at the warm oak table that had belonged to my grandmother.",
    },
    comments: [
      {
        id: "1",
        author: "Anna Brown",
        avatarUrl: "https://i.pravatar.cc/100?img=1",
        text: "This story reminds me so much of my own childhood garden!",
        timestamp: "2 hours ago",
      },
      {
        id: "2",
        author: "Mark Wilson",
        avatarUrl: "https://i.pravatar.cc/100?img=2",
        text: "Such a beautiful reflection — thank you for sharing!",
        timestamp: "1 hour ago",
      },
      {
        id: "2",
        author: "Mark Wilson",
        avatarUrl: "https://i.pravatar.cc/100?img=2",
        text: "Such a beautiful reflection — thank you for sharing!",
        timestamp: "1 hour ago",
      },
    ],
    questions: ["What kind of flowers did your mother love most?"],
  });




  // ------------------ STATES ------------------
  const [comments, setComments] = useState<Comment[]>(data.comments);
  const [commentInput, setCommentInput] = useState("");

  // ------------------ HANDLERS ------------------
  const handleAddComment = () => {
    if (!commentInput.trim()) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      author: "You",
      avatarUrl: "https://ui-avatars.com/api/?name=You&background=4a4a4a&color=fff",
      text: commentInput.trim(),
      timestamp: "Just now",
    };
    setComments([...comments, newComment]);
    setCommentInput("");
  };



  return (
   
   
<div>
 {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-7xl  h-[1292px] p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8  font-lora container mx-auto">
        {/* LEFT: STORY + COMMENTS */}
        <div className="lg:col-span-2 ">
          {/* STORY CARD */}
          <div className=" rounded-xl shadow-lg overflow-hidden">
            <div className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center border-b">
              <h3 className="text-2xl font-serif text-gray-800 font-bold mb-2 sm:mb-0">
                {data.story.mainTitle}
              </h3>
              <p className="text-sm text-gray-600 font-lora">
                Shared by{" "}
                <span className="font-bold text-gray-800">
                  {data.story.sharedBy}
                </span>
              </p>
            </div>

            <img
              src={data.story.imageUrl}
              alt="Story"
              className="w-full object-cover max-h-[400px]"
            />
            <div className="p-6">
              <p className="text-gray-700 text-base leading-relaxed">
                {data.story.fullText}
              </p>
            </div>

            {/* COMMENTS SECTION */}

            <div className="bg-[#E4E4D6] p-6 rounded-xl shadow-lg ">
              <div className="max-h-96  pr-2 mb-4">
                {/* first comment */}
                <div

                  className="flex mb-4 ml-8 "
                >
                  <img
                    src={threeImg}
                    alt={threeImg}
                    className="w-10 h-10 rounded-full mr-3 object-cover"
                  />
                  <div
                    className="bg-[#F4F4EB] w-[775px] h-[116px] rounded-[12px] pt-[10px] pr-[12px] pb-[16px] pl-[10px] gap-[10px]"

                  >
                    <p className=" text-[#0F1325] font-[14px] font-lora w-[500px] h-[20px]" >Robart Hawkines</p>
                    <p className=" text-[#151518] font-lora ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem unde necessitatibus obcaecati ex ad nesciunt, quidem, accusamus dicta maiores,
                      doloribus architecto voluptatem aperiam reiciendis commodi similique sunt inventore fuga temporibus.</p>
                    <p className="text-gray-700  font-lora mt-3">1 hour</p>
                    <p className="text-xs text-gray-500 mt-1 text-right">

                    </p>
                  </div>

                </div>
                {/* Secound comment */}
                <div

                  className="flex pt-[10px] pr-[20px] pb-[10px] pl-[20px] w-[229px] h-[76px] rounded-[12px] mb-4 ml-8"
                >
                  <img
                    src={twoImg}
                    alt={twoImg}
                    className="w-10 h-10 rounded-full mr-3 object-cover"
                  />
                  <div
                    className="bg-[#F4F4EB] w-[229px] h-[76px] rounded-[12px] pt-[10px] pr-[12px] pb-[16px] pl-[10px] gap-[10px]"

                  >
                    <p className=" text-[#0F1325] font-[14px] font-lora w-[500px]  h-[20px]" >Robart Hawkines</p>
                    <p className="font-lora text-gray-800 space-[1.6px]">Amezing Work!!!! </p>
                    <p className="text-gray-700  font-lora mt-5">3h ago</p>
                    <p className="text-xs text-gray-500 mt-1 text-right">

                    </p>
                  </div>

                </div>



                {/* trird comment */}

                <div

                  className="flex mb- ml-8 mt-10 "
                >
                  <img
                    src={threeImg}
                    alt={threeImg}
                    className="w-10 h-10 rounded-full mr-3 object-cover"
                  />
                  <div
                    className="bg-[#F4F4EB] w-[516px] h-[96px] rounded-[12px] pt-[10px] pr-[20px] pb-[16px] pl-[20px] gap-[10px]"

                  >
                    <p className=" text-[#0F1325] font-[14px] font-lora w-[500px] h-[20px]" >Robart Hawkines</p>
                    <p className=" text-[#151518] font-lora ">Lorem ipsum dolor sit amet consectetur adipisicing elit..</p>
                    <p className="text-gray-700  font-lora mt-10">3 hour</p>
                    <p className="text-xs text-gray-500 mt-1 text-right">

                    </p>
                  </div>

                </div>
              </div>

              <div className="flex items-center gap-2 border-t pt-4 mt-10">
                <img
                  src="https://ui-avatars.com/api/?name=You&background=4a4a4a&color=fff"
                  alt="You"
                  className="w-10 h-10 rounded-full object-cover"
                />
                <input
                  type="text"
                  placeholder="Write your comment..."
                  className="flex-grow p-2 border rounded-full bg-gray-50 text-sm"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                />
               <button
                  onClick={handleAddComment}
                  className="px-4 py-2 bg-[#205E72] text-white rounded-lg text-sm font-medium hover:bg-[#306018] font-lora "
                >
                  Post
                </button>
              </div>
               
            </div>


          </div>
        </div>

      </main>

</div>

     
   
 
  
  );
};

export default ContributerMainSection;
