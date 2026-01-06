import React, { useState } from "react";

const ContributerAskSection: React.FC = () => {
  // ------------------ STATES ------------------
  const [questionInput, setQuestionInput] = useState("");
  const [questions, setQuestions] = useState<string[]>([
    "What inspired this story?",
    "Did she have a favorite plant?",
  ]);

  // ------------------ HANDLER ------------------
  const handleAddQuestion = () => {
    if (!questionInput.trim()) return;
    setQuestions([...questions, questionInput.trim()]);
    setQuestionInput("");
  };

  // ------------------ RETURN ------------------
  return (
    <aside className="bg-[#E4E4D6] p-6  shadow-lg w-[445px] h-[163px] rounded-[16px]">
      <h3 className="text-xl font-serif text-gray-800 font-bold mb-4">
        Ask your own question?
      </h3>

      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Type your question"
          className="flex-grow p-2 text-sm border border-gray-300 rounded-l-md focus:ring-1 focus:ring-[#38761d]"
          value={questionInput}
          onChange={(e) => setQuestionInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddQuestion()}
        />
        <button
          onClick={handleAddQuestion}
          className="px-4 py-2 bg-[#205E72] text-white rounded-r-md text-sm font-bold hover:bg-[#306018]"
        >
          + Add
        </button>
      </div>

      {questions.length > 0 && (
        <div className="pt-4 border-t border-gray-200">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            Submitted Questions:
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            {questions.map((q, i) => (
              <li key={i} className="flex items-start">
                <span className="text-gray-400 mr-2">&#8226;</span>
                {q}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
};

export default ContributerAskSection;
