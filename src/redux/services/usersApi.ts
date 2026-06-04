import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import { User } from "@/types/users";

export const usersApi = createApi({
  reducerPath: "usersApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "/",
  }),

  tagTypes: ["Users"],

  endpoints: (builder) => ({
    getUsers: builder.query<User[], void>({
      query: () => "api/users",

      providesTags: ["Users"],
    }),
  }),
});

export const { useGetUsersQuery } = usersApi;
