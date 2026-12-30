import { useState } from "react";
import axios from "axios";


const AddEmployee = ({ setShowForm, setEmployees, employees }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError(""); // Clear previous errors

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("department", department);
    formData.append("salary", salary);
    if (profileImage) formData.append("profileImage", profileImage);

    try {
      const res = await axios.post("http://localhost:8080/api/employees", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Add Employee Response:", res.data); // ✅ Debugging log

      if (res.data.success) {
        // ✅ Ensure new employee is added without breaking the state
        const newEmployee = res.data.data;
        setEmployees([...employees, newEmployee]);
        setShowForm(false); // ✅ Close the form after successful submission
      } else {
        setError("Failed to add employee. Please try again.");
      }
    } catch (err) {
      console.error("Error adding employee:", err);
      setError("Error adding employee. Please check your inputs.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <span className="close-btn" onClick={() => setShowForm(false)}>&times;</span>
        <h2>Add Employee</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="tel" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} required />
          <input type="number" placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} required />
          <input type="file" onChange={(e) => setProfileImage(e.target.files[0])} />
          <button type="submit">Add Employee</button>
        </form>
      </div>
    </div>
  );
};


export default AddEmployee;
