import { faEllipsis, faEllipsisVertical, faShare, faThumbsUp } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useState } from 'react'
import axios from 'axios'
import { AuthContext } from '../Context/Auth.context'

import { faComment, faHeart, faThumbsUp as faThumbsUpRegular } from '@fortawesome/free-regular-svg-icons'
import CommentCard from '../CommentCard/CommentCard'
import { Link } from 'react-router'


export default function PostCard({ postInfo, commentslimit = 3 }) {
  const { token } = useContext(AuthContext)
  const [showCommentInput, setShowCommentInput] = useState(false)
  const [commentText, setCommentText] = useState('')

  async function addComment() {
    if (!commentText.trim()) return

    try {
      await axios.post(
        "https://linked-posts.routemisr.com/comments",
        {
          content: commentText,
          post: postInfo._id
        },
        {
          headers: { token }
        }
      )
      setCommentText('')
      setShowCommentInput(false)
    } catch (error) {
      console.log(error)
    }
  }

  return <>
    <div className='post-card bg-white p-8 rounded-xl shadow-lg space-y-4'>
      <header className='flex justify-between items-center'>
        <div className='flex items-center gap-2 '>
          <img src={postInfo.user.photo}
            alt=''
            className='size-12 rounded-full' />
          <div className='px-2'>
            <h3 className='font-semibold'>{postInfo.user.name}</h3>
            <time dateTime={postInfo.createdAt} className='block text-sm text-gray-600 -mt-1'>
              <Link to={`/post/${postInfo.id}`}>{new Date(postInfo.createdAt).toLocaleString()}
              </Link>
            </time>
          </div>
        </div>
        <button>
          <FontAwesomeIcon icon={faEllipsisVertical} />
        </button>
      </header>

      <figure className='post-info'>
        <figcaption className='mb-4 text-gray-700'>
          {postInfo.body}
        </figcaption>
        {postInfo.image && (<div className='-mx-8'>
          <img src={postInfo.image} className='block w-full h-120 object-center object-cover ' />
        </div>)}
      </figure>
      <div className='reaction flex justify-between items-center'>
        <div className='flex items-center gap-2'>
          <div className='icons gap-2 flex items-center *:cursor-pointer *:hover:scale-110 *:transition-transform *:duration-300 *:size-7 *:rounded-full *:flex *:justify-center *:items-center'>
            <div className="icon bg-blue-400 text-white"><FontAwesomeIcon icon={faThumbsUp} /></div>
            <div className="icon bg-red-400 text-white"><FontAwesomeIcon icon={faHeart} /></div>
          </div>
          <span>120 Likes</span>
        </div>
        <span>{postInfo.comments.length}Comments</span>
      </div>
      <div className='action-btns -mx-8 flex justify-center *:py-2 *:hover:bg-gray-100 *:transition-colors *:duration-200 *:rounded-lg *:grow *:cursor-pointer text-lg text-gray-700 border-y border-gray-400/30 p-2'>
        <button>
          <FontAwesomeIcon icon={faThumbsUpRegular} />
          <span>Like</span>
        </button>
        <button onClick={() => setShowCommentInput(!showCommentInput)}>
          <FontAwesomeIcon icon={faComment} />
          <span>Comment</span>
        </button>
        <button>
          <FontAwesomeIcon icon={faShare} />
          <span>Share</span>
        </button>

      </div>

      {showCommentInput && (
  <div className="mt-3 flex gap-2 border-none outline-none">
    <input
      type="text"
      value={commentText}
      onChange={(e) => setCommentText(e.target.value)}
      placeholder="Write a comment..."
      className=" rounded-md px-3 py-1 grow  border-1 border-gray-300 outline-none "
    />
    <button
      onClick={addComment}
      className="bg-blue-500 text-white px-3 rounded-md hover:bg-blue-600 transition-colors duration-200"
    >
      Send
    </button>
  </div>
)}
      <section className='comments space-y-6 '>
        {postInfo.comments.length > 0 ? <div className="all-comment">
          {postInfo.comments.slice(0, commentslimit).map((comment) => <CommentCard key={comment._id} commentinfo={comment} />)}
        </div> : ''}
        <Link to={`/post/${postInfo.id}`} className=' text-gray-600 text-center cursor-pointer my-3 w-full shadow px-2 py-1 rounded-md '>
          Show all Comments
        </Link>
      </section>

      {/* <section className='comments '>
        <div className='space-y-6 pt-4'>
          {postInfo.comments.length > commentslimit && (
            <Link
              to={`/post/${postInfo.id}`}
              className='text-gray-600 text-center cursor-pointer my-3 w-full shadow px-2 py-1 rounded-md'
            >
              Show all Comments ({postInfo.comments.length - commentslimit})
            </Link>
          )}

        </div>
      </section> */}

    </div>
  </>
}
