import React, { useState, useEffect } from "react";
import axios from "axios";

function EditEmployee({ employee, setShowEditForm, setEmployees }) {
  const [name, setName] = useState(employee.name || "");
  const [email, setEmail] = useState(employee.email || "");
  const [phone, setPhone] = useState(employee.phone || "");
  const [department, setDepartment] = useState(employee.department || "");
  const [salary, setSalary] = useState(employee.salary || "");
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    // Update the form when the selected employee changes
    setName(employee.name || "");
    setEmail(employee.email || "");
    setPhone(employee.phone || "");
    setDepartment(employee.department || "");
    setSalary(employee.salary || "");
  }, [employee]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("department", department);
    formData.append("salary", salary);
    if (profileImage) {
      formData.append("profileImage", profileImage);
    }

    try {
      const response = await axios.put(`http://localhost:8080/api/employees/${employee._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.data.success) {
        // Update employees list
        setEmployees((prevEmployees) =>
          prevEmployees.map((emp) => (emp._id === employee._id ? response.data.data : emp))
       
        );

       

        setShowEditForm(false);  // Show message// Close the edit form
      } else {
        console.error("Error updating employee:", response.data);
      }
    } catch (error) {
      console.error("Error updating employee:", error);
    }
  };

  return (
    <div className="edit-employee-container">
      <form onSubmit={handleSubmit} className="employee-form">
        <h2>Edit Employee</h2>
        <label>Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Phone</label>
        <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />

        <label>Department</label>
        <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} required />

        <label>Salary</label>
        <input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} required />

        <label>Profile Image</label>
        <input type="file" onChange={(e) => setProfileImage(e.target.files[0])} />

        <button type="submit">Update Employee</button>
        <button type="button" onClick={() => setShowEditForm(false)}>Cancel</button>
      </form>
    </div>
  );
}

export default EditEmployee;
