import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/buttons/Button";
import "./HomePage.css";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-header">
      <h1>Welcome to the M-Banking App</h1>

      <div className="buttons-row">
        {/* Account creation */}
        <Button
          text="Open an Account"
          onClick={() => navigate("/form")}
        />

        {/* Any other public page you still need */}
        <Button
          text="Data"
          onClick={() => navigate("/data")}
        />
      </div>

      <div className="auth-buttons">
        {/* Single login entry-point */}
        <Button
          text="Log In"
          onClick={() => navigate("/user-login")}
        />
      </div>
    </div>
  );
}
