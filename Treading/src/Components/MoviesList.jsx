import React from "react";
import useTrendingMovies from "./useTrendingMovies";

const MoviesList = () => {
  const { movies, loading, error } = useTrendingMovies();

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border" role="status"></div>
        <p className="mt-2">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Products List</h1>

      <div className="row g-4">
        {movies.map((movie) => (
          <div className="col-md-4 col-lg-3" key={movie.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={movie.images?.[0]}
                className="card-img-top"
                alt={movie.title}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{movie.title}</h5>

                <p className="card-text text-success fw-bold">
                  ₹{movie.price}
                </p>

                <button className="btn btn-primary mt-auto">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoviesList;