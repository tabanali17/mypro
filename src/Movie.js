import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function Movie({ img, title, detail, link }) {

  return (
    <Card className="movie-card h-100">

      <div className="movie-image-wrapper">

        <Card.Img
          src={img}
          alt={title}
          className="movie-image"
        />

        <div className="movie-overlay">
          <Button
            href={link}
            variant="danger"
            className="w-100"
          >
            ▶ Watch Now
          </Button>
        </div>

      </div>

      <Card.Body>

        <Card.Title>
          {title}
        </Card.Title>

        <p className="movie-description">
          {detail}
        </p>

        <Button
          href={link}
          variant="danger"
          className="w-100"
        >
          Watch Now
        </Button>

      </Card.Body>

    </Card>
  );
}

export default Movie;