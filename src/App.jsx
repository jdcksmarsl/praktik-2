import React from "react";

function ProductCard({ name, price, isAvailable, image }) {
  return (
    <>
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          width: "220px",
          textAlign: "center",
          padding: "15px",
          transition: "transform 0.3s, box-shadow 0.3s",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.boxShadow = "0 6px 18px rgba(0, 0, 0, 0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
        }}
      >
        <img
          src={image}
          alt={name}
          style={{
            width: "100%",
            height: "150px",
            objectFit: "cover",
            borderRadius: "10px",
          }}
        />
        <h2 style={{ margin: "10px 0", fontSize: "18px" }}>{name}</h2>
        {isAvailable ? (
          <p style={{ color: "#2e8b57", fontWeight: "bold" }}>
            Rp {price.toLocaleString("id-ID")}
          </p>
        ) : (
          <p style={{ color: "gray" }}>Stok Habis</p>
        )}
      </div>
    </>
  );
}

export default function App() {
  return (
    <>
      <h1 style={{ textAlign: "center", color: "#333", marginTop: "20px" }}>
        🛍️ Daftar Produk
      </h1>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "30px",
          marginTop: "40px",
          backgroundColor: "#f4f4f9",
          minHeight: "100vh",
          paddingTop: "40px",
        }}
      >
        <ProductCard
          name="Pai Mini"
          price={1000}
          isAvailable={true}
          image="/fotosaya.jpg"
        />
        <ProductCard
          name="Risol Mayonies"
          price={2000}
          isAvailable={false}
          image="/iphone.jpg"
        />
      </div>
    </>
  );
}
