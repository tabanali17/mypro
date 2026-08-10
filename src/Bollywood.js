import React from "react";
import MovieCard from "./MovieCard";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Bollywood() {

  const movies = [
    {
      id: 1,
      image:
        "https://image.tmdb.org/t/p/original/jNBYmM9ZJqQ5mX4kXc7jX5m5Y1.jpg",
      name: "Jawan",
      title: "Jawan",
      description:
        "An action-packed Bollywood movie featuring an unforgettable journey.",
      link: "#",
    },

    {
      id: 2,
      image:
        "https://image.tmdb.org/t/p/original/8p3mhjyLjHKtaAv8tFKfvEBzX5f.jpg",
      name: "Pathaan",
      title: "Pathaan",
      description:
        "An Indian spy returns from exile to take on a dangerous mission.",
      link: "#",
    },

    {
      id: 3,
      image:
        "https://image.tmdb.org/t/p/original/9f3q5Y1m3m6cY6fJ6q5W0b2V2W0.jpg",
      name: "Animal",
      title: "Animal",
      description:
        "A powerful story of family, loyalty, ambition and revenge.",
      link: "#",
    },
  ];

  return (
    <section className="movie-section">

      <div className="container-fluid">

        <h2 className="section-title">
          Bollywood Movies
        </h2>

        <Row>
          {movies.map((movie) => (
            <Col
              key={movie.id}
              lg={3}
              md={4}
              sm={6}
              xs={12}
              className="mb-4"
            >
              <MovieCard {...movie} />
            </Col>
          ))}
        </Row>

      </div>

    </section>
  );
}

export default Bollywood;