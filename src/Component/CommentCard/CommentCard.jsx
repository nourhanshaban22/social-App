import React, { useContext, useState } from "react";
import userimg from "../../assets/imags/user.png";
import { AuthContext } from "../Context/Auth.context";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPen, faTrash } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";

export default function CommentCard({ commentinfo, refreshPosts }) {
  const { userData, token } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(commentinfo.content);
  

  const commentCreatorPhoto = commentinfo.commentCreator.photo.includes(
    "undefined"
  )
    ? userimg
    : commentinfo.commentCreator.photo;

  //////////////////////////////////////////////////////////////////////////////////////
  async function updateComment() {
    try {
      await axios.put(
        `https://linked-posts.routemisr.com/comments/${commentinfo._id}`,
        { content: text },
        { headers: { token } }
      );
      setIsEditing(false);
      refreshPosts(); 
    } catch (err) {
      console.log(err);
    }
  }

  ////////////////////////////////////////////////////////////////////////////////////////
  async function deleteComment() {
    try {
      await axios.delete(
        `https://linked-posts.routemisr.com/comments/${commentinfo._id}`,
        { headers: { token } }
      );
      refreshPosts(); 
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div className="comment-card flex items-start space-y-2">
      <img
        src={commentCreatorPhoto}
        alt=""
        className="size-10 rounded-full mb-5 mr-1"
      />
      <div className="comment-body grow">
        <div className="comment bg-gray-100 shadow-lg rounded-lg p-4 relative">
          <h4 className="font-semibold">{commentinfo.commentCreator.name}</h4>

        
          {isEditing ? (
            <div className="flex gap-2 mt-2">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="border px-2 py-1 rounded-md grow"
              />
              <button
                onClick={updateComment}
                className="text-blue-500 font-semibold"
              >
                Save
              </button>
            </div>
          ) : (
            <p className="text-gray-600 mt-1">{commentinfo.content}</p>
          )}


        </div>

        <div className="flex items-center text-gray-500 gap-2 mt-2 ml-1 mb-2 text-sm">
          <span>{new Date(commentinfo.createdAt).toLocaleString()}</span>
          <button className="cursor-pointer">Like</button>
          <button className="cursor-pointer">Reply</button>
        </div>
      </div>
    </div>
  );
}