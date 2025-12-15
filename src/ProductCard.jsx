// src/ProductCard.jsx
import React from "react";

function ProductCard({ name, price, image, isAvailable }) {
  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        padding: "20px",
        textAlign: "center",
        width: "250px",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.1)";
      }}
    >
      <img
        src={image}
        alt={name}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "10px",
          marginBottom: "15px",
        }}
      />
      <h2 style={{ color: "#1e293b", fontSize: "1.2rem", fontWeight: "bold" }}>
        {name}
      </h2>
      {isAvailable ? (
        <p style={{ color: "#059669", fontWeight: "bold" }}>
          Rp {price.toLocaleString("id-ID")},00
        </p>
      ) : (
        <p style={{ color: "#af9c9cff", fontWeight: "bold" }}>Stok Habis</p>
      )}
      <button
        style={{
          marginTop: "10px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          padding: "8px 12px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Lihat Detail
      </button>
    </div>
  );
}

export default ProductCard;
