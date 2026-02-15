const API_BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * Fetch first 10 posts from JSONPlaceholder API
 */
export const fetchPosts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts?_limit=10`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
};
