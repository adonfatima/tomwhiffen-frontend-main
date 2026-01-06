import { baseApi } from "../../api/baseApi";

const detailesPageComment = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    //  NEW: Get Question From Memory Map
    getDetailsPageCommentBYId: builder.query({
      query: ({ id }) => ({
        url: `/comments/${id}`,
        method: "GET",
      }),
    }),
    skipCommentDetailsPage: builder.mutation({
      query: (id) => ({
        url: `comments/skip/${id}`,
        method: "PATCH",
      }),
    }),
    // Add Reply to a Comment
    addReplyToComment: builder.mutation({
      query: ({ commentId, userId, text }) => ({
        url: `comments/replay_comment`,
        method: "POST",
        body: {
          commentId,
          userId,
          text,
        },
      }),
    }),
  }),
});

export const {
  useGetDetailsPageCommentBYIdQuery,
  useSkipCommentDetailsPageMutation,
  useAddReplyToCommentMutation,
} = detailesPageComment;
