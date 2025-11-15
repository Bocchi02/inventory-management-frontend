import { Outlet, Link, useNavigate } from "react-router-dom";

function MainLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="layout-wrapper layout-content-navbar">
      <div className="layout-container">
        {/* SIDEBAR */}
        <aside
          id="layout-menu"
          className="layout-menu menu-vertical menu bg-menu-theme"
        >
          <div className="app-brand p-3">
            <span className="fw-bold">Inventory System</span>
          </div>
          <ul className="menu-inner py-1">
            <li className="menu-item">
              <Link to="/" className="menu-link">
                <i className="menu-icon tf-icons bx bx-home-circle"></i>
                <div>Dashboard</div>
              </Link>
            </li>

            <li className="menu-item">
              <Link to="/items" className="menu-link">
                <i className="menu-icon tf-icons bx bx-package"></i>
                <div>Items</div>
              </Link>
            </li>

            <li className="menu-item">
              <button className="menu-link" onClick={logout}>
                <i className="menu-icon tf-icons bx bx-log-out"></i>
                <div>Logout</div>
              </button>
            </li>
          </ul>
        </aside>

        {/* PAGE CONTENT */}
        <div className="layout-page">
          {/* NAVBAR */}
          <nav className="layout-navbar navbar navbar-expand bg-navbar-theme">
            <div className="navbar-nav-right d-flex align-items-center">
              <span className="ms-auto me-3 fw-semibold">Welcome</span>
            </div>
          </nav>

          {/* MAIN CONTENT */}
          <div className="content-wrapper p-4">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
