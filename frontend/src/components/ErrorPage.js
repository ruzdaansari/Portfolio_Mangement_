import React from "react";
import { useNavigate, useRouteError } from "react-router-dom";
import '../css/ErrorPage.css'

const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();
  return (
    <div className="error-container">
      <h3>An error occured</h3>
      <p>{error.message}</p>
      <button onClick={() => navigate("/")}>Go to HomePage</button>
    </div>
  );
};

export default ErrorPage;
