// // features/ai/aiEndpoints.ts
// import { aiBaseApi } from "@/redux/api/aiBaseApi";

// const aiApi = aiBaseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     createdInterview: builder.mutation({
//       query: (body) => ({
//         url: "/",
//         method: "POST",
//         body,
//       }),
//     }),
//     skipInterviewQuestion: builder.mutation({
//       query: (body) => ({
//         url: "/",
//         method: "POST",
//         body,
//       }),
//     }),
//     uploadInterviewImage: builder.mutation({
//       query: (formData) => ({
//         url: "/photo_question",
//         method: "POST",
//         body: formData,
//       }),
//     }),
//     getSingleMemoryCatagoryForDetailesPageFromAi: builder.query({
//       query: ({ user_id, session_id, category }) => ({
//         url: `/memory/${user_id}/${session_id}/${category} : ""
//         }`,
//         method: "GET",
//       }),
//     }),
//     // Simple GET formatted history
//     getFormattedHistory: builder.query({
//       query: ({
//         user_id,
//         session_id,
//       }: {
//         user_id: string;
//         session_id: string;
//       }) => ({
//         url: `/${user_id}`,
//         method: "GET",
//         params: { session_id },
//       }),
//     }),

//     //  NEW: Get Question From Memory Map
//     getQuestionFromMemoryMap: builder.query({
//       query: ({ user_id, session_id }) => ({
//         url: `/memory/${user_id}/${session_id}`,
//         method: "GET",
//       }),
//     }),
//   }),
//   overrideExisting: false,
// });

// export const {
//   useCreatedInterviewMutation,
//   useSkipInterviewQuestionMutation,
//   useUploadInterviewImageMutation,
//   useGetSingleMemoryCatagoryForDetailesPageFromAiQuery,
//   useGetFormattedHistoryQuery,
//   useGetQuestionFromMemoryMapQuery,
// } = aiApi;

import { aiBaseApi } from "@/redux/api/aiBaseApi";

const aiApi = aiBaseApi.injectEndpoints({
  endpoints: (builder) => ({
    createdInterview: builder.mutation({
      query: (body) => ({
        url: "/",
        method: "POST",
        body,
      }),
    }),
    skipInterviewQuestion: builder.mutation({
      query: (body) => ({
        url: "/",
        method: "POST",
        body,
      }),
    }),
    uploadInterviewImage: builder.mutation({
      query: (formData) => ({
        url: "/photo_question",
        method: "POST",
        body: formData,
      }),
    }),

    // ✅ FIXED: Corrected URL path and removed junk characters
    getSingleMemoryCatagoryForDetailesPageFromAi: builder.query({
      query: ({ user_id, session_id, category }) => ({
        url: `/memory/${user_id}/${session_id}/${category}`,
        method: "GET",
      }),
    }),

    getFormattedHistory: builder.query({
      query: ({
        user_id,
        session_id,
      }: {
        user_id: string;
        session_id: string;
      }) => ({
        url: `/${user_id}`,
        method: "GET",
        params: { session_id },
      }),
    }),

    getQuestionFromMemoryMap: builder.query({
      query: ({ user_id, session_id }) => ({
        url: `/memory/${user_id}/${session_id}`,
        method: "GET",
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreatedInterviewMutation,
  useSkipInterviewQuestionMutation,
  useUploadInterviewImageMutation,
  useGetSingleMemoryCatagoryForDetailesPageFromAiQuery,
  useGetFormattedHistoryQuery,
  useGetQuestionFromMemoryMapQuery,
} = aiApi;
