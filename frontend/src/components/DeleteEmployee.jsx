import axios from "axios";

const DeleteEmployee = ({ employeeId, employees, setEmployees, setMessage }) => {
  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;

    axios
      .delete(`http://localhost:8080/api/employees/${employeeId}`)
      .then(() => {
        setEmployees(employees.filter((emp) => emp._id !== employeeId)); // Update UI
       
      })
      .catch((err) => console.error("Error deleting employee:", err));
  };

  return (
    <button className="delete-btn" onClick={handleDelete}>
      Delete
    </button>
  );
};

export default DeleteEmployee;
