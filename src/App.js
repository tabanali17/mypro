import React, { useState } from "react";
import Login from "./Login";
import SalCal from "./Salcal";
import Users from "./api";
import Counter from "./Counter"; 

function App() {
  const [userEmail, setUserEmail] = useState(null);

  // Blog Form States
  const [title, setTitle] = useState("viral");
  const [blog, setBlog] = useState("");
  const [author, setAuthor] = useState("james");

  const handleLoginSuccess = (email) => {
    console.log("Login Successful! User Email:", email);
    setUserEmail(email);
    alert(`Successfully logged in as: ${email}`);
  };

  const handleBlogSubmit = (event) => {
    event.preventDefault();

    const blogData = {
      title,
      blog,
      author,
    };

    console.log("Submitted Blog Data:", blogData);
  };

  const handleLogout = () => {
    setUserEmail(null);
  };

  return (
    <div className="App" style={{ padding: "20px" }}>
      {!userEmail ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <>
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h2>Welcome, {userEmail}</h2>

            <button onClick={handleLogout}>Logout</button>
          </div>

          <hr />

          {/* Blog Form */}
          <section>
            <h2>Create Blog</h2>

            <form onSubmit={handleBlogSubmit}>
              <label>Title</label>
              <br />
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <br />
              <br />

              <label>Blog</label>
              <br />
              <input
                type="text"
                value={blog}
                onChange={(e) => setBlog(e.target.value)}
                required
              />

              <br />
              <br />

              <label>Author</label>
              <br />
              <select
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              >
                <option value="james">James</option>
                <option value="john">John</option>
                <option value="vancy">Vancy</option>
              </select>

              <br />
              <br />

              <button type="submit">Submit Blog</button>
            </form>

            <div
              style={{
                marginTop: "20px",
                background: "#eee",
                padding: "15px",
              }}
            >
              <h3>Live Preview</h3>

              <p>
                <b>Title:</b> {title}
              </p>

              <p>
                <b>Blog:</b> {blog}
              </p>

              <p>
                <b>Author:</b> {author}
              </p>
            </div>
          </section>

          <hr />

          {/* Salary Calculator */}
          <section>
            <h2>Salary Calculator</h2>
            <SalCal userEmail={userEmail} />
          </section>

          <hr />

          {/* Users API */}
          <section>
            <h2>Users API Data</h2>
            <Users />
          </section>

          <hr />

          {/* Counter Component */}
          <section>
            <h2>Shopping Counter</h2>
            <Counter />
          </section>
        </>
      )}
    </div>
  );
}

export default App;
