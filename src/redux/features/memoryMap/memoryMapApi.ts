import { baseApi } from "../../api/baseApi";

const memoryMapApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    //  NEW: Get Question From Memory Map
    getAllHistoryForMemoryMap: builder.query({
      query: ({ user_id }) => ({
        url: `/history/get_all_history/${user_id}`,
        method: "GET",
      }),
    }),

    getSingleMemoryCatagoryForDetailesPage: builder.query({
      query: ({ user_id, category }) => ({
        url: `history/get_all_single_category_memory/${user_id}?category=${encodeURIComponent(
          category
        )}`,
        method: "GET",
      }),
    }),
    // updatePhotoCaption: builder.mutation({
    //   query: ({ chapterId, editedResponse }) => ({
    //     url: `/history/update_photo-caption/${chapterId}`,
    //     method: "PATCH",
    //     body: { editedResponse },
    //   }),
    // }),

    updatePhotoCaption: builder.mutation({
      query: ({ chapterId, photo_caption, question, response }) => ({
        url: `/history/update_photo-caption/${chapterId}`,
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: {
          photo_caption,
          question,
          response,
        },
      }),
    }),
    getSingleHistoryById: builder.query({
      query: ({ memoryId }: { memoryId: string }) => ({
        url: `/history/get_single_history/${memoryId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, arg) => [
        { type: "Memory" as const, id: arg.memoryId },
      ],
    }),
  }),
});

export const {
  useGetAllHistoryForMemoryMapQuery,
  useGetSingleMemoryCatagoryForDetailesPageQuery,
  useUpdatePhotoCaptionMutation,
  useGetSingleHistoryByIdQuery,
} = memoryMapApi;
