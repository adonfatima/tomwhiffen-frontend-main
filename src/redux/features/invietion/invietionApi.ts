import { baseApi } from "../../api/baseApi";

const invietionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    inviteUser: builder.mutation({
      query: (body) => ({
        url: "/user/inviteUser",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useInviteUserMutation,
  // useGetSingleMemoryCatagoryForDetailesPageFromAiQuery,
} = invietionApi;
