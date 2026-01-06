import { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  Mic,
  SkipForward,
  Type,
  X,
  Map,
  ImageUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import {
  useCreatedInterviewMutation,
  useGetQuestionFromMemoryMapQuery,
  useSkipInterviewQuestionMutation,
  useUploadInterviewImageMutation, //  new mutation
} from "@/redux/features/Interview/interviewApi";
import WellComeHeader from "@/common/WellComeHeader";
import { toast } from "sonner";
import * as wavEncoder from "wav-encoder";
import { SyncLoader } from "react-spinners";

// --------------

export default function Interview() {
  const [inputMode, setInputMode] = useState<"voice" | "text">("voice");
  const [textResponse, setTextResponse] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  // const [isSkipping, setIsSkipping] = useState(false);
  const [createInterview, { isLoading: isCreating }] =
    useCreatedInterviewMutation();
  const [skipInterviewQuestion, { isLoading: isSkiping }] =
    useSkipInterviewQuestionMutation();
  const [uploadInterviewImage, { isLoading: isUploadingImage }] =
    useUploadInterviewImageMutation(); //  for image upload

  const user = useAppSelector(selectCurrentUser);
  // console.log("i am the user from interview", user);
  const navigate = useNavigate();

  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(
    null
  );
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null); //  track selected image

  // Timer for recording
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => setRecordingTime((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Fetch questions
  const { data, refetch } = useGetQuestionFromMemoryMapQuery({
    user_id: user?._id,
    session_id: user?.session_id,
  });
  console.log("iam the question for interview", data);
  // const categoryNames = data ? Object.keys(data.categories) : [];
  // const lastCategoryName = categoryNames.length
  //   ? categoryNames[categoryNames.length - 1]
  //   : "No category"; // or choose dynamically
  // const lastQuestion = data?.last_question || "Free talk";

  // this useEffect for get updated data

  useEffect(() => {
    // Only call refetch if user exists
    if (user?._id && user?.session_id) {
      refetch();
    }
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleSwitchToTyping = () => setInputMode("text");
  const handleSwitchToVoice = () => setInputMode("voice");

  // ===== Start recording =====
  const handleStartRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const recorder = new MediaRecorder(stream);
    const chunks: BlobPart[] = [];

    recorder.ondataavailable = (e) => chunks.push(e.data);

    recorder.onstop = async () => {
      const webmBlob = new Blob(chunks, { type: "audio/webm" });
      try {
        const arrayBuffer = await webmBlob.arrayBuffer();
        const audioContext = new (window.AudioContext ||
          (window as any).webkitAudioContext)();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

        const audioData = {
          sampleRate: audioBuffer.sampleRate,
          channelData: Array.from(
            { length: audioBuffer.numberOfChannels },
            (_, i) => audioBuffer.getChannelData(i)
          ),
        };

        const wavArrayBuffer = await wavEncoder.encode(audioData);
        const wavBlob = new Blob([wavArrayBuffer], { type: "audio/wav" });
        setAudioBlob(wavBlob);
      } catch (err) {
        // console.error("Error converting WebM to WAV:", err);
        toast.error("Failed to process audio");
      }
    };

    recorder.start();
    setMediaRecorder(recorder);
    setIsRecording(true);
    setRecordingTime(0);
  };

  const handleStopRecording = () => {
    mediaRecorder?.stop();
    setIsRecording(false);
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // ===== Image selection handler =====
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file); // store selected image
      // console.log("Selected image:", file);
    }
  };

  const handleSavePause = () => setShowSaveDialog(true);

  // ===== Next Question handler =====

  const handleNextQuestion = async () => {
    try {
      if (isRecording) handleStopRecording();
      // If the server now reports this was the last question, redirect
      if (data?.is_last === true) {
        // optionally you can show a toast/modal here before redirecting
        navigate("/dashboard/memory-map");
        return;
      }
      if (isRecording) handleStopRecording();
      // If the server now reports this was the last question, redirect
      if (data?.photo_complete === true) {
        // optionally you can show a toast/modal here before redirecting
        navigate("/dashboard/memory-map");
        return;
      }

      const formData = new FormData();
      formData.append("user_id", user?._id || "");
      formData.append("session_id", user?.session_id || "");
      formData.append("text", textResponse || "");
      if (audioBlob) formData.append("audio", audioBlob, "response.wav");

      if (selectedImage) {
        formData.append("image", selectedImage);
        await uploadInterviewImage(formData).unwrap();
        setSelectedImage(null);
        toast.success("Image uploaded successfully!");
      } else {
        await createInterview(formData).unwrap();
        toast.success("Interview saved successfully!");
      }

      // IMPORTANT: use the return value of refetch() — it contains the fresh data
      // const refreshed = await refetch();
      await refetch();
      // Otherwise reset and continue
      setAudioBlob(null);
      setTextResponse("");
      setInputMode("voice");
    } catch (error) {
      toast.error("Something went wrong while saving!");
    }
  };

  const handleSkipQuestion = async () => {
    try {
      //  start skip loading

      if (isRecording) handleStopRecording();
      if (data?.is_last === true) {
        // optionally you can show a toast/modal here before redirecting
        navigate("/dashboard/memory-map");
        return;
      }
      if (isRecording) handleStopRecording();
      if (data?.photo_complete === true) {
        // optionally you can show a toast/modal here before redirecting
        navigate("/dashboard/memory-map");
        return;
      }

      const formData = new FormData();
      formData.append("user_id", user?._id || "");
      formData.append("session_id", user?.session_id || "");
      formData.append("text", textResponse || "null");
      if (audioBlob) formData.append("audio", audioBlob, "response.wav");

      await skipInterviewQuestion(formData).unwrap();
      // toast.success("Interview saved successfully!");
      await refetch();

      setTextResponse("");
      setAudioBlob(null);
      setInputMode("voice");
      setSelectedImage(null);
    } catch (error) {
      // console.error("Failed to skip interview:", error);
      toast.error("Something went wrong while skipping!");
    } finally {
      //  stop skip loading
    }
  };

  const handelJustSaveAndExit = () => {
    toast.success("Saved successfully!", {
      duration: 1000, // 1.5 second
    });
    setShowSaveDialog(false);
  };
  return (
    <div className="min-h-screen bg-[#FFFFFF] p-8">
      <div className="container mx-auto mb-6">
        <WellComeHeader />
      </div>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Section */}
        <div className="lg:col-span-2 ">
          <div className="bg-[#FBFBF9] p-8 border border-[#E4E4D6] rounded-2xl ">
            <div className="bg-[#F4F4EB] rounded-2xl p-6">
              <div className="text-center mb-6 ">
                <span className="inline-block px-4 py-2 bg-[#FDFBF9] text-[#205E72] rounded-full text-sm font-medium">
                  {/* {lastCategoryName} */}
                  {data?.current_category || "Comming.."}
                </span>
              </div>

              <h2 className="text-xl md:text-2xl font-serif text-center font-medium text-[#0A0A0A] mb-8 w-full md:w-[70%] mx-auto font-lora ">
                {data?.last_question || "Free Talk"}
              </h2>
            </div>

            <div className="mt-12">
              <h3 className="text-lg text-center font-semibold text-[#205E72] mb-7">
                Your Response
              </h3>

              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageSelect}
                className="hidden"
              />

              {inputMode === "voice" && (
                <div className="flex flex-col items-center gap-6">
                  <button
                    onClick={
                      isRecording ? handleStopRecording : handleStartRecording
                    }
                    className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
                      isRecording
                        ? "bg-red-500 hover:bg-red-600 shadow-lg scale-110"
                        : "bg-[#205E72] cursor-pointer hover:bg-teal-600 shadow-md"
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
                      onClick={handleSwitchToTyping}
                      className="px-4 py-2 border border-gray-300 bg-[#FDFDFE] cursor-pointer rounded-lg hover:bg-gray-50 flex items-center gap-2 text-gray-700 font-medium transition-colors"
                    >
                      <Type className="w-4 h-4" /> Switch to Typing
                    </button>

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 border border-gray-300 bg-[#FDFDFE] cursor-pointer rounded-lg hover:bg-gray-50 flex items-center gap-2 text-gray-700 font-medium transition-colors"
                    >
                      <ImageUp /> Get Image
                    </button>
                  </div>
                </div>
              )}

              {inputMode === "text" && (
                <div className="flex flex-col gap-4">
                  <textarea
                    placeholder="Type your response here..."
                    value={textResponse}
                    onChange={(e) => setTextResponse(e.target.value)}
                    className="min-h-32 p-4 border-1 border-[#E4E4D6] bg-[#FDFDFD] rounded-2xl focus:border-teal-500 focus:outline-none resize-none"
                  />
                  <div className="flex justify-center gap-3 mt-4">
                    <button
                      onClick={handleSwitchToVoice}
                      className="px-4 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-gray-700 font-medium transition-colors"
                    >
                      <Mic className="w-4 h-4" /> Switch to Voice
                    </button>

                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 border border-gray-300 bg-[#FDFDFE] cursor-pointer rounded-lg hover:bg-gray-50 flex items-center gap-2 text-gray-700 font-medium transition-colors"
                    >
                      <ImageUp /> Get Image
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:gap-4 mt-8 justify-between">
            <button
              onClick={handleSkipQuestion}
              disabled={isSkiping} // disable only during skip
              className="px-4 py-3 bg-[#EAEDEF] font-medium text-gray-700 hover:bg-gray-200 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-2 mb-2 sm:mb-0 w-full sm:w-auto"
            >
              {isSkiping ? (
                "Skipping..."
              ) : (
                <>
                  <SkipForward className="w-4 h-4" /> Skip Question
                </>
              )}
            </button>
            <div className="flex flex-col sm:flex-row sm:gap-4">
              <button
                onClick={handleSavePause}
                className="px-6 py-3 bg-[#E9F3EF] rounded-xl cursor-pointer font-medium hover:bg-gray-300 text-gray-700 mb-2 sm:mb-0"
              >
                Save & Pause
              </button>
              <button
                className="px-6 py-3 bg-[#205E72] hover:bg-teal-700 rounded-xl text-white font-medium cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={handleNextQuestion}
                disabled={
                  isCreating ||
                  isUploadingImage ||
                  (!textResponse && !audioBlob && !selectedImage)
                }
              >
                {isCreating || isUploadingImage ? (
                  <SyncLoader color="#FFFFFF" size={12} />
                ) : (
                  "Submit Response"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar remains unchanged */}
        <div className="space-y-6">
          {/* Mode Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 border border-red-50 p-2 rounded-2xl">
            <button className="px-4 py-3 flex-1 justify-center bg-yellow-400 hover:bg-yellow-500 text-[#151518] font-semibold rounded-xl transition-colors flex items-center gap-2 w-full">
              <MessageSquare className="w-4 h-4" />
              Interview Mode
            </button>
            <button
              onClick={() => navigate("/dashboard/memory-map")}
              className="flex-1 px-4 py-3 justify-center cursor-pointer bg-[#F8E9D3] rounded-xl hover:bg-gray-50 text-gray-700 font-medium transition-colors flex items-center gap-2 w-full"
            >
              <Map className="w-4 h-4" />
              Memory Map
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl text-gray-800 font-lora">
                Save your progress?
              </h2>
              <button
                onClick={() => setShowSaveDialog(false)}
                className="text-gray-500 hover:text-gray-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-base text-[#25252B] mb-4">
              Your responses will be saved and you can continue the interview
              anytime from the dashboard.
            </p>

            <div className="flex gap-3 mt-10">
              <button
                onClick={() => setShowSaveDialog(false)}
                className="flex-1 px-4 py-2.5 bg-[#E9F3EF] cursor-pointer font-medium rounded-lg hover:bg-gray-300 text-black transition-colors"
              >
                Continue Interview
              </button>
              <button
                // onClick={handleConfirmSave}
                onClick={handelJustSaveAndExit}
                className="flex-1 px-4 py-2.5 cursor-pointer bg-[#205E72] hover:bg-teal-700 text-white rounded-xl transition-colors"
              >
                Save & Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
