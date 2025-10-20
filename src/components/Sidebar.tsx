// import React from "react";
// import { Nav } from "react-bootstrap";

// const Sidebar: React.FC = () => {
//   return (
//     <div className="d-flex flex-column bg-secondary text-white p-3" style={{ width: "240px", height: "100vh" }}>
//       <h4 className="text-center mb-4 fw-bold">Gidanbu</h4>
//       <Nav className="flex-column gap-2">
//         <Nav.Link className="text-white">Dashboard</Nav.Link>
//         <Nav.Link className="text-white">Statistics</Nav.Link>
//         <Nav.Link className="text-white">Payment</Nav.Link>
//         <Nav.Link className="text-white">Transactions</Nav.Link>
//         <Nav.Link className="text-white">Products</Nav.Link>
//         <Nav.Link className="text-white">Customers</Nav.Link>
//         <Nav.Link className="text-white">Messages</Nav.Link>
//         <Nav.Link className="text-white">Settings</Nav.Link>
//         <Nav.Link className="text-white">Logout</Nav.Link>
//       </Nav>
//     </div>
//   );
// };

// export default Sidebar;





// import React from "react";

// const Sidebar: React.FC = () => {
//   return (
//     <aside className="sidebar d-flex flex-column p-3">
//       <div className="brand d-flex align-items-center mb-4">
//         <div className="logo me-2">🏠</div>
//         <div className="fs-5 fw-bold">GIDANBU</div>
//       </div>

//       <nav className="nav flex-column">
//         <button className="nav-item active btn btn-ghost d-flex align-items-center">
//           <i className="bi bi-grid-fill me-3"></i> Dashboard
//         </button>
//         <button className="nav-item btn btn-ghost d-flex align-items-center">
//           <i className="bi bi-bar-chart-line-fill me-3"></i> Statistics
//         </button>
//         <button className="nav-item btn btn-ghost d-flex align-items-center">
//           <i className="bi bi-currency-dollar me-3"></i> Payment
//         </button>
//         <button className="nav-item btn btn-ghost d-flex align-items-center">
//           <i className="bi bi-wallet2 me-3"></i> Transactions
//         </button>
//         <button className="nav-item btn btn-ghost d-flex align-items-center">
//           <i className="bi bi-box-seam me-3"></i> Products
//         </button>
//         <button className="nav-item btn btn-ghost d-flex align-items-center">
//           <i className="bi bi-people-fill me-3"></i> Customer
//         </button>
//         <button className="nav-item btn btn-ghost d-flex align-items-center mt-auto">
//           <i className="bi bi-gear-fill me-3"></i> Settings
//         </button>
//         <button className="nav-item btn btn-ghost d-flex align-items-center mt-2">
//           <i className="bi bi-box-arrow-right me-3"></i> Logout
//         </button>
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;





import React from "react";
import { NavLink } from "react-router-dom";
import {
  BarChart2,
  ShoppingBag,
  PlusSquare,
  ClipboardList,
  Users,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";

const Sidebar: React.FC = () => {
  return (
    <div className="sidebar bg-dark text-white vh-100 p-3">
      <h4 className="mb-4 fw-bold text-uppercase">Gidanbu</h4>

      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link d-flex align-items-center text-white ${
                isActive ? "active bg-secondary rounded" : ""
              }`
            }
          >
            <BarChart2 className="me-2" size={18} />
            Dashboard
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center text-white ${
                isActive ? "active bg-secondary rounded" : ""
              }`
            }
          >
            <ShoppingBag className="me-2" size={18} />
            Products
          </NavLink>
        </li>

        {/* ✅ Add Product */}
        <li className="nav-item mb-2">
          <NavLink
            to="/add-product"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center text-white ${
                isActive ? "active bg-secondary rounded" : ""
              }`
            }
          >
            <PlusSquare className="me-2" size={18} />
            Add Product
          </NavLink>
        </li>

        {/* ✅ Orders */}
        <li className="nav-item mb-2">
          <NavLink
            to="/Orders"
            className={({ isActive }) =>
              `nav-link d-flex align-items-center text-white ${
                isActive ? "active bg-secondary rounded" : ""
              }`
            }
          >
            <ClipboardList className="me-2" size={18} />
            Orders
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <NavLink
            to="/Customers"
            className="nav-link d-flex align-items-center text-white"
          >
            <Users className="me-2" size={18} />
            Customers
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <NavLink
            to="/messages"
            className="nav-link d-flex align-items-center text-white"
          >
            <MessageSquare className="me-2" size={18} />
            Messages
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <NavLink
            to="/settings"
            className="nav-link d-flex align-items-center text-white"
          >
            <Settings className="me-2" size={18} />
            Settings
          </NavLink>
        </li>

        <li className="nav-item mb-2">
          <NavLink
            to="/logout"
            className="nav-link d-flex align-items-center text-white"
          >
            <LogOut className="me-2" size={18} />
            Logout
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
