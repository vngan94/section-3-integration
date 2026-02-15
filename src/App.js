import React, { useState, useEffect } from "react";
import "./styles/App.css";
import PostList from "./components/PostList";
import { fetchPosts } from "./services/postService";

function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message || "Failed to fetch posts");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">Posts from JSONPlaceholder API</h2>
                <small>Displaying first 10 posts</small>
              </div>
              <div className="card-body">
                {isLoading && (
                  <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                    <p className="mt-3 text-muted">Fetching posts...</p>
                  </div>
                )}

                {error && (
                  <div className="alert alert-danger" role="alert">
                    <strong>Error:</strong> {error}
                  </div>
                )}

                {!isLoading && !error && <PostList posts={posts} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
