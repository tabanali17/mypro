import React, { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import AddMovie from "./AddMovie";

// ======================================================
// HOLLYWOOD IMAGES
// ======================================================

import avengersImg from "./assets/images/Avengers.jpg";
import batmanImg from "./assets/images/Batman.jpg";
import ironManImg from "./assets/images/IronMan.jpg";
import fastFuriousImg from "./assets/images/Fast and Furious 7.jpg";
import jurassicImg from "./assets/images/jurassic.jpg";
import minionsImg from "./assets/images/minions.jpg";
import spiderManImg from "./assets/images/SpiderMan.jpg";

// ======================================================
// BOLLYWOOD IMAGES
// ======================================================

import pathanImg from "./assets/images/Pathan (2).jpg";
import animalImg from "./assets/images/Animal.jpg";
import jawanImg from "./assets/images/Jawan.jpg";

// ======================================================
// LOLLYWOOD IMAGES
// ======================================================

import maulaJattImg from "./assets/images/MaulaJatt.jpg";
import parwaazImg from "./assets/images/Parwaaz.jpg";

// ======================================================
// MOCK API
// ======================================================

const API_URL =
  "https://6a76ef4b63e9caf860c32f3f.mockapi.io/Movies";

// ======================================================
// INITIAL MOVIES
// ======================================================

const initialMovies = [
  // HOLLYWOOD

  {
    id: "hollywood-1",
    moviename: "Avengers",
    title: "Avengers",
    imagesrc: avengersImg,
    links: "#",
    category: "Hollywood",
  },

  {
    id: "hollywood-2",
    moviename: "Batman",
    title: "The Dark Knight",
    imagesrc: batmanImg,
    links: "#",
    category: "Hollywood",
  },

  {
    id: "hollywood-3",
    moviename: "Iron Man",
    title: "Iron Man",
    imagesrc: ironManImg,
    links: "#",
    category: "Hollywood",
  },

  {
    id: "hollywood-4",
    moviename: "Fast and Furious 7",
    title: "Fast and Furious 7",
    imagesrc: fastFuriousImg,
    links: "#",
    category: "Hollywood",
  },

  {
    id: "hollywood-5",
    moviename: "Jurassic World",
    title: "Jurassic World",
    imagesrc: jurassicImg,
    links: "#",
    category: "Hollywood",
  },

  {
    id: "hollywood-6",
    moviename: "Minions",
    title: "Minions",
    imagesrc: minionsImg,
    links: "#",
    category: "Hollywood",
  },

  {
    id: "hollywood-7",
    moviename: "Spider-Man",
    title: "Spider-Man",
    imagesrc: spiderManImg,
    links: "#",
    category: "Hollywood",
  },

  // BOLLYWOOD

  {
    id: "bollywood-1",
    moviename: "Pathaan",
    title: "Pathaan",
    imagesrc: pathanImg,
    links: "#",
    category: "Bollywood",
  },

  {
    id: "bollywood-2",
    moviename: "Animal",
    title: "Animal",
    imagesrc: animalImg,
    links: "#",
    category: "Bollywood",
  },

  {
    id: "bollywood-3",
    moviename: "Jawan",
    title: "Jawan",
    imagesrc: jawanImg,
    links: "#",
    category: "Bollywood",
  },

  // LOLLYWOOD

  {
    id: "lollywood-1",
    moviename: "The Legend of Maula Jatt",
    title: "The Legend of Maula Jatt",
    imagesrc: maulaJattImg,
    links: "#",
    category: "Lollywood",
  },

  {
    id: "lollywood-2",
    moviename: "Parwaaz",
    title: "Parwaaz",
    imagesrc: parwaazImg,
    links: "#",
    category: "Lollywood",
  },
];

// ======================================================
// NAVBAR
// ======================================================

function MyNavbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black sticky-top">

      <div className="container-fluid px-4">

        <Link
          to="/"
          className="navbar-brand text-danger fw-bold fs-3"
        >
          NETFLIX
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarContent"
        >

          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/hollywood" className="nav-link">
                Hollywood
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/bollywood" className="nav-link">
                Bollywood
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/lollywood" className="nav-link">
                Lollywood
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/add-movie" className="nav-link">
                Add Movie
              </Link>
            </li>

          </ul>

          <button
            className="btn btn-danger px-4"
            onClick={() => alert("Sign In button clicked")}
          >
            Sign In
          </button>

        </div>

      </div>

    </nav>
  );
}

// ======================================================
// MOVIE CARD
// ======================================================

function MovieCard({ movie }) {
  return (
    <div className="col-xl-3 col-lg-4 col-md-4 col-sm-6 mb-4">

      <div className="card movie-card bg-dark text-white h-100 border-0">

        <img
          src={movie.imagesrc}
          className="card-img-top"
          alt={movie.moviename}
          style={{
            height: "330px",
            objectFit: "cover",
          }}
        />

        <div className="card-body d-flex flex-column">

          <h5 className="card-title fw-bold">
            {movie.moviename}
          </h5>

          <p className="card-text text-secondary">
            {movie.title}
          </p>

          <a
            href={movie.links || "#"}
            target="_blank"
            rel="noreferrer"
            className="btn btn-danger mt-auto"
          >
            Watch Now
          </a>

        </div>

      </div>

    </div>
  );
}

// ======================================================
// MOVIE SECTION
// ======================================================

function MovieSection({ title, movies }) {
  return (
    <section className="container-fluid px-4 py-5">

      <h2 className="text-white fw-bold mb-4">
        {title}
      </h2>

      <div className="row">

        {movies.length > 0 ? (

          movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
            />
          ))

        ) : (

          <div className="col-12">
            <p className="text-secondary">
              No movies available.
            </p>
          </div>

        )}

      </div>

    </section>
  );
}

// ======================================================
// HERO
// ======================================================

function Hero() {
  return (
    <div className="hero-section">

      <div className="hero-content">

        <h1>Unlimited Movies</h1>

        <p>
          Watch Hollywood, Bollywood and Lollywood
          movies all in one place.
        </p>

        <Link
          to="/add-movie"
          className="btn btn-danger btn-lg px-4"
        >
          Add Your Movie
        </Link>

      </div>

    </div>
  );
}

// ======================================================
// HOME
// ======================================================

function Home({ movies }) {

  const hollywoodMovies = movies.filter(
    (movie) => movie.category === "Hollywood"
  );

  const bollywoodMovies = movies.filter(
    (movie) => movie.category === "Bollywood"
  );

  const lollywoodMovies = movies.filter(
    (movie) => movie.category === "Lollywood"
  );

  return (
    <>
      <Hero />

      <MovieSection
        title="Hollywood"
        movies={hollywoodMovies}
      />

      <MovieSection
        title="Bollywood"
        movies={bollywoodMovies}
      />

      <MovieSection
        title="Lollywood"
        movies={lollywoodMovies}
      />
    </>
  );
}

// ======================================================
// HOLLYWOOD
// ======================================================

function Hollywood({ movies }) {

  const hollywoodMovies = movies.filter(
    (movie) => movie.category === "Hollywood"
  );

  return (
    <MovieSection
      title="Hollywood Movies"
      movies={hollywoodMovies}
    />
  );
}

// ======================================================
// BOLLYWOOD
// ======================================================

function Bollywood({ movies }) {

  const bollywoodMovies = movies.filter(
    (movie) => movie.category === "Bollywood"
  );

  return (
    <MovieSection
      title="Bollywood Movies"
      movies={bollywoodMovies}
    />
  );
}

// ======================================================
// LOLLYWOOD
// ======================================================

function Lollywood({ movies }) {

  const lollywoodMovies = movies.filter(
    (movie) => movie.category === "Lollywood"
  );

  return (
    <MovieSection
      title="Lollywood Movies"
      movies={lollywoodMovies}
    />
  );
}

// ======================================================
// APP
// ======================================================

function App() {

  const [movies, setMovies] = useState(initialMovies);

  // ====================================================
  // GET MOVIES FROM MOCKAPI
  // ====================================================

  useEffect(() => {

    const fetchMovies = async () => {

      try {

        console.log("Getting movies from MockAPI...");

        const response = await fetch(API_URL);

        console.log(
          "MockAPI Status:",
          response.status
        );

        if (!response.ok) {
          throw new Error(
            `MockAPI Error: ${response.status}`
          );
        }

        const apiMovies = await response.json();

        console.log(
          "Movies from MockAPI:",
          apiMovies
        );

        if (apiMovies.length > 0) {

          const formattedMovies =
            apiMovies.map((movie) => ({
              ...movie,
              category:
                movie.category || "Hollywood",
            }));

          setMovies([
            ...initialMovies,
            ...formattedMovies,
          ]);

        }

      } catch (error) {

        console.error(
          "MockAPI movies load error:",
          error
        );

      }

    };

    fetchMovies();

  }, []);

  // ====================================================
  // ADD MOVIE TO MOCKAPI
  // ====================================================

  const handleAddMovie = async (movieData) => {

    try {

      console.log(
        "Movie data being sent:",
        movieData
      );

      const response = await fetch(
        API_URL,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            moviename: movieData.moviename,
            title: movieData.title,
            imagesrc: movieData.imagesrc,
            links: movieData.links,
            category:
              movieData.category || "Hollywood",
          }),
        }
      );

      console.log(
        "POST Status:",
        response.status
      );

      if (!response.ok) {
        throw new Error(
          `Movie Add Failed: ${response.status}`
        );
      }

      const addedMovie =
        await response.json();

      console.log(
        "Movie Added Successfully:",
        addedMovie
      );

      // New movie ko cards mein add karo

      setMovies((previousMovies) => [
        ...previousMovies,
        {
          ...addedMovie,
          category:
            addedMovie.category ||
            "Hollywood",
        },
      ]);

      // Success alert

      alert("Movie Added Successfully!");

      return true;

    } catch (error) {

      console.error(
        "Movie Add Error:",
        error
      );

      alert(
        "Movie add nahi hui! Console check karein."
      );

      return false;
    }
  };

  // ====================================================
  // UI
  // ====================================================

  return (
    <div className="app">

      <MyNavbar />

      <Routes>

        <Route
          path="/"
          element={
            <Home movies={movies} />
          }
        />

        <Route
          path="/hollywood"
          element={
            <Hollywood
              movies={movies}
            />
          }
        />

        <Route
          path="/bollywood"
          element={
            <Bollywood
              movies={movies}
            />
          }
        />

        <Route
          path="/lollywood"
          element={
            <Lollywood
              movies={movies}
            />
          }
        />

        <Route
          path="/add-movie"
          element={
            <AddMovie
              onAddMovie={handleAddMovie}
            />
          }
        />

      </Routes>

      <footer className="bg-black text-white text-center py-4 mt-5">

        <p className="mb-0">
          © 2026 Netflix Movie Website
        </p>

      </footer>

    </div>
  );
}

export default App;
