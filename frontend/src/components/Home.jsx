import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Home.css"; 

const Home = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [recentHires, setRecentHires] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/home").then((res) => {
      setTotalEmployees(res.data.totalEmployees);
      setRecentHires(res.data.recentHires);
    });
  }, []);

  return (
    <div className="home-container">


      {/* Welcome Section */}
      <div className="welcome-banner">
        <h1>Welcome to Employee Management System</h1>

        <img 
        src="https://media.istockphoto.com/id/479842074/photo/empty-road-at-building-exterior.jpg?s=612x612&w=0&k=20&c=SbyfZGN0i2O_QPLCdBcu9vhuzbQvTz4bGEn-lIzrN0E=" 
        alt="Company"
        className="home-image"
      />
        <p>Manage employees efficiently with a seamless experience.</p>
      </div>

      

     
      {/* Quick Links */}
      <div className="quick-links">
        

        <h1>Quick Links</h1>
     
        <Link to="/employees" className="quick-link">
          <h3>🏢 View Employees</h3>
          <p>See all employees</p>
        </Link>
        <Link to="/employees" className="quick-link">
          <h3>✍ Add Employee</h3>
          <p>Add a new employee</p>
        </Link>
      </div>

      

      {/* Announcements */}
      <div className="announcements">
        <h2>📢 Announcements</h2>
        <p>🚀 Company annual meet on 15th March!</p>
        <p>🏖 Holiday on 1st May (Labour Day)</p>
      </div>

      {/* Contact Us Section */}
<div className="contact-us">
  <h2>📬 Contact Us</h2>
  <p>Have questions? Get in touch with us!</p>
  
  <div className="contact-details">
    <p>📍 Address: MIDC, Ahilyanagar, India</p>
    <p>📞 Phone: +91 9224567890</p>
    <p>📧 Email: abc@EmployeeSystem.com</p>
  </div>

  {/* Social Links */}
  <div className="social-links">
    <a href="https://www.linkedin.com/company/login" target="_blank" rel="noopener noreferrer">🔗 LinkedIn</a>
    <a href="https://twitter.com/company/login" target="_blank" rel="noopener noreferrer">🐦 Twitter</a>
    <a href="https://en-gb.facebook.com/login/web/" target="_blank" rel="noopener noreferrer">📘 Facebook</a>
  </div>
</div>

    </div>

    



  );
};

export default Home;
