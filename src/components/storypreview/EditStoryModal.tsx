import { useEffect } from "react";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { RichTextEditor } from "@mantine/tiptap";

import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import Placeholder from "@tiptap/extension-placeholder";
import { useEditPreviewStoryMutation } from "@/redux/features/storyPreviewEdit/storyPreviewEdit.Api";
import { toast } from "sonner";

export default function EditStoryModal({
  isOpen,
  onClose,
  data,
  refetch,
}: any) {
  if (!isOpen) return null;

  // RTK Query mutation
  const [editPreviewStory, { isLoading }] = useEditPreviewStoryMutation();
  console.log("iam the data and ready for edit", data);

  // Initialize editor with extensions
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Highlight,
      Color,
      TextStyle,
      Placeholder.configure({ placeholder: "Write your story here..." }),
    ],
    content: data?.chapter
      ? `<p>${data.chapter.replace(/\n/g, "<br/>")}</p>`
      : "",
  });

  // Update editor content if data changes
  useEffect(() => {
    if (editor && data?.chapter) {
      editor.commands.setContent(
        `<p>${data.chapter.replace(/\n/g, "<br/>")}</p>`
      );
    }
  }, [editor, data]);

  // Save function
  const handleSave = async () => {
    const editedHTML = editor?.getHTML();
    console.log("iam the edited data", editedHTML);
    try {
      const res = await editPreviewStory({
        id: data._id,
        text: editedHTML,
      }).unwrap();

      console.log("i am the res for story preview  edit ", res);
      toast.success(res.message);
      refetch();
      onClose();
    } catch (error) {
      console.error("Update story failed:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[1400px] relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">Edit Your Story</h2>

        {/* RichTextEditor container */}
        <div className="border border-gray-300 rounded-xl overflow-hidden">
          <div className="p-4 pt-6 bg-white"></div>
          <div className="p-4">
            {editor && (
              <RichTextEditor editor={editor}>
                <RichTextEditor.Toolbar
                  sticky
                  stickyOffset={60}
                  className="bg-red-800"
                >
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

                <RichTextEditor.Content className="min-h-[300px] max-h-[400px] overflow-y-auto" />
              </RichTextEditor>
            )}
          </div>
        </div>

        <button
          onClick={handleSave}
          disabled={isLoading}
          className="mt-4 w-full py-2 bg-[#205E72] cursor-pointer text-white rounded-lg disabled:opacity-50"
        >
          {isLoading ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}
