import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import MovieCard from "./MovieCard";

import Pathan from "./assets/images/Pathan.jpg";
import Jawan from "../assets/images/Jawan.jpg";

function Bollywood() {
  return (
    <Container className="my-5">
      <h1 className="text-danger mb-4">🎥 Bollywood Movies</h1>

      <Row>
        <Col md={6}>
          <MovieCard
            image={Pathan}
            name="Pathan"
            title="Shah Rukh Khan Action Movie"
          />
        </Col>

        <Col md={6}>
          <MovieCard
            image={Jawan}
            name="Jawan"
            title="Bollywood Blockbuster"
          />
        </Col>
      </Row>
    </Container>
  );
}

export default Bollywood;