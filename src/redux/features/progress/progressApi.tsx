// features/ai/aiEndpoints.ts
// import { aiBaseApi } from "@/redux/api/aiBaseApi";

import { aiBaseApi } from "@/redux/api/aiBaseApi";

const progressApi = aiBaseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProgress: builder.query({
      query: ({ user_id, session_id }) => ({
        url: `/memory/progress/${user_id}/${session_id}`,
        method: "GET",
      }),
    }),
  }),
});

export const { useGetProgressQuery } = progressApi;
