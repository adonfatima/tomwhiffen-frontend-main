import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import { useGetProgressQuery } from "@/redux/features/progress/progressApi";
// import { RotateLoader } from "react-spinners";

export default function WellComeHeader() {
  const user = useAppSelector(selectCurrentUser);

  const { data, isError } = useGetProgressQuery(
    { user_id: user?._id, session_id: user?.session_id },
    { skip: !user?._id || !user?.session_id } // Skip until user is available
  );
  console.log("i am the raw data for progress bar", data);
  // console.log("i am progress data ", data);
  if (!user) return <p>Loading user info...</p>;
  // if (isLoading) return <p>Loading .......</p>;

  if (isError) return <p>Failed to load progress</p>;

  console.log("i am the raw data for progress bar", data);
  // Dynamic overall progress
  const overallProgress = data?.overall_progress || 0;

  // Dynamic memory count: sum of all category_progress values
  // const totalMemories = data
  //   ? Object.values(data.category_progress as Record<string, number>).reduce(
  //       (sum, val) => sum + val,
  //       0
  //     )
  //   : 0;

  return (
    <div className="container mx-auto ">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 md:p-10 bg-[#F4F8F6] rounded-2xl gap-6 md:gap-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-lora text-[#284F5C]">
            Welcome Back, <strong>{user?.fullName}</strong>
          </h1>
          <p className="text-gray-600 mt-1 text-sm md:text-base">
            Let's continue writing your story together
          </p>
        </div>
        <div className="text-left text-sm w-full md:w-auto">
          {/* <p className="text-gray-700 font-medium mb-2">
            You've captured{" "}
            <span className="text-teal-600">{totalMemories}</span> memories Keep
            going!
          </p> */}

          <div>
            <p className="text-sm text-gray-600 mb-2">
              Overall Progress:{" "}
              <span className="font-semibold">
                {overallProgress.toFixed(1)}%
              </span>
            </p>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 rounded-full"
                style={{ width: `${overallProgress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
