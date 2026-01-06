import {
  useAnswerQuestionMutation,
  useAnswerQuestionWithAudioMutation,
} from "@/redux/features/question/questionApi";
import { Mic, Type } from "lucide-react";
import { useState, useRef } from "react";
import { SyncLoader } from "react-spinners";
import { toast } from "sonner";
import * as wavEncoder from "wav-encoder";
// import { useSubmitInterviewAnswerMutation } from "@/redux/features/interview/interviewApi";

export default function AnswerPopup({
  selectedQuestion,
  closePopup,
  category,
  user,
  refetch,
  refetchCategoryAllData,
}: any) {
  const [answerQuestion, { isLoading: isTextLoading }] =
    useAnswerQuestionMutation();
  const [answerQuestionWithAudio, { isLoading: isAudioLoading }] =
    useAnswerQuestionWithAudioMutation();
  const [answer, setAnswer] = useState("");
  const [inputMode, setInputMode] = useState<"text" | "voice">("text");
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const loading = isTextLoading || isAudioLoading;
  //   const [submitAnswer] = useSubmitInterviewAnswerMutation();

  // Timer
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setRecordingTime((prev) => prev + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleStartRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    mediaRecorderRef.current = recorder;

    const chunks: BlobPart[] = [];

    recorder.ondataavailable = (e) => chunks.push(e.data);

    recorder.onstop = async () => {
      const webmBlob = new Blob(chunks, { type: "audio/webm" });

      try {
        const arrayBuffer = await webmBlob.arrayBuffer();
        const audioContext = new AudioContext();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

        const audioData = {
          sampleRate: audioBuffer.sampleRate,
          channelData: Array.from(
            { length: audioBuffer.numberOfChannels },
            (_, i) => audioBuffer.getChannelData(i)
          ),
        };

        const wavBuffer = await wavEncoder.encode(audioData);
        const wavBlob = new Blob([wavBuffer], { type: "audio/wav" });

        setAudioBlob(wavBlob);
      } catch (err) {
        console.error("Audio conversion failed", err);
      }
    };

    recorder.start();
    setIsRecording(true);
    setRecordingTime(0);
    startTimer();
  };

  const handleStopRecording = () => {
    mediaRecorderRef.current?.stop();
    setIsRecording(false);
    stopTimer();
  };

  // const handleSubmitAnswer = async () => {
  //   // Ensure the user provided either text or recorded audio
  //   if (!answer.trim() && !audioBlob) {
  //     toast.error("Please provide an answer or record audio.");
  //     return;
  //   }

  //   try {
  //     let response;

  //     if (audioBlob) {
  //       // If audio exists, send as FormData
  //       const formData = new FormData();
  //       formData.append("questionId", selectedQuestion._id);
  //       formData.append("question", selectedQuestion.question);
  //       formData.append("answar", answer || "");
  //       formData.append("category", category);
  //       formData.append("user_id", user._id);
  //       formData.append("session_id", user.session_id);
  //       formData.append("audio", audioBlob, "response.wav");

  //       // Send FormData
  //       response = await answerQuestion(formData as any).unwrap();
  //     } else {
  //       // Text-only answer, send as JSON
  //       const payload = {
  //         questionId: selectedQuestion._id,
  //         question: selectedQuestion.question,
  //         answar: answer,
  //         category,
  //         user_id: user._id,
  //         session_id: user.session_id,
  //       };

  //       response = await answerQuestion(payload).unwrap();
  //     }

  //     // Success
  //     toast.success(response?.message || "Answer submitted successfully!");
  //     setAnswer("");
  //     setAudioBlob(null);
  //     refetch(); // refresh questions
  //     closePopup();
  //   } catch (err: any) {
  //     console.error("Submit failed", err);
  //     toast.error(
  //       err?.data?.message || err?.error || "Failed to submit answer"
  //     );
  //   }
  // };

  // here is the difrent end point for submit answer
  const handleSubmitAnswer = async () => {
    if (!answer.trim() && !audioBlob) {
      toast.error("Please provide an answer or record audio.");
      return;
    }

    try {
      let response;

      // ==========================
      // CASE 1: AUDIO ROUTE ("")
      // ==========================
      if (audioBlob) {
        const formData = new FormData();
        formData.append("questionId", selectedQuestion._id);
        formData.append("question", selectedQuestion.question);
        // formData.append("answar", answer || "");
        formData.append("category", category);
        formData.append("user_id", user._id);
        formData.append("session_id", user.session_id);
        formData.append("audio", audioBlob, "response.wav");

        console.log("Sending AUDIO route request...");

        try {
          response = await answerQuestionWithAudio(formData).unwrap();
          console.log("i am response with audio", response);
          toast.success(response?.message);
          refetchCategoryAllData();
        } catch (err: any) {
          console.error("Audio submit failed", err);
          toast.error(
            err?.data?.message || err?.error || "Failed to submit audio answer"
          );
          return; // stop here..
        }

        console.log("AUDIO success response:", response);
        toast.success(response?.message || "Audio answer submitted!");
      }

      // CASE 2: TEXT ROUTE
      // ==========================
      if (!audioBlob) {
        const payload = {
          questionId: selectedQuestion._id,
          question: selectedQuestion.question,
          answar: answer,
          category,
          user_id: user._id,
          session_id: user.session_id,
        };

        console.log("Sending TEXT route request...");

        try {
          response = await answerQuestion(payload).unwrap();
          toast.success(response?.message);
          refetchCategoryAllData();
        } catch (err: any) {
          console.error("Text submit failed", err);
          toast.error(
            err?.data?.message || err?.error || "Failed to submit answer"
          );
          return; // stop here
        }

        console.log("TEXT success response:", response);
        toast.success(response?.message || "Answer submitted successfully!");
      }

      // ==========================
      // COMMON SUCCESS ACTIONS
      // ==========================
      setAnswer("");
      setAudioBlob(null);
      refetch();
      closePopup();
    } catch (err) {
      console.error("Unexpected error:", err);
      toast.error("Something went wrong");
    }
  };

  if (!selectedQuestion) return null;

  return (
    <>
      {selectedQuestion && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md">
            <h2 className="text-lg font-semibold mb-4">Answer the question</h2>

            <p className="text-gray-700 mb-4">{selectedQuestion.question}</p>

            {/* -------- YOUR RESPONSE SECTION -------- */}
            <div className="mt-12">
              {/* ========== VOICE MODE ========== */}
              {inputMode === "voice" && (
                <div className="flex flex-col items-center gap-6">
                  <button
                    onClick={
                      isRecording ? handleStopRecording : handleStartRecording
                    }
                    className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                      isRecording
                        ? "bg-red-500 hover:bg-red-600 shadow-lg scale-110"
                        : "bg-[#205E72] hover:bg-teal-600 shadow-md"
                    }`}
                  >
                    <Mic className="w-10 h-10 text-white" />
                  </button>

                  {isRecording && (
                    <div className="text-center">
                      <p className="text-2xl font-mono font-bold text-red-600">
                        {formatTime(recordingTime)}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Recording in progress...
                      </p>
                    </div>
                  )}

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => setInputMode("text")}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-gray-700 font-medium"
                    >
                      <Type className="w-4 h-4" /> Switch to Typing
                    </button>
                  </div>
                </div>
              )}

              {/* ========== TEXT MODE ========== */}
              {inputMode === "text" && (
                <div className="flex flex-col gap-4">
                  <textarea
                    placeholder="Type your answer here..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="min-h-32 p-4 border border-[#E4E4D6] rounded-2xl focus:outline-none resize-none"
                  />

                  <div className="flex justify-center gap-3 mt-4">
                    <button
                      onClick={() => setInputMode("voice")}
                      className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-gray-700 font-medium"
                    >
                      <Mic className="w-4 h-4" /> Switch to Voice
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* -------- Bottom Buttons -------- */}
            <div className="flex justify-end gap-2 mt-10">
              <button
                onClick={closePopup}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmitAnswer}
                disabled={loading || (!answer && !audioBlob)}
                className="px-4 py-2 bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? <SyncLoader color="#FFFFFF" size={10} /> : "Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
