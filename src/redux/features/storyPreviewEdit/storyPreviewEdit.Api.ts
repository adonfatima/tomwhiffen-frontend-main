import { baseApi } from "../../api/baseApi";

const storyPreviewEditApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    editPreviewStory: builder.mutation({
      query: ({ id, text }) => ({
        url: `/story/update/${id}`,
        method: "PATCH",
        body: { text },
      }),
    }),
  }),
});

export const { useEditPreviewStoryMutation } = storyPreviewEditApi;
