import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

function Gallery() {
  const movies = [
    {
      title: "Mad Max: Fury Road",
      image: "https://image.tmdb.org/t/p/original/9BBTo63ANSmhC4e6r62OJFuK2GL.jpg",
      description:
        "An action-packed movie with high-speed car chases and explosive battles.",
    },
    {
      title: "Jurassic Park",
      image: "https://wallpapercave.com/wp/wp1817978.jpg",
      description:
        "A thrilling adventure where dinosaurs come back to life in a mysterious park.",
    },
    {
      title: "Minions",
      image: "https://wallpapercave.com/wp/wp1828928.jpg",
      description:
        "Funny little yellow characters who create laughter and exciting adventures.",
    },
    {
      title: "Spider-Man",
      image: "https://wallpapercave.com/wp/wp6899093.jpg",
      description:
        "A young superhero protects New York City using his amazing spider powers.",
    },
    {
      title: "Avengers",
      image: "https://wallpapercave.com/wp/wp4056410.jpg",
      description:
        "Marvel's greatest superheroes join together to save the world.",
    },
    {
      title: "Fast & Furious",
      image: "https://wallpapercave.com/wp/wp1945897.jpg",
      description:
        "Fast cars, thrilling races, and nonstop action with family and friendship.",
    },
  ];

  return (
    <Container className="mt-5 mb-5">

      <h1 className="text-center mb-3">🎬 Movie Gallery</h1>

      <p className="text-center text-muted mb-5">
        Explore our collection of popular action, adventure, comedy,
        superhero, and racing movies. Click on your favorite movie and
        discover the exciting world of entertainment.
      </p>

      <Row>
        {movies.map((movie, index) => (
          <Col md={4} className="mb-4" key={index}>
            <Card className="shadow h-100">
              <Card.Img
                variant="top"
                src={movie.image}
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <Card.Body>
                <Card.Title>{movie.title}</Card.Title>

                <Card.Text>
                  {movie.description}
                </Card.Text>

                <Button variant="primary">
                  View Details
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

    </Container>
  );
}

export default Gallery;
