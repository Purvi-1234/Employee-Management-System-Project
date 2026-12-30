import React from "react";
import "./ViewEmployee.css"; 

const ViewEmployee = ({ employee, setShowViewModal }) => {
  if (!employee) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <span className="close-btn" onClick={() => setShowViewModal(false)}>
          &times;
        </span>
        <h2>Employee Details</h2>
        <div className="employee-info">
          <p><strong>Name:</strong> {employee.name || "N/A"}</p>
          <p><strong>Email:</strong> {employee.email || "N/A"}</p>
          <p><strong>Phone:</strong> {employee.phone || "N/A"}</p>
          <p><strong>Department:</strong> {employee.department || "N/A"}</p>
          <p><strong>Salary:</strong> {employee.salary || "N/A"}</p>
          <p><strong>Created At:</strong> {employee.createdAt ? new Date(employee.createdAt).toLocaleDateString() : "N/A"}</p>
          <p><strong>Updated At:</strong> {employee.updatedAt ? new Date(employee.updatedAt).toLocaleDateString() : "N/A"}</p>
          {employee.profileImage && (
            <div className="image-container">
              <img src={employee.profileImage} alt="Profile" className="profile-img-large" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ViewEmployee;
