import React from "react";
import "./Button.css";

function Button({ text, onClick, type = "primary" }) {
  return (
    <button
      className={`btn ${type === "secondary" ? "btn-secondary" : "btn-primary"}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;
