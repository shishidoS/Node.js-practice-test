import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

export default function Tweet(props) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Math.floor(0));

  const handleLikeClick = () => {
    setLiked(!liked);
    setLikeCount(prevCount => liked ? prevCount - 1 : prevCount + 1);
  };

  return (
    <div className="tweet twee">
      <div className="icon-container">{props.icon}</div>
      <div className="body-container">
        <div className="status-display">
          <span className="display-name">{props.displayName}</span>
          <span className="account-name">@{props.accountName}</span>
        </div>
        <div className="content">{props.content}</div>
        <div className="tweet-actions">
          <button 
            className={`like-button ${liked ? 'liked' : ''}`}
            onClick={handleLikeClick}
          >
            <span className="like-icon">{liked ? '❤️' : '♡'}</span>
            <span className="like-count">{likeCount}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

