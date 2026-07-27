import React, { useState } from "react";

function Blogs() {
  const [title, setTitle] = useState("Viral");
  const [blog, setBlog] = useState("");
  const [author, setAuthor] = useState("James");

  return (
    <div className="container py-5">
      <div
        className="card shadow-lg border-0 rounded-4 mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <div className="card-header bg-primary text-white text-center">
          <h3 className="mb-0">📝 Create a Blog</h3>
        </div>

        <div className="card-body">
          <form
            onSubmit={(event) => {
              event.preventDefault();

              const blogData = {
                title,
                blog,
                author,
              };

              console.log(blogData);
              alert("Blog Submitted Successfully!");
            }}
          >
            {/* Title */}
            <div className="mb-3">
              <label className="form-label fw-bold">Enter Title</label>
              <input
                type="text"
                className="form-control"
                required
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />
            </div>

            {/* Blog */}
            <div className="mb-3">
              <label className="form-label fw-bold">Enter Blog</label>
              <textarea
                className="form-control"
                rows="5"
                required
                value={blog}
                onChange={(event) => setBlog(event.target.value)}
              ></textarea>
            </div>

            {/* Author */}
            <div className="mb-4">
              <label className="form-label fw-bold">Select Author</label>
              <select
                className="form-select"
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
              >
                <option value="James">James</option>
                <option value="John">John</option>
                <option value="Vancy">Vancy</option>
              </select>
            </div>

            <button className="btn btn-primary w-100">
              Submit Blog
            </button>
          </form>
        </div>
      </div>

      {/* Live Preview */}
      <div
        className="card shadow mt-4 border-0 rounded-4 mx-auto"
        style={{ maxWidth: "700px" }}
      >
        <div className="card-body">
          <h4 className="text-primary">📖 Live Preview</h4>

          <hr />

          <p>
            <strong>Title:</strong> {title}
          </p>

          <p>
            <strong>Blog:</strong> {blog}
          </p>

          <p>
            <strong>Author:</strong> {author}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Blogs;