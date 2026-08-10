import React from "react";
import Card from "react-bootstrap/Card";

function MovieCard({ image, name }) {
  return (
    <Card style={{ backgroundColor: "#1f1f1f", border: "1px solid #333", color: "#fff", height: "100%" }}>
      <Card.Img 
        variant="top" 
        src={image} 
        style={{ height: "280px", objectFit: "cover" }} 
      />
      <Card.Body style={{ padding: "10px", textAlign: "center" }}>
        <Card.Title style={{ fontSize: "15px", margin: 0 }}>{name}</Card.Title>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;