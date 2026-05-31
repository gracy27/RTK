import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://6a1baa018858a003817b235c.mockapi.io' }),
  tagTypes: ['Posts'],
  endpoints: (builder) => ({
    getPosts: builder.query({
      query: () => '/Users',
    providesTags: ['Posts'],
    }),
     getPost: builder.query({
      query: (id) => `/Users/${id}`,
      providesTags: ['Posts'],
    }),
    addPost: builder.mutation({
      query: (post) => ({
        url: '/Users',
        method: 'POST',
        body: post,
      }),
      invalidatesTags: ['Posts'],
    }),
    deletePost: builder.mutation({
      query: (id) => ({
        url: `/Users/${id}`,
        method: 'DELETE',
      }),
       invalidatesTags: ['Posts'],
    }),
     updatePost: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `/Users/${id}`,
        method: 'PUT',
        body: rest,
      }),
      invalidatesTags: ['Posts'],
    }),
  }),
})

export const {
  useGetPostsQuery,
  useGetPostQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
} = userApi

export default userApi
