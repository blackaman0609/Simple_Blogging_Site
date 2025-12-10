// src/components/BlogList.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

function BlogList({ posts, onDelete }) {
  const [search, setSearch] = useState("");

  const filteredPosts = posts.filter((post) => {
    const term = search.toLowerCase();
    return (
      post.title.toLowerCase().includes(term) ||
      post.author.toLowerCase().includes(term)
    );
  });

  return (
    <div className="page-container">
      <div className="list-header">
        <h2>Latest Posts</h2>
        <input
          className="search-input"
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filteredPosts.length === 0 ? (
        <p className="empty-text">
          No posts yet. Click <strong>+ New Post</strong> to create one!
        </p>
      ) : (
        <div className="blog-grid">
          {filteredPosts.map((post) => {
            const snippet =
              post.content.length > 100
                ? post.content.slice(0, 100) + "..."
                : post.content;

            const date = post.createdAt
              ? new Date(post.createdAt).toLocaleString()
              : "";

            return (
              <article className="card blog-card" key={post.id}>
                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-meta">
                  By <span>{post.author}</span>
                  {date && <span> • {date}</span>}
                </p>
                <p className="blog-snippet">{snippet}</p>

                <div className="card-actions">
                  <Link to={`/post/${post.id}`} className="btn-link">
                    Read More
                  </Link>
                  <Link to={`/edit/${post.id}`} className="btn-secondary small">
                    Edit
                  </Link>
                  <button
                    className="btn-danger small"
                    onClick={() => onDelete(post.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default BlogList;
