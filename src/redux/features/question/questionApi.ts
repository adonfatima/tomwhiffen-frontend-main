import { baseApi } from "@/redux/api/baseApi";

const questionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    askQuestion: builder.mutation({
      query: (body) => ({
        url: "/community/ask_question",
        method: "POST",
        body,
      }),
    }),
    getSingleCategoryQuestion: builder.query({
      query: ({ userId, category }) => ({
        // url: `/community/getQuestion/${userId}?category=${category}`,
        url: `/community/getQuestion/${userId}?category=${encodeURIComponent(
          category
        )}`,
        method: "GET",
      }),
      providesTags: (arg) => [{ type: "Comments", id: arg.category }],
    }),
    answerQuestion: builder.mutation({
      query: (body) => ({
        url: "/community/answar_question",
        method: "POST",
        body,
      }),
      invalidatesTags: (arg) => [{ type: "Comments", id: arg.category }],
    }),
    // answer question with audio file
    answerQuestionWithAudio: builder.mutation({
      query: (formData) => ({
        url: "/community/askQuestionToVoice", // <-- your new audio route
        method: "POST",
        body: formData, // MUST be FormData
      }),
      invalidatesTags: (arg) => [{ type: "Comments", id: arg.category }],
    }),
    // for deleted questions
    deleteQuestion: builder.mutation({
      query: (body) => ({
        url: "/community/questionDelete",
        method: "DELETE",
        body,
      }),
      invalidatesTags: (arg) => [{ type: "Comments", id: arg.category }],
    }),
  }),
});

export const {
  useAskQuestionMutation,
  useGetSingleCategoryQuestionQuery,
  useAnswerQuestionMutation,
  useAnswerQuestionWithAudioMutation,
  useDeleteQuestionMutation,
} = questionApi;
