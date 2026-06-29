import React from "react";
import useFetchData from "./useFetchData";

const SpotifyPlaylists = () => {
  const {
    data: products,
    loading,
    error,
  } = useFetchData(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) return <h2 className="text-center mt-5">Loading...</h2>;
  if (error) return <h2 className="text-danger">{error}</h2>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Products</h1>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 col-lg-3 mb-4" key={product.id}>
            <div className="card h-100 shadow">
              <img
                src={product.images?.[0]}
                alt={product.title}
                className="card-img-top"
                style={{
                  height: "250px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">
                <h5 className="card-title">
                  {product.title}
                </h5>

                <p className="card-text fw-bold text-success">
                  ₹{product.price}
                </p>

                <button className="btn btn-primary w-100">
                  View Product
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpotifyPlaylists;