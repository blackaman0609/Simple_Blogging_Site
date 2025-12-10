// src/App.jsx
import { useEffect, useState } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import BlogForm from "./components/BlogForm.jsx";
import BlogList from "./components/BlogList.jsx";
import BlogDetail from "./components/BlogDetail.jsx";
import "./App.css";

function App() {
  // Load from localStorage once
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("blogPosts");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever posts change
  useEffect(() => {
    localStorage.setItem("blogPosts", JSON.stringify(posts));
  }, [posts]);

  // CREATE
  const addPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]); // newest first
  };

  // UPDATE
  const updatePost = (updatedPost) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === updatedPost.id ? updatedPost : p))
    );
  };

  // DELETE
  const deletePost = (id) => {
    if (confirm("Are you sure you want to delete this post?")) {
      setPosts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">MyBlog 📝</div>
        <nav className="nav-links">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/create" className="nav-link nav-button">
            + New Post
          </NavLink>
        </nav>
      </header>

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<BlogList posts={posts} onDelete={deletePost} />}
          />
          <Route
            path="/create"
            element={<BlogForm onSave={addPost} />}
          />
          <Route
            path="/edit/:id"
            element={<BlogForm posts={posts} onSave={updatePost} />}
          />
          <Route
            path="/post/:id"
            element={<BlogDetail posts={posts} />}
          />
        </Routes>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} MyBlog. Built with React.</p>
      </footer>
    </div>
  );
}

export default App;
