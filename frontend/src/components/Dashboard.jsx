import { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css"; // Create a separate CSS file for styling

const Dashboard = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/employees", {
        params: { page: 1, limit: 5 },
      })
      .then((res) => {
        if (res.data.success && Array.isArray(res.data.data?.employees)) {
          setTotalEmployees(res.data.data.pagination.totalEmployees);
          setRecentEmployees(res.data.data.employees);
        }
      })
      .catch(() => {
        setTotalEmployees(0);
        setRecentEmployees([]);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-container">
      <h1 className="dashboard-title">🏠 Employee Dashboard</h1>

      {loading ? (
        <p>Loading data...</p>
      ) : (
        <div className="dashboard">
          {/* Total Employees Card */}
          <div className="dashboard-card">
            <h3>Total Employees</h3>
            <p className="stat-number">{totalEmployees}</p>
          </div>

          {/* Recent Employees Card */}
          <div className="dashboard-card">
            <h3>Recent Hires</h3>
            <ul>
              {recentEmployees.length > 0 ? (
                recentEmployees.map((emp) => (
                  <li key={emp._id}>{emp.name} - {emp.department}</li>
                ))
              ) : (
                <li>No recent hires</li>
              )}
            </ul>
          </div>

         
        </div>
      )}
    </div>
  );
};

export default Dashboard;
