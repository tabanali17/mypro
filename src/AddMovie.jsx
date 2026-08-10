import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL =
  "https://6a709a0055c0ce38c32688d2.mockapi.io/Movies";

function AddMovie({ onMovieAdded }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    moviename: "",
    title: "",
    imagesrc: "",
    links: "",
    category: "Hollywood",
  });

  const [loading, setLoading] = useState(false);

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // ================= SUBMIT FORM =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    // Console mein form ka data
    console.log("Movie data before sending:", formData);

    try {
      // ================= POST TO MOCKAPI =================

      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(formData),
      });

      // Check response
      if (!response.ok) {
        throw new Error(
          `Movie could not be added. Status: ${response.status}`
        );
      }

      // MockAPI response
      const data = await response.json();

      // Console mein MockAPI ka data
      console.log("Movie added to MockAPI:", data);

      // Complete response
      console.log("Complete movie data:", {
        id: data.id,
        moviename: data.moviename,
        title: data.title,
        imagesrc: data.imagesrc,
        links: data.links,
        category: data.category,
      });

      // ================= APP.JS KO DATA SEND =================

      if (onMovieAdded) {
        onMovieAdded(data);
      }

      // ================= SUCCESS ALERT =================

      alert("Movie added successfully!");

      // ================= FORM RESET =================

      setFormData({
        moviename: "",
        title: "",
        imagesrc: "",
        links: "",
        category: "Hollywood",
      });

      // ================= REDIRECT =================

      if (data.category === "Hollywood") {
        navigate("/hollywood");
      } else if (data.category === "Bollywood") {
        navigate("/bollywood");
      } else if (data.category === "Lollywood") {
        navigate("/lollywood");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Add Movie Error:", error);

      alert(
        "Movie add nahi hui. Console check karo."
      );
    } finally {
      setLoading(false);
    }
  };

  // ================= FORM =================

  return (
    <section className="add-movie-section">

      <div className="add-movie-container">

        {/* ================= HEADING ================= */}

        <div className="add-movie-heading">
          <span></span>

          <h2>
            Add New Movie
          </h2>
        </div>

        {/* ================= FORM ================= */}

        <form onSubmit={handleSubmit}>

          {/* Movie Name */}

          <div className="form-group">

            <label>
              Movie Name
            </label>

            <input
              type="text"
              name="moviename"
              value={formData.moviename}
              onChange={handleChange}
              placeholder="Enter movie name"
              required
            />

          </div>

          {/* Movie Title */}

          <div className="form-group">

            <label>
              Movie Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter movie title"
              required
            />

          </div>

          {/* Poster Image URL */}

          <div className="form-group">

            <label>
              Poster Image URL
            </label>

            <input
              type="url"
              name="imagesrc"
              value={formData.imagesrc}
              onChange={handleChange}
              placeholder="https://example.com/movie.jpg"
              required
            />

          </div>

          {/* Movie Link */}

          <div className="form-group">

            <label>
              Movie Link
            </label>

            <input
              type="url"
              name="links"
              value={formData.links}
              onChange={handleChange}
              placeholder="https://example.com/movie"
            />

          </div>

          {/* Category */}

          <div className="form-group">

            <label>
              Movie Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >

              <option value="Hollywood">
                Hollywood
              </option>

              <option value="Bollywood">
                Bollywood
              </option>

              <option value="Lollywood">
                Lollywood
              </option>

            </select>

          </div>

          {/* Submit Button */}

          <button
            type="submit"
            className="submit-movie-btn"
            disabled={loading}
          >

            {loading
              ? "Adding Movie..."
              : "Add Movie"}

          </button>

        </form>

      </div>

    </section>
  );
}

export default AddMovie;