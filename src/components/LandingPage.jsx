import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="text-center">
        <h1>Welcome to the Employee Management App</h1>
        <p className="lead mt-3">Easily manage your employees: add, edit, and track details in one place.</p>
        <button className="btn btn-primary btn-lg mt-4" onClick={() => navigate("/employees")}>View Employees</button>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center">
          <h3>Add Employees</h3>
          <p>Quickly add new employees with all necessary information including hire date, salary, and department.</p>
        </div>
        <div className="col-md-4 text-center">
          <h3>Edit Employees</h3>
          <p>Update employee details anytime with our easy-to-use edit interface.</p>
        </div>
        <div className="col-md-4 text-center">
          <h3>Delete Employees</h3>
          <p>Remove employees from the system safely while keeping your database clean.</p>
        </div>
      </div>

      <div className="mt-5 text-center">
        <h4>Get started by viewing your employees</h4>
        <button className="btn btn-success mt-3" onClick={() => navigate("/employees")}>Go to Employee List</button>
      </div>
    </div>
  );
}

export default LandingPage;