import React from "react";
import useLikeButton from "./useLikeButton";

const PostCard = () => {
  const { liked, count, toggleLike } = useLikeButton();

  return (
    <div
      className="card shadow-lg border-0 mx-auto mt-5"
      style={{ width: "22rem" }}
    >
      <img
        src="https://picsum.photos/400/250"
        className="card-img-top"
        alt="post"
      />

      <div className="card-body text-center">
        <h5 className="card-title">
          Instagram Post
        </h5>

        <h4>
          {liked ? "❤️" : "🤍"} {count} Likes
        </h4>

        <button
          className={
            liked
              ? "btn btn-danger"
              : "btn btn-outline-danger"
          }
          onClick={toggleLike}
        >
          {liked ? "Unlike" : "Like"}
        </button>
      </div>
    </div>
  );
};

export default PostCard;