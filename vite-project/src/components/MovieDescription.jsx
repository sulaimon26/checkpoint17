import React from "react";
import { useParams, Link } from "react-router-dom";
import "../App.css";

export default function MovieDescription({ movies }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie)
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Movie Not Found</h2>
        <Link to="/" className="back-btn">⬅ Back to Home</Link>
      </div>
    );

  return (
    <div className="movie-description">
      <Link to="/" className="back-btn">⬅ Back to Home</Link>

      <div className="movie-header">
        <img src={movie.posterURL} alt={movie.title} />
        <div className="movie-info">
          <h2>{movie.title}</h2>
          <p className="rating">⭐ {movie.rating}</p>
          <p>{movie.description}</p>
        </div>
      </div>

      <div className="movie-trailer">
        <iframe
          src={movie.trailer}
          title={movie.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
