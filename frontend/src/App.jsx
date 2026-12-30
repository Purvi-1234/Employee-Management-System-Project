import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import AddEmployee from "./components/AddEmployee";
import EditEmployee from "./components/EditEmployee";
import DeleteEmployee from "./components/DeleteEmployee";
import ViewEmployee from "./components/ViewEmployee";
import Dashboard from "./components/Dashboard"; 
import Home from "./components/Home";
import Header from "./components/Header";
function App() {
  const [employees, setEmployees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/employees", {
        params: { search: searchTerm, page: currentPage, limit: 5 },
      })
      .then((res) => {
        if (res.data.success && Array.isArray(res.data.data?.employees)) {
          setEmployees(res.data.data.employees);
          setTotalPages(res.data.data.pagination.totalPages);
        } else {
          setEmployees([]);
        }
      })
      .catch(() => {
        setEmployees([]);
      });
  }, [searchTerm, currentPage]);

  const handleView = (employee) => {
    setViewingEmployee(employee);
    setShowViewModal(true);
  };

  return (
    <Router>
      <Header />
      <div className="container">
        <Sidebar />
        <div className="main-content">
          <Routes>
         
          <Route path="/" element={<Home />} />

            <Route path="/Dashboard" element={<Dashboard />} /> 
            <Route
              path="/employees"
              element={
                <>
                  
                  {message && <div className="message">{message}</div>}

                  <div className="buttons">
                    <button onClick={() => setShowForm(true)}>Add Employee</button>
                    <input
                      type="text"
                      placeholder="Search Employee"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="search-input"
                    />
                  </div>

                  {showForm && (
                    <div className="form-overlay">
                      <AddEmployee
                        setShowForm={setShowForm}
                        setEmployees={(newEmployee) => setEmployees((prev) => [...prev, newEmployee])}
                        employees={employees}
                      />
                    </div>
                  )}

                  {showEditForm && (
                    <div className="form-overlay">
                      <EditEmployee
                        employee={editingEmployee}
                        setShowEditForm={setShowEditForm}
                        setEmployees={setEmployees}
                      />
                    </div>
                  )}

                  {showViewModal && (
                    <div className="form-overlay">
                      <ViewEmployee employee={viewingEmployee} setShowViewModal={setShowViewModal} />
                    </div>
                  )}

                  <table className="employee-table">
                    <thead>
                      <tr>
                        <th>Profile</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Created At</th>
                        <th>Updated At</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {employees.length > 0 ? (
                        employees.map((employee) => (
                          <tr key={employee._id}>
                            <td>
                              {employee?.profileImage ? (
                                <img src={employee.profileImage} alt="Profile" className="profile-img" />
                              ) : (
                                "No Image"
                              )}
                            </td>
                            <td>{employee?.name || "Unknown"}</td>
                            <td>{employee?.email || "No Email"}</td>
                            <td>{employee?.phone || "No Phone"}</td>
                            <td>{employee?.department || "No Department"}</td>
                            <td>{employee?.salary || "No Salary"}</td>
                            <td>{employee?.createdAt ? new Date(employee.createdAt).toLocaleDateString() : "N/A"}</td>
                            <td>{employee?.updatedAt ? new Date(employee.updatedAt).toLocaleDateString() : "N/A"}</td>
                            <td>
                              <button className="view-btn" onClick={() => handleView(employee)}>View</button>
                              <button className="edit-btn" onClick={() => { setEditingEmployee(employee); setShowEditForm(true); }}>Edit</button>
                              <DeleteEmployee
                                employeeId={employee?._id}
                                employees={employees}
                                setEmployees={setEmployees}
                                setMessage={setMessage}
                              />
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="9">No employees found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>

                  {/* Pagination Controls */}
                  <div className="pagination">
                    <button 
                      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} 
                      disabled={currentPage === 1}
                    >
                      Previous
                    </button>

                    <span>Page {currentPage} of {totalPages}</span>

                    <button 
                      onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} 
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </button>
                  </div>
                </>
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
