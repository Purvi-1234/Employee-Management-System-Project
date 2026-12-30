import { NavLink } from "react-router-dom";
import "./Sidebar.css"; 

const Sidebar = () => {
  return (
    <div className="sidebar">
      <br /> <br /> <br />
      <h2>EMS</h2>
      <ul>
      <li><NavLink to="/" exact activeClassName="active">Home</NavLink></li>

        <li><NavLink to="/Dashboard" exact activeClassName="active">Dashboard</NavLink></li>
        <li><NavLink to="/employees" activeClassName="active">Employees</NavLink></li>
       
      </ul>
    </div>
  );
};

export default Sidebar;
