import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../Component/Context/Auth.context'
import { useParams } from 'react-router'
import axios from 'axios'
import PostCard from '../../Component/PostCard/PostCard'
import PostCardskeleton from '../../Component/Skeleton/PostCardskeleton'

export default function PostDetails() {
  const {id}=useParams()
  const [postdetails,setpostdetails]=useState(null)
  const {token}=useContext(AuthContext)
  async function getpostdetails() {
   try {
    const options={
      url:`https://linked-posts.routemisr.com/posts/${id}`,
      method:"Get",
      headers:{
        token
      }
    }
    const {data}= await axios.request(options)
    if(data.message == "success"){
      setpostdetails(data.post)
    }
    
   } catch (error) {
    console.log(error)
   }
    
  }

  useEffect(()=>{
    getpostdetails()
  },[])
  return <>
    <section className='py-12'>
      <div className='container max-w-3xl mx-auto'>
         {postdetails ? <PostCard postInfo={postdetails} commentslimit={20} /> : <PostCardskeleton/>}
      </div>
    </section>


  </>
}
