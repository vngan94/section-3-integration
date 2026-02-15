import React from "react";
import PostItem from "./PostItem";

function PostList({ posts }) {
  if (posts.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <p className="mb-0">No posts available.</p>
      </div>
    );
  }

  return (
    <div className="list-group list-group-flush">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;
