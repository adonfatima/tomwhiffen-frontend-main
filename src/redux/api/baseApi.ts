import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { RootState } from "../store";

// Define a service using a base URL and expected endpoints
export const baseApi = createApi({
  reducerPath: "baseApi", // or just "api" if you prefer
  baseQuery: fetchBaseQuery({
    // baseUrl: "http://localhost:5000/api",
    // baseUrl: "https://narratus.onrender.com/api/v1",
    // baseUrl: "http://16.171.1.219:5000/api/v1",
    // baseUrl: "http://13.48.91.210:5000/api/v1",
    baseUrl: "https://api.narratusstories.com/api/v1",
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth?.accessToken;
      if (token) {
        // headers.set("Authorization", `Bearer ${token}`);
        headers.set("Authorization", token);
      }
      return headers;
    },
  }),
  endpoints: () => ({}),
  tagTypes: ["User", "Comments", "Memory"],
});
