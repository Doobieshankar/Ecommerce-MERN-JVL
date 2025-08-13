import { Link, useNavigate } from "react-router-dom";
import { NavDropdown } from "react-bootstrap";
export default function Sidebar() {
  const navigate = useNavigate();
  return (
    <div className="sidebar-wrapper">
      <nav id="sidebar">
        <ul className="list-unstyled components">
          <li>
            <Link to={"/admin/dashboard"}>
              <i className="fa fa-tachometer-alt" /> Dashboard
            </Link>
          </li>

          <li>
            <NavDropdown
              title={
                <>
                  <i
                    className="fa-brands fa-product-hunt"
                    style={{ textTransform: "none" }}
                  /> {"  "}
                  Products
                </>
              }
            >
              <NavDropdown.Item onClick={() => navigate("/admin/products")}>
                <i className="fa fa-shopping-basket" /> All
              </NavDropdown.Item>
              <NavDropdown.Item
                onClick={() => navigate("/admin/products/create")}
              >
                <i className="fa fa-plus" /> Create
              </NavDropdown.Item>
            </NavDropdown>
          </li>

          <li>
            <Link to={"/admin/orders"}>
              <i className="fa fa-shopping-basket"></i> Orders
            </Link>
          </li>

          <li>
            <Link to={"/admin/users"}>
              <i className="fa fa-users"></i> Users
            </Link>
          </li>

          <li>
            <Link to={"/admin/reviews"}>
              <i className="fa fa-users"></i> Reviews
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

/* import { useState } from "react";
import "./Dashboard.css";

export default function Sidebar() {
  const [sidebarActive, setSidebarActive] = useState(true);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleSidebar = () => {
    setSidebarActive(!sidebarActive);
  };

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <div className={`sidebar-wrapper ${sidebarActive ? "" : "active"}`}>
      <div id="sidebar" className={sidebarActive ? "" : "active"}>
        <div className="sidebar-header">
          <h3>Admin Panel</h3>
          <button className="toggle-btn" onClick={toggleSidebar}>
            {sidebarActive ? "Hide" : "Show"}
          </button>
        </div>
        <ul className="components">
          <li>
            <a href="#overview">
              <i className="fas fa-home"></i> Overview
            </a>
          </li>
          <li>
            <a
              href="#analytics"
              onClick={() => toggleDropdown("analytics")}
              className={activeDropdown === "analytics" ? "active" : ""}
            >
              <i className="fas fa-chart-bar"></i> Analytics
            </a>
            <ul
              className={`dropdown-menu ${
                activeDropdown === "analytics" ? "show" : ""
              }`}
            >
              <li>
                <a href="#reports">Reports</a>
              </li>
              <li>
                <a href="#performance">Performance</a>
              </li>
            </ul>
          </li>
          <li>
            <a href="#settings">
              <i className="fas fa-cogs"></i> Settings
            </a>
          </li>
        </ul>
        <ul className="CTAs">
          <li>
            <a href="#logout" className="logout">
              Logout
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
} */
