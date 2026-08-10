import { Container, Row, Col, Card } from "react-bootstrap";

import Avengers from "./assets/images/Avengers.jpg";
import Pathan from "./assets/images/Pathan (2).jpg";
import MaulaJatt from "./assets/images/MaulaJatt.jpg";

function About() {
  return (
    <div
      style={{
        background: "#111",
        minHeight: "100vh",
        color: "white",
        padding: "60px 0",
      }}
    >
      <Container>

        <h1
          className="text-center text-danger fw-bold mb-3"
          style={{ fontSize: "55px" }}
        >
          About Movie World
        </h1>

        <p
          className="text-center text-light mb-5"
          style={{
            maxWidth: "900px",
            margin: "auto",
            fontSize: "20px",
            lineHeight: "35px",
          }}
        >
          Movie World is a Netflix-inspired movie website where you can
          explore the best Hollywood, Bollywood and Lollywood movies.
          Discover action, adventure, romance, comedy and thriller movies
          with beautiful posters and a modern responsive design.
        </p>

        <Row className="g-4 mb-5">

          <Col lg={4}>
            <Card className="bg-dark text-white border-0 shadow-lg h-100">
              <Card.Img
                variant="top"
                src={Avengers}
                style={{ height: "320px", objectFit: "cover" }}
              />
              <Card.Body className="text-center">
                <h3 className="text-danger">Hollywood</h3>
                <p>
                  Marvel, DC, Action, Adventure, Sci-Fi, Horror and the
                  biggest blockbuster movies.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="bg-dark text-white border-0 shadow-lg h-100">
              <Card.Img
                variant="top"
                src={Pathan}
                style={{ height: "320px", objectFit: "cover" }}
              />
              <Card.Body className="text-center">
                <h3 className="text-warning">Bollywood</h3>
                <p>
                  Romance, Comedy, Drama, Action and blockbuster Indian
                  cinema featuring famous actors.
                </p>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="bg-dark text-white border-0 shadow-lg h-100">
              <Card.Img
                variant="top"
                src={MaulaJatt}
                style={{ height: "320px", objectFit: "cover" }}
              />
              <Card.Body className="text-center">
                <h3 className="text-success">Lollywood</h3>
                <p>
                  Pakistani cinema with patriotic, action, comedy and family
                  entertainment movies.
                </p>
              </Card.Body>
            </Card>
          </Col>

        </Row>

        <div
          className="p-5 rounded"
          style={{
            background: "#1b1b1b",
            boxShadow: "0 0 20px rgba(255,0,0,.4)",
          }}
        >
          <h2 className="text-center text-danger mb-4">
            Why Choose Movie World?
          </h2>

          <Row>

            <Col md={6}>
              <ul style={{ fontSize: "20px", lineHeight: "45px" }}>
                <li>🎬 Hollywood Collection</li>
                <li>🎥 Bollywood Collection</li>
                <li>🇵🇰 Lollywood Collection</li>
                <li>⭐ HD Movie Posters</li>
              </ul>
            </Col>

            <Col md={6}>
              <ul style={{ fontSize: "20px", lineHeight: "45px" }}>
                <li>🔥 Trending Movies</li>
                <li>❤️ Netflix Inspired UI</li>
                <li>📱 Responsive Bootstrap Design</li>
                <li>🚀 React Router Navigation</li>
              </ul>
            </Col>

          </Row>
        </div>

      </Container>
    </div>
  );
}

export default About;