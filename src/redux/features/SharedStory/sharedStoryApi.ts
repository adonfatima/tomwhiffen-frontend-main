// import { baseApi } from "../../api/baseApi";

// const sharedStoryApi = baseApi.injectEndpoints({
//   endpoints: (builder) => ({
//     getSharedSingleCategoryHistory: builder.query({
//       query: (email) => ({
//         url: `/history/get_shared_single_ctg_history`,
//         method: "GET",
//         params: { email },
//       }),
//     }),
//   }),
// });

// export const { useGetSharedSingleCategoryHistoryQuery } = sharedStoryApi;

import { baseApi } from "../../api/baseApi";

const sharedStoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSharedSingleCategoryHistory: builder.query({
      // Accept only string values
      query: ({ email, category }) => ({
        url: `history/all_ctg_invited_memory`,
        method: "GET",
        params: {
          email,
          category,
        },
      }),
    }),
  }),
});

export const { useGetSharedSingleCategoryHistoryQuery } = sharedStoryApi;
