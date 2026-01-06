import { aiBaseApi } from "@/redux/api/aiBaseApi";

const storyApi = aiBaseApi.injectEndpoints({
  endpoints: (builder) => ({
    getGenerateStoryByAi: builder.query({
      query: ({ user_id, session_id, category, style }) => ({
        url: `/story/chapter/${user_id}/${session_id}/${category}`,
        method: "GET",
        params: { style }, // dynamic style
      }),
    }),
    // get full story
    getFullStoryByAi: builder.query({
      query: ({ user_id, session_id, style }) => ({
        url: `/story/full/${user_id}/${session_id}`,
        method: "GET",
        params: { style },
      }),
    }),
  }),
});

export const { useGetGenerateStoryByAiQuery, useGetFullStoryByAiQuery } =
  storyApi;
