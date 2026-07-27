import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import Movie from "./Movie";

import Avengers from "./assets/images/Avengers.jpg";
import Batman from "./assets/images/Batman.jpg";
import SpiderMan from "./assets/images/SpiderMan.jpg";
import IronMan from "./assets/images/IronMan.jpg";

function Hollywood() {
  return (
    <Container fluid className="py-5 bg-dark">
      <Container>
        <h1 className="text-white mb-4 fw-bold">
          Hollywood Movies
        </h1>

        <Row className="g-4">
          <Col xl={3} lg={3} md={6} sm={6} xs={12}>
            <Movie
              img={Avengers}
              title="Avengers"
              detail="Marvel Superhero Movie"
              link="https://www.youtube.com/results?search_query=Avengers+Trailer"
            />
          </Col>

          <Col xl={3} lg={3} md={6} sm={6} xs={12}>
            <Movie
              img={Batman}
              title="Batman"
              detail="DC Superhero Movie"
              link="https://www.youtube.com/results?search_query=Batman+Trailer"
            />
          </Col>

          <Col xl={3} lg={3} md={6} sm={6} xs={12}>
            <Movie
              img={SpiderMan}
              title="Spider-Man"
              detail="Marvel Hero"
              link="https://www.youtube.com/results?search_query=Spider-Man+Trailer"
            />
          </Col>

          <Col xl={3} lg={3} md={6} sm={6} xs={12}>
            <Movie
              img={IronMan}
              title="Iron Man"
              detail="Tony Stark"
              link="https://www.youtube.com/results?search_query=Iron+Man+Trailer"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Hollywood;