import React, { useContext, useEffect, useState } from 'react'
import PostCard from '../PostCard/PostCard'
import axios from 'axios'
import { AuthContext } from '../Context/Auth.context'

import PostCardskeleton from '../Skeleton/PostCardskeleton'


export default function Feed({ posts, isLoading }) {
 
//////////////////////////comment ///////////////////////////
  //  const {token}=useContext(AuthContext)
  //  const [posts,setposts]=useState(null)
  // async function getAllposts() {
  // try {
  //   const options={
  //     url:"https://linked-posts.routemisr.com/posts?limit=50&page=115",
  //     method:"Get",
  //     headers:{
  //       token
  //     }
  //   }
  //   const {data}= await axios.request(options)
  //   console.log(data)
  //   setposts(data.posts.reverse())
  // } catch (error) {
  //    console.log()
  // }
  
  
  // }
  // useEffect(()=>{
  //   getAllposts()
  // },[])
  //////////////////////////////////////////////////////////
   return (
    <section className="py-10 px-5">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-2xl font-semibold text-gray-600 mb-4">
          Latest Post
        </h2>

        {isLoading ? (
          <div className="space-y-5">
            {[...Array(5)].map((_, i) => (
              <PostCardskeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {posts?.map(post => (
              <PostCard
                key={post._id}
                postInfo={post}
                commentslimit={1}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
