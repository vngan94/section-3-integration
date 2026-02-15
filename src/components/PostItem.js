import React from "react";
import "../styles/PostItem.css";

function PostItem({ post }) {
  const isLongTitle = post.title.length > 30;

  return (
    <div
      className={`list-group-item ${isLongTitle ? "post-item-highlight" : ""}`}
    >
      <div className="d-flex w-100 justify-content-between align-items-start">
        <div className="flex-grow-1">
          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="badge bg-primary">#{post.id}</span>
            <span className="badge bg-secondary">User {post.userId}</span>
            {isLongTitle && (
              <span className="badge bg-warning text-dark">Long Title</span>
            )}
          </div>
          <h5 className="mb-2">{post.title}</h5>
          <p className="mb-0 text-muted">{post.body}</p>
        </div>
      </div>
    </div>
  );
}

export default PostItem;
