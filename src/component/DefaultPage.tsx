import React from "react";

export const DefaultPage = () => {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontWeight: "bold",
        flexWrap: "wrap",
        flexDirection: "column",
      }}
    >
      <h1 style={{ fontSize: "100px", margin: "none" }}>404</h1>
      <p style={{ fontSize: "20px" }}>Not Found</p>
    </div>
  );
};
