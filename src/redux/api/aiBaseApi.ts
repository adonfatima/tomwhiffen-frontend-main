import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../store";

export const aiBaseApi = createApi({
  reducerPath: "aiBaseApi",
  baseQuery: fetchBaseQuery({
    // baseUrl: "https://tom-storytelling.onrender.com",
    // baseUrl: "http://16.171.1.219:8000/ai",
    baseUrl: "https://ai.narratusstories.com/ai",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth?.accessToken;
      if (token) {
        // headers.set("Authorization", `Bearer ${token}`);
        headers.set("Authorization", token);
      }
      return headers;
    },
  }),
  endpoints: () => ({}), // will inject later
});
