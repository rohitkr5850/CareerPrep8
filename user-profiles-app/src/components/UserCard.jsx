import React from "react";

export default function UserCard({ name, email, city }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        margin: "10px 0",
        backgroundColor: "#fff",
      }}
    >
      <h2>{name}</h2>
      <p>Email: {email}</p>
      <p>City: {city}</p>
    </div>
  );
}
