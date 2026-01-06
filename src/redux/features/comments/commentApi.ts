// src/redux/features/comments/commentApi.ts
import { baseApi } from "../../api/baseApi";

export const commentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    //  Get all comments by memoryId
    getCommentsByMemoryId: builder.query({
      query: (memoryId: string) => ({
        url: `/comments/${memoryId}`,
        method: "GET",
      }),
      providesTags: ["Comments"],
    }),

    //  Post new comment
    createComment: builder.mutation({
      query: (body) => ({
        url: `/comments/create`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Comments"],
    }),
  }),
});

export const { useGetCommentsByMemoryIdQuery, useCreateCommentMutation } =
  commentApi;
