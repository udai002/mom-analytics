import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const jsonPlaceholderApi= createApi({
    reducerPath:"jsonPlaceholder" , 
    baseQuery:fetchBaseQuery({
        baseUrl:"http://192.168.1.28:3002/"
    }) , 
    endpoints:(builder)=>({
        getPosts: builder.query({query:(id)=>`/api/med/${id}`}), 
        createPosts:builder.mutation({
            query:(newPost)=>({
                url:"/posts" ,
                method:"POST" , 
                body:newPost
            })  
        }) ,
    })
})

export const {useGetPostsQuery , useCreatePostsMutations} = jsonPlaceholderApi