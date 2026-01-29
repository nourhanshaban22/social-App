
import { useContext } from "react"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import { AuthContext } from "../Context/Auth.context"

export default function UsePosts() {
  const { token } = useContext(AuthContext)

  const fetchPosts = async () => {
    const { data } = await axios.get(
      "https://linked-posts.routemisr.com/posts?limit=50&page=119",
      {
        headers: { token }
      }
    )
    return data.posts.reverse()
  }

  const {
    data: posts,
    isLoading,
    isError,
    refetch
  } = useQuery({
    queryKey: ["posts"],  
    queryFn: fetchPosts,
    staleTime: 1000 * 60 * 4 
  })

  return { posts, isLoading, isError, refetch }
}
