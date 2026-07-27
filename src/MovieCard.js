import React from 'react';
import './App.css'; 

const MovieCard = ({ title, description, image }) => {
  return (
    <div className="movie-card">
      <div className="card-img-wrapper">
        <img src={image} alt={title} />
      </div>
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
        <button className="watch-btn">Watch Now</button>
      </div>
    </div>
  );
};

export default MovieCard;