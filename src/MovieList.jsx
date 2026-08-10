import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

// Local Images
import ActorInLaw from "./assets/images/ActorInLaw.jpg";
import Animal from "./assets/images/Animal.jpg";
import Avengers from "./assets/images/Avengers.jpg";
import Batman from "./assets/images/Batman.jpg";
import FastFurious from "./assets/images/Fast and Furious 7.jpg";
import IronMan from "./assets/images/IronMan.jpg";
import Jawan from "./assets/images/Jawan.jpg";
import Jurassic from "./assets/images/jurassic.jpg";
import MaulaJatt from "./assets/images/MaulaJatt.jpg";
import Minions from "./assets/images/minions.jpg";
import Parwaaz from "./assets/images/Parwaaz.jpg";
import Pathan from "./assets/images/Pathan (2).jpg";
import SpiderMan from "./assets/images/SpiderMan.jpg";

function MovieList() {
  const [movies, setMovies] = useState([]);

  // MockAPI se movies fetch
  useEffect(() => {
    fetch("https://6a709a0055c0ce38c32688d2.mockapi.io/Movies")
      .then((response) => response.json())
      .then((data) => {
        console.log("🎬 Movies fetched from MockAPI:");
        console.log(data);

        setMovies(data);
      })
      .catch((error) => {
        console.log("❌ Error fetching movies:", error);
      });
  }, []);

  // Hollywood Movies
  const hollywood = [
    {
      id: "h1",
      title: "Avengers",
      image: Avengers,
    },
    {
      id: "h2",
      title: "Batman",
      image: Batman,
    },
    {
      id: "h3",
      title: "Iron Man",
      image: IronMan,
    },
    {
      id: "h4",
      title: "Spider-Man",
      image: SpiderMan,
    },
    {
      id: "h5",
      title: "Jurassic World",
      image: Jurassic,
    },
    {
      id: "h6",
      title: "Fast & Furious 7",
      image: FastFurious,
    },
    {
      id: "h7",
      title: "Minions",
      image: Minions,
    },
  ];

  // Bollywood Movies
  const bollywood = [
    {
      id: "b1",
      title: "Jawan",
      image: Jawan,
    },
    {
      id: "b2",
      title: "Pathaan",
      image: Pathan,
    },
    {
      id: "b3",
      title: "Animal",
      image: Animal,
    },
  ];

  // Lollywood Movies
  const lollywood = [
    {
      id: "l1",
      title: "The Legend of Maula Jatt",
      image: MaulaJatt,
    },
    {
      id: "l2",
      title: "Actor in Law",
      image: ActorInLaw,
    },
    {
      id: "l3",
      title: "Parwaaz Hai Junoon",
      image: Parwaaz,
    },
  ];

  // Movie Cards
  const MovieCards = ({ data }) => {
    return (
      <Row className="g-4">
        {data.map((movie) => (
          <Col
            key={movie.id}
            xs={6}
            sm={4}
            md={3}
            lg={3}
            xl={3}
          >
            <Card className="movie-card">
              <div className="movie-image-wrapper">
                <Card.Img
                  variant="top"
                  src={movie.image}
                  alt={movie.title}
                  className="movie-image"
                />

                <div className="movie-overlay">
                  <button className="btn btn-danger">
                    ▶ Watch Now
                  </button>
                </div>
              </div>

              <Card.Body>
                <Card.Title>{movie.title}</Card.Title>

                <button className="btn btn-outline-light btn-sm">
                  More Info
                </button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    );
  };

  return (
    <>
      {/* MOVIES MAIN AREA */}
      <div id="movies">

        {/* Hollywood */}
        <section
          id="hollywood"
          className="movie-section"
        >
          <div className="section-heading">
            <h2>Hollywood Movies</h2>
            <span>Explore Hollywood</span>
          </div>

          <MovieCards data={hollywood} />
        </section>

        {/* Bollywood */}
        <section
          id="bollywood"
          className="movie-section"
        >
          <div className="section-heading">
            <h2>Bollywood Movies</h2>
            <span>Popular Bollywood</span>
          </div>

          <MovieCards data={bollywood} />
        </section>

        {/* Lollywood */}
        <section
          id="lollywood"
          className="movie-section"
        >
          <div className="section-heading">
            <h2>Lollywood Movies</h2>
            <span>Pakistani Movies</span>
          </div>

          <MovieCards data={lollywood} />
        </section>

        {/* MOCK API MOVIES */}
        <section
          id="my-movies"
          className="movie-section"
        >
          <div className="section-heading">
            <h2>My Movies</h2>
            <span>Movies from MockAPI</span>
          </div>

          {movies.length === 0 ? (
            <p className="empty-message">
              No movies added yet.
            </p>
          ) : (
            <Row className="g-4">
              {movies.map((movie) => {
                const image =
                  movie.Imagesrc ||
                  movie.imagesrc ||
                  movie.image ||
                  movie.poster;

                const title =
                  movie.MovieName ||
                  movie.moviename ||
                  movie.title ||
                  "Unknown Movie";

                return (
                  <Col
                    key={movie.id}
                    xs={6}
                    sm={4}
                    md={3}
                    lg={3}
                  >
                    <Card className="movie-card">
                      <div className="movie-image-wrapper">
                        <Card.Img
                          variant="top"
                          src={image}
                          alt={title}
                          className="movie-image"
                        />

                        <div className="movie-overlay">
                          <button className="btn btn-danger">
                            ▶ Watch Now
                          </button>
                        </div>
                      </div>

                      <Card.Body>
                        <Card.Title>
                          {title}
                        </Card.Title>

                        <button className="btn btn-outline-light btn-sm">
                          More Info
                        </button>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          )}
        </section>
      </div>
    </>
  );
}

export default MovieList;