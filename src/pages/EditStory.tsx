// import React, { useState, useEffect } from "react";
// import { ArrowLeft, DownloadIcon, Eye, File } from "lucide-react";
// import { FiBookOpen } from "react-icons/fi";
// import { useNavigate, useParams } from "react-router-dom";

// import { RichTextEditor, Link } from "@mantine/tiptap";
// import { useEditor } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import Underline from "@tiptap/extension-underline";
// import TextAlign from "@tiptap/extension-text-align";
// import Highlight from "@tiptap/extension-highlight";
// import { Color } from "@tiptap/extension-color";
// import { TextStyle } from "@tiptap/extension-text-style";
// import Placeholder from "@tiptap/extension-placeholder";
// // import pen from "@/assets/pen.png";
// import { useAppSelector } from "@/hooks/useRedux";
// import {
//   useGetSingleMemoryCatagoryForDetailesPageQuery,
//   // useGetSingleMemoryCatagoryForDetailesPageQuery,
//   useUpdatePhotoCaptionMutation,
// } from "@/redux/features/memoryMap/memoryMapApi";
// import { selectCurrentUser } from "@/redux/features/auth/authSlice";
// // import { useGetSingleMemoryCatagoryForDetailesPageFromAiQuery } from "@/redux/features/Interview/interviewApi";
// import { toast } from "sonner";

// // const writingStyles = [
// //   "Conversational",
// //   "Reflective",
// //   "Formal",
// //   "Literary",
// //   "light_hearted",
// //   "concise",
// // ];

// const EditStory: React.FC = () => {
//   // const [selectedStyle, setSelectedStyle] = useState<string>(writingStyles[0]);
//   const [showPreview, setShowPreview] = useState(false);
//   const navigate = useNavigate();
//   const { category } = useParams();
//   console.log("category", category);
//   const user = useAppSelector(selectCurrentUser);
//   const [updatePhotoCaption] = useUpdatePhotoCaptionMutation();

//   // this data get from backend api
//   const { data, refetch } = useGetSingleMemoryCatagoryForDetailesPageQuery({
//     user_id: user?._id,
//     category,
//   });
//   console.log("i am data for edit page and i comming from ", data);

//   // THIS IS  GET DATA FROM AI END POINT
//   // const { data, isLoading } =
//   //   useGetSingleMemoryCatagoryForDetailesPageFromAiQuery({
//   //     user_id: user?._id,
//   //     session_id: user?.session_id,
//   //     category: category,
//   //     // style: selectedStyle,
//   //   });
//   // console.log("i am data for edit page and i comming from AI", data);

//   const chapters = data?.data || [];
//   const [activeChapterId, setActiveChapterId] = useState<string | null>(null);

//   const activeChapter = chapters.find((ch: any) => ch._id === activeChapterId);

//   // Editor setup
//   const editor = useEditor({
//     extensions: [
//       StarterKit,
//       Underline,
//       Link,
//       Highlight,
//       TextStyle,
//       Color,
//       TextAlign.configure({ types: ["heading", "paragraph"] }),
//       Placeholder.configure({
//         placeholder: "Start typing your story...",
//       }),
//     ],
//   });

//   // Automatically select the first chapter when data is loaded
//   useEffect(() => {
//     if (chapters.length > 0 && !activeChapterId) {
//       setActiveChapterId(chapters[0]._id);
//       if (editor) {
//         editor.commands.setContent(chapters[0].response || "");
//       }
//     }
//   }, [chapters, editor, activeChapterId]);

//   // Load chapter content into editor when clicked
//   const handleChapterClick = (chapterId: string) => {
//     const chapter = chapters.find((c: any) => c._id === chapterId);
//     if (!chapter || !editor) return;

//     setActiveChapterId(chapterId);
//     editor.commands.setContent(chapter.response || "");
//   };

//   // Save edited content
//   const handleSaveChanges = async () => {
//     if (!editor || !activeChapter) return;

//     // const editedResponse = editor.getText().trim();
//     const editedResponse = editor.getHTML().trim();
//     const chapterId = activeChapter._id.trim();

//     try {
//       toast.loading("Saving changes...");

//       const result = await updatePhotoCaption({
//         chapterId,
//         response: editedResponse,
//         question: null,
//         photo_caption: "",
//       }).unwrap();

//       console.log("iam the updated result", result);

//       // Use backend message if available
//       toast.success(result?.message);
//       navigate(`/dashboard/story-preview/${category}`);
//       // navigate(`/dashboard/story-preview/${category}?style=${selectedStyle}`);

//       await refetch();
//     } catch (err: any) {
//       // console.error("Error updating caption:", err);
//       toast.error(err?.data?.message);
//     } finally {
//       toast.dismiss();
//     }
//   };

//   const handleExport = () => {
//     if (!editor) return;

//     // Get the editor content as plain text
//     const content = editor.getText().trim();
//     if (!content) {
//       alert("Nothing to export!");
//       return;
//     }

//     // Create a blob and download as .txt
//     const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
//     const url = URL.createObjectURL(blob);

//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `${activeChapter?.category || "story"}.txt`;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };
//   return (
//     <div className="">
//       <div className="container mx-auto md:px-0 px-4">
//         <header className="bg-white mb-2 border-gray-200 py-4 mt-4">
//           <div className="container mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
//             {/* Left side */}
//             <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
//               <button
//                 onClick={() => navigate(-1)}
//                 className="p-1.5 bg-[#EFF2F5] cursor-pointer hover:bg-gray-100 rounded-lg transition-colors"
//               >
//                 <ArrowLeft className="w-5 h-5 text-gray-700" />
//               </button>
//               <h1 className="text-lg font-medium text-gray-900 truncate">
//                 {category
//                   ? `${
//                       category.charAt(0).toUpperCase() + category.slice(1)
//                     } Memories`
//                   : "Life Story"}
//               </h1>
//             </div>

//             {/* Right side buttons */}
//             <div className="flex flex-wrap sm:flex-row items-start sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
//               <button
//                 onClick={handleExport}
//                 className="flex items-center gap-2 font-inter text-nowrap cursor-pointer px-4 py-3 bg-[#F4F4EB] text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex-1 sm:flex-none justify-center"
//               >
//                 <DownloadIcon className="w-4 h-4" />
//                 Export
//               </button>

//               <button
//                 onClick={handleSaveChanges}
//                 className="flex items-center gap-2 cursor-pointer font-inter px-4 py-3 text-sm font-medium text-gray-900 bg-yellow-400 hover:bg-yellow-500 rounded-lg transition-colors flex-1 sm:flex-none justify-center"
//               >
//                 <File className="w-4 h-4" />
//                 Save Changes
//               </button>
//             </div>
//           </div>
//         </header>

//         <div className="flex flex-col md:flex-row gap-6 p-4">
//           {/* Chapter list */}
//           <aside className="w-full p-6 md:p-8 rounded-xl max-w-xs bg-white border border-[#E4E4D6] overflow-y-auto">
//             <div className="p-4 border-b border-gray-200">
//               <h4 className="text-lg font-semibold flex items-center mb-2 text-black">
//                 <FiBookOpen className="mr-2" />
//                 Chapter List
//               </h4>
//             </div>

//             {chapters.map((chapter: any, index: number) => (
//               <button
//                 key={chapter._id}
//                 onClick={() => handleChapterClick(chapter._id)}
//                 className={`block w-full text-left p-3 cursor-pointer mt-3 text-sm rounded-lg transition duration-200 ${
//                   chapter._id === activeChapterId
//                     ? "bg-[#F6F9F6] text-[#25252B]"
//                     : "text-gray-600 hover:bg-[#F6F9F6]"
//                 }`}
//               >
//                 <div className="flex items-center gap-2">
//                   {/* Chapter number */}
//                   <span className="font-medium text-base py-2 block text-[#284F5C]">
//                     Question {index + 1}
//                   </span>

//                   {/* Chapter title */}
//                   {/* <span className="text-sm font-inter">{chapter.category}</span> */}
//                 </div>

//                 {/* Question snippet */}
//                 <p className="py-3 text-gray-600">
//                   {chapter.question.slice(0, 50)}...
//                 </p>
//               </button>
//             ))}
//           </aside>

//           {/* Editor */}
//           <main className="flex-1 overflow-y-auto">
//             <div className="bg-white p-6 md:p-8 border border-[#E4E4D6] rounded-xl mx-auto sm:text-black">
//               <div className="bg-[#F4F4ED] py-8 px-4 rounded-2xl mb-5">
//                 <div className="flex justify-between items-center">
//                   <h1 className="text-sm bg-white rounded-full py-2 px-4 md:text-xl font-lora text-gray-900 truncate">
//                     {activeChapter?.category}
//                   </h1>
//                   <div className="flex space-x-2 md:space-x-3 ">
//                     <button
//                       onClick={() => setShowPreview(true)}
//                       className="flex items-center px-3 py-2 md:px-4  cursor-pointer text-white rounded-lg  bg-[#205E72] transition-colors text-xs md:text-sm font-medium"
//                     >
//                       <Eye size={18} className="md:mr-2" />
//                       <span className="hidden md:inline">Preview</span>
//                     </button>

//                     {/* <div className="dropdown dropdown-end">
//                       <label
//                         tabIndex={0}
//                         className="flex items-center px-3 py-2 md:px-4 md:py-4 text-[#205E72] rounded-lg  bg-[#FBFBF9] border border-[#C4CDD0] cursor-pointer transition-colors text-xs md:text-sm font-medium"
//                       >
//                         <img src={pen} alt="pen" className="md:mr-2" />
//                         <span className="hidden md:inline">
//                           Change Writing Style
//                         </span>
//                       </label>
//                       <ul
//                         tabIndex={0}
//                         className="dropdown-content menu p-2 shadow bg-white rounded-box w-52 text-black"
//                       >
//                         {writingStyles.map((style) => (
//                           <li key={style}>
//                             <button
//                               className={`w-full text-left px-2 py-1 rounded ${
//                                 selectedStyle === style
//                                   ? "bg-[#205E72] text-white"
//                                   : "hover:bg-gray-100"
//                               }`}
//                               onClick={() => setSelectedStyle(style)}
//                             >
//                               {style}
//                             </button>
//                           </li>
//                         ))}
//                       </ul>
//                     </div> */}
//                   </div>
//                 </div>
//                 <h2 className="text-3xl mt-4 font-lora text-gray-900 leading-tight">
//                   {activeChapter?.question.slice(0, 50)}...
//                 </h2>
//               </div>

//               <div className="border border-gray-300 rounded-xl overflow-hidden">
//                 <div className="p-4 pt-6 bg-white"></div>
//                 {/* Text editor */}
//                 <div className="p-4">
//                   <RichTextEditor editor={editor}>
//                     <RichTextEditor.Toolbar
//                       sticky
//                       stickyOffset={60}
//                       className="bg-red-800"
//                     >
//                       <RichTextEditor.ControlsGroup>
//                         <RichTextEditor.Bold />
//                         <RichTextEditor.Italic />
//                         <RichTextEditor.Underline />
//                         <RichTextEditor.Strikethrough />
//                         <RichTextEditor.Highlight />
//                       </RichTextEditor.ControlsGroup>

//                       <RichTextEditor.ControlsGroup>
//                         <RichTextEditor.H1 />
//                         <RichTextEditor.H2 />
//                         <RichTextEditor.H3 />
//                       </RichTextEditor.ControlsGroup>

//                       <RichTextEditor.ControlsGroup>
//                         <RichTextEditor.AlignLeft />
//                         <RichTextEditor.AlignCenter />
//                         <RichTextEditor.AlignRight />
//                         <RichTextEditor.AlignJustify />
//                       </RichTextEditor.ControlsGroup>

//                       <RichTextEditor.ControlsGroup>
//                         <RichTextEditor.Link />
//                         <RichTextEditor.Unlink />
//                       </RichTextEditor.ControlsGroup>

//                       <RichTextEditor.ControlsGroup>
//                         <RichTextEditor.ColorPicker
//                           colors={["#000000", "#e03131", "#2f9e44", "#1971c2"]}
//                         />
//                         <RichTextEditor.UnsetColor />
//                       </RichTextEditor.ControlsGroup>

//                       <RichTextEditor.ControlsGroup>
//                         <RichTextEditor.Undo />
//                         <RichTextEditor.Redo />
//                       </RichTextEditor.ControlsGroup>
//                     </RichTextEditor.Toolbar>

//                     <RichTextEditor.Content className="min-h-[300px]" />
//                   </RichTextEditor>
//                 </div>
//               </div>
//             </div>
//           </main>
//         </div>
//       </div>
//       {showPreview && editor && (
//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full p-6 overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-2xl font-semibold text-gray-800">Preview</h2>
//               <button
//                 onClick={() => setShowPreview(false)}
//                 className="text-gray-500 hover:text-gray-700 transition-colors"
//               >
//                 X
//               </button>
//             </div>
//             <div className="border border-[#E4E4D6] p-6  rounded-2xl mt-6 ">
//               <div className="prose max-w-full">
//                 <div dangerouslySetInnerHTML={{ __html: editor.getHTML() }} />
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default EditStory;

import React, { useState, useEffect } from "react";
import { ArrowLeft, DownloadIcon, Eye, File } from "lucide-react";
import { FiBookOpen } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";

import { RichTextEditor, Link } from "@mantine/tiptap";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import Placeholder from "@tiptap/extension-placeholder";

import { useAppSelector } from "@/hooks/useRedux";
import {
  useGetSingleMemoryCatagoryForDetailesPageQuery,
  useUpdatePhotoCaptionMutation,
} from "@/redux/features/memoryMap/memoryMapApi";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import { toast } from "sonner";

const EditStory: React.FC = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [photoCaptions, setPhotoCaptions] = useState<string[]>([]);
  const navigate = useNavigate();
  const { category } = useParams();
  const user = useAppSelector(selectCurrentUser);
  const [updatePhotoCaption] = useUpdatePhotoCaptionMutation();

  const { data, refetch } = useGetSingleMemoryCatagoryForDetailesPageQuery({
    user_id: user?._id,
    category,
  });

  const chapters = data?.data || [];
  const [activeChapterId, setActiveChapterId] = useState<string | null>(null);
  const activeChapter = chapters.find((ch: any) => ch._id === activeChapterId);

  // Editor setup
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link,
      Highlight,
      TextStyle,
      Color,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Start typing your story..." }),
    ],
  });

  // Automatically select the first chapter when data is loaded
  useEffect(() => {
    if (chapters.length > 0 && !activeChapterId) {
      setActiveChapterId(chapters[0]._id);
      if (editor) {
        editor.commands.setContent(chapters[0].response || "");
      }
      setPhotoCaptions(
        chapters[0].photos?.map(() => chapters[0].photo_caption || "") || []
      );
    }
  }, [chapters, editor, activeChapterId]);

  // Load chapter content into editor when clicked
  const handleChapterClick = (chapterId: string) => {
    const chapter = chapters.find((c: any) => c._id === chapterId);
    if (!chapter || !editor) return;

    setActiveChapterId(chapterId);
    editor.commands.setContent(chapter.response || "");
    setPhotoCaptions(
      chapter.photos?.map(() => chapter.photo_caption || "") || []
    );
  };

  // Save edited content
  const handleSaveChanges = async () => {
    if (!editor || !activeChapter) return;

    const editedResponse = editor.getHTML().trim();
    const chapterId = activeChapter._id.trim();

    try {
      toast.loading("Saving changes...");

      const result = await updatePhotoCaption({
        chapterId,
        response: editedResponse,
        question: null,
        photo_caption: photoCaptions.join("|"), // send all captions concatenated or modify backend to accept array
      }).unwrap();

      toast.success(result?.message);
      await refetch();
      navigate(`/dashboard/story-preview/${category}`);
    } catch (err: any) {
      toast.error(err?.data?.message);
    } finally {
      toast.dismiss();
    }
  };

  const handleExport = () => {
    if (!editor) return;

    const content = editor.getText().trim();
    if (!content) {
      alert("Nothing to export!");
      return;
    }

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeChapter?.category || "story"}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="container mx-auto md:px-0 px-4">
        <header className="bg-white mb-2 border-gray-200 py-4 mt-4">
          <div className="container mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
            <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
              <button
                onClick={() => navigate(-1)}
                className="p-1.5 bg-[#EFF2F5] cursor-pointer hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
              <h1 className="text-lg font-medium text-gray-900 truncate">
                {category
                  ? `${
                      category.charAt(0).toUpperCase() + category.slice(1)
                    } Memories`
                  : "Life Story"}
              </h1>
            </div>

            <div className="flex flex-wrap sm:flex-row items-start sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <button
                onClick={handleExport}
                className="flex items-center gap-2 font-inter text-nowrap cursor-pointer px-4 py-3 bg-[#F4F4EB] text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg transition-colors flex-1 sm:flex-none justify-center"
              >
                <DownloadIcon className="w-4 h-4" />
                Export
              </button>

              <button
                onClick={handleSaveChanges}
                className="flex items-center gap-2 cursor-pointer font-inter px-4 py-3 text-sm font-medium text-gray-900 bg-yellow-400 hover:bg-yellow-500 rounded-lg transition-colors flex-1 sm:flex-none justify-center"
              >
                <File className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </header>

        <div className="flex flex-col md:flex-row gap-6 p-4">
          {/* Chapter list */}
          <aside className="w-full p-6 md:p-8 rounded-xl max-w-xs bg-white border border-[#E4E4D6] overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <h4 className="text-lg font-semibold flex items-center mb-2 text-black">
                <FiBookOpen className="mr-2" />
                Chapter List
              </h4>
            </div>

            {chapters.map((chapter: any, index: number) => (
              <button
                key={chapter._id}
                onClick={() => handleChapterClick(chapter._id)}
                className={`block w-full text-left p-3 cursor-pointer mt-3 text-sm rounded-lg transition duration-200 ${
                  chapter._id === activeChapterId
                    ? "bg-[#F6F9F6] text-[#25252B]"
                    : "text-gray-600 hover:bg-[#F6F9F6]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium text-base py-2 block text-[#284F5C]">
                    Question {index + 1}
                  </span>
                </div>
                <p className="py-3 text-gray-600">
                  {chapter.question.slice(0, 50)}...
                </p>
              </button>
            ))}
          </aside>

          {/* Editor */}
          <main className="flex-1 overflow-y-auto">
            <div className="bg-white p-6 md:p-8 border border-[#E4E4D6] rounded-xl mx-auto sm:text-black">
              <div className="bg-[#F4F4ED] py-8 px-4 rounded-2xl mb-5">
                <div className="flex justify-between items-center">
                  <h1 className="text-sm bg-white rounded-full py-2 px-4 md:text-xl font-lora text-gray-900 truncate">
                    {activeChapter?.category}
                  </h1>
                  <div className="flex space-x-2 md:space-x-3 ">
                    <button
                      onClick={() => setShowPreview(true)}
                      className="flex items-center px-3 py-2 md:px-4 cursor-pointer text-white rounded-lg bg-[#205E72] transition-colors text-xs md:text-sm font-medium"
                    >
                      <Eye size={18} className="md:mr-2" />
                      <span className="hidden md:inline">Preview</span>
                    </button>
                  </div>
                </div>
                <h2 className="text-3xl mt-4 font-lora text-gray-900 leading-tight">
                  {activeChapter?.question.slice(0, 50)}...
                </h2>
              </div>

              <div className="border border-gray-300 rounded-xl overflow-hidden">
                {/* Render backend photos */}
                {activeChapter?.photos?.length > 0 && (
                  <div className="mb-4 flex flex-col gap-4">
                    {activeChapter.photos.map(
                      (photoUrl: string, index: number) => (
                        <div key={index}>
                          <img
                            src={photoUrl}
                            alt={`chapter-photo-${index}`}
                            className="w-full h-[500px] rounded-lg shadow-sm mb-2"
                          />
                          <div className="pt-2 px-4">
                            <input
                              type="text"
                              placeholder="Enter photo caption..."
                              value={photoCaptions[index] || ""}
                              onChange={(e) => {
                                const newCaptions = [...photoCaptions];
                                newCaptions[index] = e.target.value;
                                setPhotoCaptions(newCaptions);
                              }}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                            />
                          </div>
                        </div>
                      )
                    )}
                  </div>
                )}

                {/* Text editor */}
                <div className="p-4">
                  <RichTextEditor editor={editor}>
                    <RichTextEditor.Toolbar sticky stickyOffset={60}>
                      <RichTextEditor.ControlsGroup>
                        <RichTextEditor.Bold />
                        <RichTextEditor.Italic />
                        <RichTextEditor.Underline />
                        <RichTextEditor.Strikethrough />
                        <RichTextEditor.Highlight />
                      </RichTextEditor.ControlsGroup>

                      <RichTextEditor.ControlsGroup>
                        <RichTextEditor.H1 />
                        <RichTextEditor.H2 />
                        <RichTextEditor.H3 />
                      </RichTextEditor.ControlsGroup>

                      <RichTextEditor.ControlsGroup>
                        <RichTextEditor.AlignLeft />
                        <RichTextEditor.AlignCenter />
                        <RichTextEditor.AlignRight />
                        <RichTextEditor.AlignJustify />
                      </RichTextEditor.ControlsGroup>

                      <RichTextEditor.ControlsGroup>
                        <RichTextEditor.Link />
                        <RichTextEditor.Unlink />
                      </RichTextEditor.ControlsGroup>

                      <RichTextEditor.ControlsGroup>
                        <RichTextEditor.ColorPicker
                          colors={["#000000", "#e03131", "#2f9e44", "#1971c2"]}
                        />
                        <RichTextEditor.UnsetColor />
                      </RichTextEditor.ControlsGroup>

                      <RichTextEditor.ControlsGroup>
                        <RichTextEditor.Undo />
                        <RichTextEditor.Redo />
                      </RichTextEditor.ControlsGroup>
                    </RichTextEditor.Toolbar>

                    <RichTextEditor.Content className="min-h-[300px]" />
                  </RichTextEditor>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {showPreview && editor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Preview</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                X
              </button>
            </div>
            <div className="border border-[#E4E4D6] p-6 rounded-2xl mt-6">
              <div className="prose max-w-full">
                <div dangerouslySetInnerHTML={{ __html: editor.getHTML() }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditStory;
