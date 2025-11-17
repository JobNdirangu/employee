import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function AddEmployee() {
  const navigate = useNavigate();

  const [emp_name, setEmpName] = useState("");
  const [hire_date, setHireDate] = useState("");
  const [salary, setSalary] = useState("");
  const [dept_id, setDeptId] = useState("");

  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("emp_name", emp_name);
    formData.append("hire_date", hire_date);
    formData.append("salary", salary);
    formData.append("dept_id", dept_id);

    setLoading("Adding employee...");
    setError("");
    try {
      await axios.post("https://employeems.pythonanywhere.com/api/create", formData);
      setLoading("");
      alert("Employee added successfully");
      navigate("/employees");
    } catch (err) {
      setLoading("");
      setError(err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add Employee</h2>
      <span className="text-info">{loading}</span>
      <span className="text-danger">{error}</span>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input className="form-control" value={emp_name} onChange={(e) => setEmpName(e.target.value)} required />
        </div>

        <div className="mb-3">
          <label>Hire Date</label>
          <input type="date" className="form-control" value={hire_date} onChange={(e) => setHireDate(e.target.value)} required />
        </div>

        <div className="mb-3">
          <label>Salary</label>
          <input type="number" className="form-control" value={salary} onChange={(e) => setSalary(e.target.value)} required />
        </div>

        <div className="mb-3">
          <label>Department ID</label>
          <input type="number" className="form-control" value={dept_id} onChange={(e) => setDeptId(e.target.value)} required />
        </div>

        <button type="submit" className="btn btn-success">Save</button>
        <button type="button" className="btn btn-secondary ms-2" onClick={() => navigate("/employees")}>Cancel</button>
      </form>
    </div>
  );
}

export default AddEmployee;