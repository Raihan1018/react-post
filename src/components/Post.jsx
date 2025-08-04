import React from "react";

const Post = ({ post }) => {
  const { title, body, userId } = post;
  return (
    <div className="border m-5 p-5 rounded-md ">
      <h1 className="text-3xl text-red-400">{title}</h1>
      <h2 className="text-xl">User ID: {userId}</h2>
      <p>{body}</p>
    </div>
  );
};

export default Post;
