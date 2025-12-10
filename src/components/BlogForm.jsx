// src/components/BlogForm.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function BlogForm({ onSave, posts = [] }) {
  const navigate = useNavigate();
  const { id } = useParams(); // if present -> edit mode
  const isEditMode = Boolean(id);

  const existingPost = isEditMode
    ? posts.find((p) => p.id === Number(id))
    : null;

  const [title, setTitle] = useState(existingPost?.title || "");
  const [author, setAuthor] = useState(existingPost?.author || "");
  const [content, setContent] = useState(existingPost?.content || "");

  // In case posts load later
  useEffect(() => {
    if (existingPost) {
      setTitle(existingPost.title);
      setAuthor(existingPost.author);
      setContent(existingPost.content);
    }
  }, [existingPost]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !content.trim()) {
      alert("Please fill all fields.");
      return;
    }

    if (isEditMode && existingPost) {
      onSave({
        ...existingPost,
        title: title.trim(),
        author: author.trim(),
        content: content.trim(),
      });
    } else {
      const newPost = {
        id: Date.now(), // simple id
        title: title.trim(),
        author: author.trim(),
        content: content.trim(),
        createdAt: new Date().toISOString(),
      };
      onSave(newPost);
    }

    navigate("/"); // go back to home after save
  };

  return (
    <div className="page-container">
      <div className="card form-card">
        <h2>{isEditMode ? "Edit Blog Post" : "Create New Blog Post"}</h2>
        <form onSubmit={handleSubmit} className="blog-form">
          <label>
            Title
            <input
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </label>

          <label>
            Author
            <input
              type="text"
              placeholder="Your name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </label>

          <label>
            Content
            <textarea
              rows="8"
              placeholder="Write your amazing content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </label>

          <div className="form-actions">
            <button type="button" onClick={() => navigate("/")} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {isEditMode ? "Update Post" : "Publish Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BlogForm;
