
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    setLoading("Loading employees...");
    setError("");
    try {
      const response = await axios.get("https://employeems.pythonanywhere.com/api/retrieve");
      setEmployees(response.data);
      setLoading("");
    } catch (err) {
      setError(err.message);
      setLoading("");
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const deleteEmployee = async (id) => {
    try {
      await axios.delete("http://localhost:5000/api/delete", { data: { emp_id: id } });
      setEmployees(employees.filter((emp) => emp.id !== id));
      alert("Employee deleted successfully");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Employees</h2>
      <span className="text-info">{loading}</span>
      <span className="text-danger">{error}</span>

      <button className="btn btn-success mb-3" onClick={() => navigate("/add")}>Add Employee</button>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Hire Date</th>
            <th>Salary</th>
            <th>Dept ID</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((emp) => (
              <tr key={emp[0]}>
                <td>{emp[0]}</td>
                <td>{emp[1]}</td>
                <td>{emp[2]}</td>
                <td>{emp[3]}</td>
                <td>{emp[4]}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => navigate("/edit", { state: emp })}
                  >
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteEmployee(emp.id)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan={6} className="text-center text-danger">No employees found.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeList;