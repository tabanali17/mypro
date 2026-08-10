import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

import Avengers from "./assets/images/Avengers.jpg";
import Batman from "./assets/images/Batman.jpg";
import IronMan from "./assets/images/IronMan.jpg";

import Pathan from "./assets/images/Pathan (2).jpg";
import Jawan from "./assets/images/Jawan.jpg";
import Animal from "./assets/images/Animal.jpg";

import MaulaJatt from "./assets/images/MaulaJatt.jpg";
import ActorInLaw from "./assets/images/ActorInLaw.jpg";
import Parwaaz from "./assets/images/Parwaaz.jpg";

function Layout() {
  const movies = [
    {
      title: "Hollywood",
      desc: "Avengers, Batman, Iron Man and more.",
      img: Avengers,
      btn: "primary",
    },
    {
      title: "Bollywood",
      desc: "Pathan, Jawan, Animal and more.",
      img: Pathan,
      btn: "danger",
    },
    {
      title: "Lollywood",
      desc: "Maula Jatt, Actor In Law and more.",
      img: MaulaJatt,
      btn: "success",
    },
  ];

  const trending = [
    Avengers,
    Batman,
    IronMan,
    Pathan,
    Jawan,
    Animal,
    MaulaJatt,
    ActorInLaw,
    Parwaaz,
  ];

  return (
    <Container className="my-5">
      <h1 className="text-center mb-5 text-primary fw-bold">
        🎬 Movie Collection
      </h1>

      <Row className="g-4">
        {movies.map((movie, index) => (
          <Col md={4} key={index}>
            <Card className="shadow h-100">
              <Card.Img
                variant="top"
                src={movie.img}
                style={{ height: "320px", objectFit: "cover" }}
              />

              <Card.Body className="text-center">
                <Card.Title>{movie.title}</Card.Title>

                <Card.Text>{movie.desc}</Card.Text>

                <Button variant={movie.btn}>
                  View Movies
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <h2 className="text-center mt-5 mb-4">
        ⭐ Trending Movies
      </h2>

      <Row className="g-4">
        {trending.map((img, index) => (
          <Col md={4} lg={3} key={index}>
            <Card className="shadow-sm h-100">
              <Card.Img
                variant="top"
                src={img}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <Card.Body className="text-center">
                <Card.Title>Movie {index + 1}</Card.Title>

                <Button variant="outline-dark" className="w-100">
                  Watch Now
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Layout;