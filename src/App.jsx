import { useState } from "react";
import usePosts from "./hooks/usePosts";

export default function App() {
  const { posts, setPosts } = usePosts();

  // form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [platforms, setPlatforms] = useState([]);
  const [image, setImage] = useState(null);

  // platform toggle
  const togglePlatform = (platform) => {
    setPlatforms((prev) =>
      prev.includes(platform)
        ? prev.filter((p) => p !== platform)
        : [...prev, platform]
    );
  };

  // image upload
  const handleImage = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target.result);
    reader.readAsDataURL(file);
  };

  // submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !content || !date || !time) {
      alert("Fill all fields");
      return;
    }

    const scheduledFor = `${date} ${time}`;
    if (new Date(scheduledFor) < new Date()) {
      alert("Cannot schedule in the past");
      return;
    }

    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      image,
      platforms,
      scheduledFor,
    };

    setPosts((prev) => [...prev, newPost]);

    // reset
    setTitle("");
    setContent("");
    setDate("");
    setTime("");
    setPlatforms([]);
    setImage(null);
  };

  const deletePost = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div id="appContainer" className="min-h-screen">
      <div className="header">
        <h1>Social Media Scheduler</h1>
        <p>Plan and schedule your social media content in one place</p>
      </div>

      <div className="content-container">
        {/* FORM */}
        <div className="form-container">
          <h2>Create Post</h2>

          <div className="post-form">
            <h3>Create New Post</h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  className="input-field"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Content</label>
                <textarea
                  className="input-field"
                  rows="4"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Image (optional)</label>
                <div className="image-upload-container">
                  <div
                    className={`image-preview ${image ? "has-image" : ""}`}
                    style={
                      image
                        ? { backgroundImage: `url(${image})` }
                        : {}
                    }
                  ></div>

                  <div className="upload-button-container">
                    <label className="upload-button">
                      <i className="fas fa-cloud-upload-alt"></i>
                      Upload Image
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={(e) =>
                          handleImage(e.target.files[0])
                        }
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Platforms</label>
                <div className="platform-selector">
                  {["twitter", "facebook", "instagram", "linkedin"].map(
                    (p) => (
                      <button
                        key={p}
                        type="button"
                        className={`platform-button ${
                          platforms.includes(p) ? "selected" : ""
                        }`}
                        onClick={() => togglePlatform(p)}
                      >
                        <i className={`fab fa-${p}`}></i> {p}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="form-group">
                <label>Schedule Date & Time</label>
                <div className="date-time-container">
                  <input
                    type="date"
                    className="input-field"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                  <input
                    type="time"
                    className="input-field"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                  />
                </div>
              </div>

              <button className="schedule-button">Schedule Post</button>
            </form>
          </div>
        </div>

        {/* POSTS */}
        <div className="posts-container">
          <h2>Scheduled Posts</h2>

          <div className="posts-list-container">
            {posts.length === 0 && (
              <div className="empty-posts-message">
                No posts scheduled. Create your first post!
              </div>
            )}

            <div className="posts-list">
              {posts.map((post) => (
                <div key={post.id} className="post-card">
                  <div className="post-header">
                    <div className="post-title">{post.title}</div>
                    <div className="post-date">
                      {post.scheduledFor}
                    </div>
                  </div>

                  <div className="post-content">{post.content}</div>

                  {post.image && (
                    <div
                      className="post-image"
                      style={{
                        backgroundImage: `url(${post.image})`,
                      }}
                    ></div>
                  )}

                  <div className="post-platforms">
                    {post.platforms.map((p) => (
                      <span key={p} className="platform-tag">
                        {p}
                      </span>
                    ))}
                  </div>

                  <div className="post-actions">
                    <button
                      className="delete-post-button"
                      onClick={() => deletePost(post.id)}
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
