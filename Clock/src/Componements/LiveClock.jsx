import React from "react";
import useCurrentTime from "./useCurrentTime";

const LiveClock = () => {
  const currentTime = useCurrentTime();

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div
        className="rounded-circle shadow-lg d-flex flex-column justify-content-center align-items-center bg-dark text-white"
        style={{
          width: "300px",
          height: "300px",
          border: "8px solid #0d6efd",
        }}
      >
        <h4 className="mb-3 text-primary">Live Clock</h4>

        <h2 className="fw-bold">
          {currentTime.toLocaleTimeString()}
        </h2>

        <small className="mt-3">
          {currentTime.toLocaleDateString()}
        </small>
      </div>
    </div>
  );
};

export default LiveClock;