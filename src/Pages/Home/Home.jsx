import Feed from "../../Component/Feed/Feed"
import UsePosts from "../../Component/Hooks/UsePosts"
import Navbar from "../../Component/Navbar/Navbar"
import PostUpload from "../../Component/PostUpload/PostUpload"
import LeftSidebar from "../../Component/LeftSidebar/LeftSidebar"
import RightSidebar from "../../Component/RightSidebar/RightSidebar"

export default function Home() {
  // هستخدم الهوك ده هنا بس وابعته من هنا للعايزه علي انه بروبس علشان لو روحت عملت الهوك في كل مكان هو كده بيعملة 
  //  من الاول وجديد ومش هيجيب كل حاجه ضفتها في لحظتها
  // وحطيتها هنا علشان هو اب مشترك بين الاتنين اللي عايزين الهوك هما Feed / PostUpload 
  // const { posts, getAllposts } = UsePosts()
   const { posts, isLoading, refetch } = UsePosts()

  return <>
    <Navbar />
    <div className="flex bg-gray-100 min-h-screen">
 
      <LeftSidebar />

     
      <main className="flex-1 max-w-2xl mx-auto p-6">

          <PostUpload refetchPosts={refetch} />
          <Feed posts={posts} isLoading={isLoading} />
      </main>

      <RightSidebar />
    </div>
  </>
}
