// src/components/BlogDetail.jsx
import { Link, useParams } from "react-router-dom";

function BlogDetail({ posts }) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className="page-container">
        <div className="card">
          <h2>Post not found</h2>
          <Link to="/" className="btn-link">
            ← Back to all posts
          </Link>
        </div>
      </div>
    );
  }

  const date = post.createdAt
    ? new Date(post.createdAt).toLocaleString()
    : "";

  return (
    <div className="page-container">
      <article className="card detail-card">
        <Link to="/" className="back-link">
          ← Back to all posts
        </Link>
        <h1 className="detail-title">{post.title}</h1>
        <p className="blog-meta">
          By <span>{post.author}</span>
          {date && <span> • {date}</span>}
        </p>
        <hr />
        <p className="detail-content">{post.content}</p>
      </article>
    </div>
  );
}

export default BlogDetail;
