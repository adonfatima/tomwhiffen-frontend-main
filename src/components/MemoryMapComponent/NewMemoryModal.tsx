import { useState, useMemo, useCallback } from "react";
import {
  Plus,
  Eye,
  Mail,
  X,
  Save,
  Tag,
  Camera,
  MessageSquareText,
  Calendar,
} from "lucide-react";
import { AiTwotoneEdit } from "react-icons/ai";
import { useNavigate } from "react-router-dom";

// --- IMAGE IMPORTS ---
// IMPORTANT: Vite requires explicit imports for assets outside the public folder
import earlyImage from "../assets/Early.png";
import teenageImage from "../assets/Teenage.png";
import schoolImage from "../assets/School.png";
import careerImage from "../assets/Career.png";

// --- Type Definitions ---
interface Memory {
  id: string;
  title: string;
  content: string;
  tags: string[];
  timestamp: string;
}

interface LifeChapter {
  id: string;
  title: string;
  // Change icon to imagePath for clarity, or keep it as icon
  icon: string; // This will now hold the imported image URL
  color: string;
  totalMemories: number;
  sharedMemories: number;
  memories: Memory[];
}

// --- Utility Functions ---
const generateId = () => Math.random().toString(36).substring(2, 9);

// --- Initial Data (Updated with image paths) ---
const initialLifeChapters: LifeChapter[] = [
  {
    id: "early-childhood",
    title: "Early Childhood",
    icon: earlyImage, // Using the imported image
    color: "bg-gradient-to-br from-pink-400 to-purple-400",
    totalMemories: 12,
    sharedMemories: 3,
    memories: [
      {
        id: "1",
        title: "Growing up in the countryside",
        content:
          '"I grew up in a small village in Cambridgeshire, where the fields stretched endlessly and summer evenings seemed to last..."',
        tags: ["Photo", "Sarah"],
        timestamp: "3 days ago",
      },
      {
        id: "2",
        title: "My best friend Elizabeth",
        content:
          "\"School was a mile's walk each morning, and my best friend Elizabeth and I would take turns carrying each other's satchels...\"",
        tags: [],
        timestamp: "3 days ago",
      },
      {
        id: "3",
        title: "Mother's garden sanctuary",
        content:
          '"The garden was my sanctuary. Among the roses and hollyhocks, I\'d spend hours reading books borrowed..."',
        tags: ["Lora"],
        timestamp: "3 days ago",
      },
    ],
  },
  {
    id: "teenage-years",
    title: "Teenage Years",
    icon: teenageImage, // Using the imported image
    color: "bg-gradient-to-br from-purple-400 to-indigo-400",
    totalMemories: 15,
    sharedMemories: 2,
    memories: [
      {
        id: "4",
        title: "First dance at the village hall",
        content:
          '"I was fifteen when I attended my first proper dance. I wore Mother\'s blue dress, altered to fit me. The band played jazz..."',
        tags: ["Mike"],
        timestamp: "3 days ago",
      },
      {
        id: "5",
        title: "Learning to drive Father's car",
        content:
          '"Father taught me to drive in his old Morris. I was terrified at first, grinding the gears and stalling at every..."',
        tags: ["Photo", "Sarah"],
        timestamp: "3 days ago",
      },
    ],
  },
  {
    id: "school-years",
    title: "School Years",
    icon: schoolImage, // Using the imported image
    color: "bg-gradient-to-br from-blue-400 to-cyan-400",
    totalMemories: 12,
    sharedMemories: 0,
    memories: [],
  },
  {
    id: "career-work",
    title: "Career & Work",
    icon: careerImage, // Using the imported image
    color: "bg-gradient-to-br from-amber-400 to-orange-400",
    totalMemories: 12,
    sharedMemories: 1,
    memories: [
      {
        id: "6",
        title: "Promotion to shop manager",
        content:
          '"After three years, Mrs. Patterson offered me the manager position. I was only twenty-one, but she believed in me. I learned..."',
        tags: ["Photo"],
        timestamp: "3 days ago",
      },
    ],
  },
];

// --- New Memory Modal Component (No changes needed) ---
interface NewMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapterTitle: string;
  onSave: (newMemory: Omit<Memory, "id" | "timestamp">) => void;
}

const NewMemoryModal: React.FC<NewMemoryModalProps> = ({
  isOpen,
  onClose,
  chapterTitle,
  onSave,
}) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (title.trim() === "" || content.trim() === "") {
      setError("Please fill in both the Title and the Memory content.");
      return;
    }

    const tags = tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    onSave({ title, content, tags });

    // Reset form after save
    setTitle("");
    setContent("");
    setTagsInput("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 transition-opacity duration-300">
      <div
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-100 opacity-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-center mb-6 border-b pb-4">
            <h3 className="text-xl font-serif font-bold text-gray-900">
              Add New Memory to {chapterTitle}
            </h3>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Title
              </label>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition"
                placeholder="The day I learned to ride a bike"
              />
            </div>

            <div>
              <label
                htmlFor="content"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Memory Content
              </label>
              <textarea
                id="content"
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition resize-none"
                placeholder="Write your detailed memory here. It's safe with Narratus..."
              />
            </div>

            <div>
              <label
                htmlFor="tags"
                className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"
              >
                <Tag className="w-4 h-4 text-gray-500" />
                Tags (comma separated, e.g., Photo, Grandpa, Trip)
              </label>
              <input
                id="tags"
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-teal-500 focus:border-teal-500 transition"
                placeholder="Photo, Family, New York"
              />
            </div>

            {error && (
              <p className="text-sm font-medium text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-4 px-4 py-3 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition font-semibold flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Save Memory
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function MemoryMap() {
  const [lifeChapters, setLifeChapters] =
    useState<LifeChapter[]>(initialLifeChapters);
  const [inviteEmail, setInviteEmail] = useState("");

  // State for Memory Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(
    null
  );
  const navigate = useNavigate();

  // Memoize the selected chapter for the modal title
  const selectedChapter = useMemo(
    () => lifeChapters.find((c) => c.id === selectedChapterId),
    [lifeChapters, selectedChapterId]
  );

  const handleAddMemoryClick = (chapterId: string) => {
    setSelectedChapterId(chapterId);
    setIsModalOpen(true);
  };

  const addMemory = useCallback(
    (newMemory: Omit<Memory, "id" | "timestamp">) => {
      if (!selectedChapterId) return;

      setLifeChapters((prevChapters) =>
        prevChapters.map((chapter) => {
          if (chapter.id === selectedChapterId) {
            const memoryWithMetadata: Memory = {
              ...newMemory,
              id: generateId(),
              timestamp: "Just now",
            };
            return {
              ...chapter,
              totalMemories: chapter.totalMemories + 1,
              // Add new memory to the beginning of the list
              memories: [memoryWithMetadata, ...chapter.memories],
            };
          }
          return chapter;
        })
      );
      setIsModalOpen(false);
      setSelectedChapterId(null);
    },
    [selectedChapterId]
  );

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      {/* Welcome Section (Responsive) */}
      <div className="container mx-auto mb-6 mt-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 md:p-10 bg-[#F4F8F6] rounded-2xl gap-6 md:gap-0">
          <div>
            <h1 className="text-2xl md:text-3xl font-lora text-[#284F5C]">
              Welcome Back, Jasonn
            </h1>
            <p className="text-gray-600 mt-1 text-sm md:text-base">
              Let's continue writing your story together
            </p>
          </div>
          <div className="text-left text-sm w-full md:w-auto">
            <p className="text-gray-700 font-medium mb-2">
              You've captured <span className="text-teal-600">16 memories</span>{" "}
              so far. Keep going!
            </p>
            <div>
              <p className="text-sm text-gray-600 mb-2">
                Overall Progress: <span className="font-semibold">17%</span>
              </p>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-teal-600 rounded-full"
                  style={{ width: "17%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content: Split Layout (Chapter Timeline on Left, Actions/Invite on Right) */}
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {/* Left Column: Chapter Timeline (2/3 width on large screens) */}
        <div className="lg:col-span-2 order-2 lg:order-1">
          <div className="space-y-10 sm:space-y-12 ">
            {lifeChapters.map((chapter) => (
              <div key={chapter.id}>
                {/* Chapter Header */}
                <div className="mb-4 sm:mb-6  ">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6">
                    {/* The icon display is updated here to use an <img> tag */}
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 ${chapter.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg p-2`}
                    >
                      <img
                        src={chapter.icon} // Uses the imported image URL
                        alt={`${chapter.title} icon`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    {/* End of icon display update */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl sm:text-2xl font-lora text-gray-900">
                        {chapter.title}
                      </h3>
                    </div>
                    <div>
                      <p className="text-xs sm:text-base text-[#3F3F46] font-inter">
                        {chapter.sharedMemories} of {chapter.totalMemories}{" "}
                        memories shared
                      </p>
                    </div>
                    {chapter.sharedMemories > 0 && (
                      <button
                        onClick={() => navigate("/memory-details")}
                        className="flex items-center cursor-pointer  font-inter gap-2 px-3 sm:px-4 py-3 bg-[#EFF2F5] text-xs sm:text-sm text-black rounded-lg transition hover:bg-gray-200 whitespace-nowrap  "
                      >
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">
                          Preview Chapter
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Memories Timeline */}
                <div className="space-y-3 sm:space-y-4 ml-0 sm:ml-8 border-l-2 border-dashed border-gray-300 pl-4 sm:pl-6">
                  {chapter.memories.map((memory) => (
                    <div
                      key={memory.id}
                      className="bg-[#FBFBF9] rounded-xl p-6  min-h-52 border border-[#E4E4D6]  transition transform hover:scale-[1.01] shadow-md"
                    >
                      <div className="flex items-start justify-between mb-2 gap-2 space-x-5">
                        <h4 className=" text-base sm:text-xl  font-lora text-gray-900 flex-1 break-words">
                          {memory.title}
                        </h4>
                        <button className="p-1 bg-[#F4F4EB] px-3 py-2  hover:bg-gray-100 rounded-md transition flex items-center gap-1 flex-shrink-0">
                          <Camera className="w-4 h-4 text-gray-600" />
                          Photo
                        </button>
                        <button className="p-1 bg-[#EDF2EC] px-3 py-2  hover:bg-gray-100 rounded-md transition flex items-center gap-1 flex-shrink-0">
                          <MessageSquareText className="w-4 h-4 text-gray-600" />
                          Sarah
                        </button>
                        <button className="p-1 bg-[#F6EDE0] px-3 py-2  hover:bg-gray-100 rounded-md transition flex items-center gap-1 flex-shrink-0">
                          <AiTwotoneEdit className="w-4 h-4 text-gray-600" />
                          Sarah
                        </button>
                      </div>
                      <p className="mt-4 text-gray-600 mb-3 w-[60%] line-clamp-3 font-inter text-base">
                        {memory.content}
                      </p>
                      <div className="">
                        <div className=" flex justify-between items-center  mt-6">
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
                    </div>
                  ))}

                  {/* Add Memory Button */}
                  <button
                    onClick={() => handleAddMemoryClick(chapter.id)}
                    className="w-full py-3 border-2 border-dashed border-teal-500 rounded-xl text-teal-700 hover:bg-teal-50 transition flex items-center justify-center gap-2 font-medium text-sm sm:text-base mt-4 shadow-inner"
                  >
                    <Plus className="w-5 h-5" />
                    Add a new memory to {chapter.title}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Actions and Invite Card (1/3 width on large screens) */}
        <div className="lg:col-span-1 space-y-6 order-1 lg:order-2">
          {/* Buttons: Interview Mode, Memory Map */}
          <div className="flex gap-3 overflow-x-auto pb-2 flex-wrap">
            <button className="flex-shrink-0 px-3 sm:px-4 py-2 bg-[#F8E9D3] border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition flex items-center gap-2 whitespace-nowrap text-sm sm:text-base shadow-sm">
              <span>📝</span> Interview Mode
            </button>
            <button className="flex-shrink-0 px-3 sm:px-4 py-2 bg-[#FFD467] text-gray-900 rounded-lg font-medium flex items-center gap-2 whitespace-nowrap text-sm sm:text-base shadow-lg shadow-yellow-200/50">
              <span>🗺️</span> Memory Map
            </button>
          </div>

          {/* Invite Family Card */}
          <div className="bg-white rounded-xl shadow-lg p-5 border border-gray-200">
            <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
              Invite Family
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Invite family members to contribute memories and stories.
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="family@example.com"
                value={inviteEmail}
                onChange={(e) => setInviteEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <button className="w-full px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition font-medium flex items-center justify-center gap-2 text-sm shadow-md shadow-teal-500/30">
                <Mail className="w-4 h-4" />
                Send Invite
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* New Memory Modal */}
      {selectedChapter && (
        <NewMemoryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          chapterTitle={selectedChapter.title}
          onSave={addMemory}
        />
      )}
    </div>
  );
}