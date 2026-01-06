// import { ArrowLeft, Calendar, ArrowRight } from "lucide-react";

// import { useNavigate, useSearchParams } from "react-router-dom";
// import { RotateLoader } from "react-spinners";
// import MemoryMapDetailesComment from "@/components/MemoryMapComponent/MemoryMapDetailesComment";
// import { useAppSelector } from "@/hooks/useRedux";
// import { selectCurrentUser } from "@/redux/features/auth/authSlice";
// import { useGetSharedSingleCategoryHistoryQuery } from "@/redux/features/SharedStory/sharedStoryApi";
// import { skipToken } from "@reduxjs/toolkit/query";

// export default function MemoryMapDetailes2Shared() {
//   const [params] = useSearchParams();

//   const category = params.get("category");
//   console.log("i am the comming via params", category);
//   const navigate = useNavigate();
//   // const user = useAppSelector(selectCurrentUser);
//   // console.log(user, "iam user from shear page");
//   const userEmail = "saifulislamshaikot.personal@gmail.com"; // dynamic later
//   // const userEmail = user?.email;
//   const { data, isLoading } = useGetSharedSingleCategoryHistoryQuery(
//     // user ? { email: userEmail, category } : skipToken
//     { email: userEmail, category }
//   );
//   console.log("iam data for shear memory data ", data);

//   const formatDate = (ts: string) => {
//     if (!ts) return "N/A";
//     return new Date(ts).toLocaleDateString(undefined, {
//       year: "numeric",
//       month: "long",
//       day: "numeric",
//     });
//   };

//   return (
//     <div className="container mx-auto md:px-0 px-4 mt-28">
//       {/* <WellComeHeader /> */}
//       <div className="flex flex-col md:flex-row gap-8">
//         {/* Left Column - Memory Content */}
//         <div className="flex-1 overflow-y-auto py-6">
//           <div className="py-4 flex items-center justify-between">
//             <div className="flex items-center gap-4">
//               <button
//                 onClick={() => window.history.back()}
//                 className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//               >
//                 <ArrowLeft className="w-5 h-5" />
//               </button>
//               <div>
//                 <h1 className="text-xl font-semibold text-[#284F5C]">
//                   Shared Memory Details gg fjdsfhsdfh
//                 </h1>
//               </div>
//             </div>
//           </div>

//           <h2 className="text-xl font-medium font-lora text-[#0A0A0A] mt-10 mb-6">
//             Shared Memory looking for testing
//           </h2>

//           {/* Loader */}
//           {isLoading && (
//             <div className="flex justify-center items-center">
//               <RotateLoader color="#205E72" />
//             </div>
//           )}
//           {!isLoading && (!data?.data || data?.data?.length === 0) && (
//             <div className="text-center text-gray-500 text-lg italic mt-10">
//               No data available
//             </div>
//           )}
//           {/* Category wise mapping */}
//           {data?.data?.users?.map((categoryItem: any) => (
//             <div key={categoryItem._id} className="mb-10">
//               <h2 className="text-2xl font-semibold text-[#205E72] mb-6">
//                 {categoryItem._id}
//               </h2>

//               {categoryItem?.data?.length > 0 ? (
//                 categoryItem?.data?.map((item: any) => (
//                   <div
//                     key={item._id}
//                     className="bg-[#FBFBF9] rounded-2xl border border-[#E4E4D6] p-6 mb-6"
//                   >
//                     <div className="flex items-center justify-between mb-4">
//                       <h3 className="text-lg font-semibold text-gray-800">
//                         {item.category || "Untitled Memory"}
//                       </h3>
//                       <div className="flex items-center gap-2 text-sm text-gray-600 font-base font-inter">
//                         <Calendar className="w-4 h-4" />
//                         <span>{formatDate(item.timestamp)}</span>
//                       </div>
//                     </div>

//                     {/* Memory Image */}
//                     <div className="mb-4 rounded-xl overflow-hidden mt-10">
//                       {item?.photos?.[0] ? (
//                         <img
//                           src={item.photos[0]}
//                           alt="Memory Banner"
//                           className="w-full h-96 object-top rounded-2xl"
//                         />
//                       ) : (
//                         <div className="w-full h-96 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500">
//                           No Image Available
//                         </div>
//                       )}
//                     </div>

//                     {/* Memory Text */}
//                     <p className="text-[#151518] text-base font-inter mt-4 leading-relaxed mb-4 ">
//                       {item.response || item.snippet || item.question}
//                     </p>

//                     {/* Read More Button */}
//                     <button
//                       onClick={() =>
//                         navigate(`/dashboard/contributor/${item._id}`)
//                       }
//                       className="text-[#205E72] font-inter mt-8 mb-8 cursor-pointer font-medium text-sm hover:text-teal-800 transition-colors flex items-center gap-1 text-lg"
//                     >
//                       Read More <ArrowRight className="w-4 h-4 ml-2" />
//                     </button>
//                     <MemoryMapDetailesComment memory={item._id} />
//                   </div>
//                 ))
//               ) : (
//                 <div className="text-gray-500 italic">
//                   No memories found in this category.
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Right Column - Upcoming Questions */}
//       </div>
//     </div>
//   );
// }

import { ArrowLeft, Calendar, ArrowRight } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { RotateLoader } from "react-spinners";
// import MemoryMapDetailesComment from "@/components/MemoryMapComponent/MemoryMapDetailesComment";
import { useGetSharedSingleCategoryHistoryQuery } from "@/redux/features/SharedStory/sharedStoryApi";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";

export default function MemoryMapDetailes2Shared() {
  const [params] = useSearchParams();
  const category = params.get("category");
  const navigate = useNavigate();
  const user = useAppSelector(selectCurrentUser);

  // const userEmail = "saifulislamshaikot.personal@gmail.com";

  const { data, isLoading } = useGetSharedSingleCategoryHistoryQuery({
    email: user?.email,
    category,
  });

  console.log("original API data:", data);

  // FORMAT API DATA TO MATCH YOUR UI STRUCTURE
  const formatted = data?.data
    ? [{ _id: data.data.category, data: data.data.users }]
    : [];

  console.log("formatted for UI:", formatted);

  const formatDate = (ts: string) => {
    if (!ts) return "N/A";
    return new Date(ts).toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="container mx-auto md:px-0 px-4 mt-28">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Column - Memory Content */}
        <div className="flex-1 overflow-y-auto py-6">
          <div className="py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                // onClick={() => window.history.back()}
                onClick={() => navigate("/")}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-[#284F5C]">
                  Shared Memory
                </h1>
              </div>
            </div>
          </div>

          {/* <h2 className="text-xl font-medium font-lora text-[#0A0A0A] mt-10 mb-6">
            Shared Memory looking for testing
          </h2> */}

          {/* Loader */}
          {isLoading && (
            <div className="flex justify-center items-center">
              <RotateLoader color="#205E72" />
            </div>
          )}

          {!isLoading && formatted.length === 0 && (
            <div className="text-center text-gray-500 text-lg italic mt-10">
              No data available
            </div>
          )}

          {/* Category wise mapping */}
          {formatted.map((categoryItem: any) => (
            <div key={categoryItem._id} className="mb-10">
              <h2 className="text-2xl font-semibold text-[#205E72] mb-6">
                Category: {categoryItem._id}
              </h2>

              {categoryItem?.data?.length > 0 ? (
                categoryItem?.data?.map((item: any) => (
                  <div
                    key={item._id}
                    className="bg-[#FBFBF9] rounded-2xl border border-[#E4E4D6] p-6 mb-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-800">
                        {item.category || "Untitled Memory"}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600 font-base font-inter">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(item.timestamp)}</span>
                      </div>
                    </div>
                    <div>
                      <h2 className="text-[#151518] text-lg font-semibold font-inter mt-4 leading-relaxed mb-4 ">
                        {item.question}
                      </h2>
                    </div>

                    {/* Memory Image */}
                    <div className="mb-4 rounded-xl overflow-hidden mt-10">
                      {item?.photos?.[0] && (
                        <div className="mb-4 rounded-xl overflow-hidden mt-10">
                          <img
                            src={item.photos[0]}
                            alt="Memory Banner"
                            className="w-full   rounded-2xl"
                          />
                        </div>
                      )}
                    </div>

                    {/* Memory Text */}
                    {/* <p className="text-[#151518] text-base font-inter mt-4 leading-relaxed mb-4 line-clamp-3">
                      {item.response || " "}
                    </p> */}
                    <div
                      className="mt-4 text-gray-600 mb-3 w-[90%] line-clamp-3 font-inter text-base"
                      dangerouslySetInnerHTML={{
                        __html: item.response,
                      }}
                    />
                    {/* Read More Button */}
                    <button
                      onClick={() =>
                        navigate(`/dashboard/contributor/${item._id}`)
                      }
                      className="text-[#205E72] font-inter mt-8 mb-8 cursor-pointer font-medium text-sm hover:text-teal-800 transition-colors flex items-center gap-1 text-lg"
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </button>

                    {/* <MemoryMapDetailesComment memory={item._id} /> */}
                  </div>
                ))
              ) : (
                <div className="text-gray-500 italic">
                  No memories found in this category.
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
