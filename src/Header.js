import MaulaJatt from "./assets/images/MaulaJatt.jpg";
import Jawan from "./assets/images/Jawan.jpg";
import ActorInLaw from "./assets/images/ActorInLaw.jpg";
import Parwazz from "./assets/images/Parwazz.jpg";

function Bollywood() {
  return (
    <Container className="my-5">

      <h1 className="text-success">Bollywood Movies</h1>

      <Row>

        <Col md={3}>
          <MovieCard
            image={MaulaJatt}
            name="The Legend of Maula Jatt"
            title="Pakistani Action Movie"
          />
        </Col>

        <Col md={3}>
          <MovieCard
            image={Jawan}
            name="Jawan"
            title="Action Thriller"
          />
        </Col>

        <Col md={3}>
          <MovieCard
            image={ActorInLaw}
            name="Actor in Law"
            title="Comedy Drama"
          />
        </Col>

        <Col md={3}>
          <MovieCard
            image={Parwaaz}
            name="Parwaaz Hai Junoon"
            title="Pakistan Air Force"
          />
        </Col>

      </Row>

    </Container>
  );
}

export default Bollywood;