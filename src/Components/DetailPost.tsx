import React from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

interface DetailPostProps {
  posts: Post[];
}

const DetailPost: React.FC<DetailPostProps> = ({ posts }) => {
  return (
    <div>
      <h1>Danh sách bài viết</h1>
      {posts.map((post) => (
        <div key={post.id}>
          <p>Id: {post.id}</p>
          <p>Title: {post.title}</p>
          <p>Content: {post.content}</p>
          <p>Author: {post.author}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default DetailPost;