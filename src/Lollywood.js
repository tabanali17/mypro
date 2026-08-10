import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import MovieCard from "./MovieCard";

import maulaJattImg from "./assets/images/MaulaJatt.jpg";
import actorInLawImg from "./assets/images/ActorInLaw.jpg";
import parwaazImg from "./assets/images/Parwaaz.jpg";

function Lollywood() {
  const movies = [
    {
      image: maulaJattImg,
      name: "The Legend of Maula Jatt",
      title: "Maula Jatt",
    },
    {
      image: actorInLawImg,
      name: "Actor in Law",
      title: "Actor in Law",
    },
    {
      image: parwaazImg,
      name: "Parwaaz Hai Junoon",
      title: "Parwaaz Hai Junoon",
    },
  ];

  return (
    <section className="movie-section" id="lollywood">
      <Container fluid>
        <h2 className="section-title">
          Lollywood Movies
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

export default Lollywood;