import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function EditEmployee() {
  const navigate = useNavigate();
  const { state } = useLocation(); // employee array: [id, name, hire_date, salary, dept_id]

  // Convert GMT date string to yyyy-MM-dd for <input type="date">
  const formatDateForInput = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const [emp_name, setEmpName] = useState(state[1]);
  const [hire_date, setHireDate] = useState(formatDateForInput(state[2]));
  const [salary, setSalary] = useState(state[3]);
  const [dept_id, setDeptId] = useState(state[4]);

  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("emp_id", state[0]);
    formData.append("emp_name", emp_name);
    formData.append("hire_date", hire_date); // use properly formatted date
    formData.append("salary", salary);
    formData.append("dept_id", dept_id);

    setLoading("Updating employee...");
    setError("");

    try {
      await axios.put(
        "https://employeems.pythonanywhere.com/api/update",
        formData
      );
      setLoading("");
      alert("Employee updated successfully");
      navigate("/employees");
    } catch (err) {
      setLoading("");
      setError(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Employee</h2>
      <span className="text-info">{loading}</span>
      <span className="text-danger">{error}</span>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input
            className="form-control"
            value={emp_name}
            onChange={(e) => setEmpName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Hire Date</label>
          <input
            type="date"
            className="form-control"
            value={hire_date}
            onChange={(e) => setHireDate(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Salary</label>
          <input
            type="number"
            className="form-control"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Department ID</label>
          <input
            type="number"
            className="form-control"
            value={dept_id}
            onChange={(e) => setDeptId(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Update
        </button>
        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate("/employees")}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditEmployee;
