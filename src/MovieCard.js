import React from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

function MovieCard({ image, name, title }) {
  return (
    <Card className="movie-card h-100">
      <div className="movie-image-wrapper">
        <Card.Img
          variant="top"
          src={image}
          className="movie-image"
        />

        <span className="hd-badge">HD</span>
      </div>

      <Card.Body>
        <Card.Title className="movie-name">
          {name}
        </Card.Title>

        <p className="movie-title">
          {title}
        </p>

        <div className="rating">
          ★★★★★
        </div>

        <p className="movie-genre">
          Action • Drama • Entertainment
        </p>

        <Button className="watch-btn">
          ▶ Watch Now
        </Button>
      </Card.Body>

      <Card.Footer className="movie-footer">
        Trending Movie
      </Card.Footer>
    </Card>
  );
}

export default MovieCard;