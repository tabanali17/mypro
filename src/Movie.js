import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function Movie({ img, title, detail, link }) {
  return (
    <Card
      className="h-100 bg-dark text-white border-0 shadow"
      style={{
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      <Card.Img
        variant="top"
        src={img}
        style={{
          height: "220px",
          objectFit: "cover",
        }}
      />

      <Card.Body className="text-center d-flex flex-column">
        <Card.Title>{title}</Card.Title>

        <Card.Text className="text-light">
          {detail}
        </Card.Text>

        <Button
          variant="danger"
          href={link}
          target="_blank"
          className="mt-auto"
        >
          Watch Now
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Movie;