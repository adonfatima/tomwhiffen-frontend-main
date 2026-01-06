import React, { useState } from "react";
import { X, Tag, Save } from "lucide-react"; // Make sure you have these icons installed

interface NewMemoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  chapterTitle: string;
  onSave: (data: { title: string; content: string; tags: string[] }) => void;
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

export default NewMemoryModal;
