import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import MovieCard from "./MovieCard";

import avengersImg from "./assets/images/Avengers.jpg";
import batmanImg from "./assets/images/Batman.jpg";
import ironManImg from "./assets/images/IronMan.jpg";
import fastImg from "./assets/images/Fast and Furious 7.jpg";
import jurassicImg from "./assets/images/jurassic.jpg";
import minionsImg from "./assets/images/minions.jpg";
import spiderManImg from "./assets/images/SpiderMan.jpg";

function Hollywood() {
  const movies = [
    {
      image: avengersImg,
      name: "Avengers",
      title: "The Avengers",
    },
    {
      image: batmanImg,
      name: "Batman",
      title: "The Dark Knight",
    },
    {
      image: ironManImg,
      name: "Iron Man",
      title: "Iron Man",
    },
    {
      image: fastImg,
      name: "Fast & Furious 7",
      title: "Fast & Furious 7",
    },
    {
      image: jurassicImg,
      name: "Jurassic",
      title: "Jurassic World",
    },
    {
      image: minionsImg,
      name: "Minions",
      title: "Minions",
    },
    {
      image: spiderManImg,
      name: "Spider-Man",
      title: "Spider-Man",
    },
  ];

  return (
    <section className="movie-section" id="hollywood">
      <Container fluid>
        <h2 className="section-title">
          Hollywood Movies
        </h2>

        <Row className="g-4">
          {movies.map((movie, index) => (
            <Col
              key={index}
              xs={12}
              sm={6}
              md={4}
              lg={3}
            >
              <MovieCard
                image={movie.image}
                name={movie.name}
                title={movie.title}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Hollywood;