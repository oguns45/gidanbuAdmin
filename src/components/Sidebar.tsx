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



// src/components/Sidebar.tsx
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

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen = false, onClose }) => {
  return (
    <>
      {/* Backdrop for mobile when sidebar open */}
      {isOpen && (
        <div
          className="sidebar-backdrop d-md-none position-fixed top-0 start-0 w-100 h-100"
          style={{ background: "rgba(0,0,0,0.45)", zIndex: 1040 }}
          onClick={onClose}
        />
      )}

      <aside
        className="sidebar p-3 position-fixed top-0 start-0 vh-100 bg-dark text-white"
        style={{
          width: 250,
          zIndex: 1050,
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 280ms ease",
        }}
      >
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
              onClick={onClose}
            >
              <BarChart2 className="me-2" size={18} />
              Dashboard
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink to="/products" className={({ isActive }) =>
                `nav-link d-flex align-items-center text-white ${isActive ? "active bg-secondary rounded" : ""}`
              } onClick={onClose}>
              <ShoppingBag className="me-2" size={18} /> Products
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink to="/add-product" className={({ isActive }) =>
                `nav-link d-flex align-items-center text-white ${isActive ? "active bg-secondary rounded" : ""}`
              } onClick={onClose}>
              <PlusSquare className="me-2" size={18} /> Add Product
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink to="/orders" className={({ isActive }) =>
                `nav-link d-flex align-items-center text-white ${isActive ? "active bg-secondary rounded" : ""}`
              } onClick={onClose}>
              <ClipboardList className="me-2" size={18} /> Orders
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink to="/customers" className="nav-link d-flex align-items-center text-white" onClick={onClose}>
              <Users className="me-2" size={18} /> Customers
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink to="/messages" className="nav-link d-flex align-items-center text-white" onClick={onClose}>
              <MessageSquare className="me-2" size={18} /> Messages
            </NavLink>
          </li>

          <li className="nav-item mb-2">
            <NavLink to="/settings" className="nav-link d-flex align-items-center text-white" onClick={onClose}>
              <Settings className="me-2" size={18} /> Settings
            </NavLink>
          </li>

          <li className="nav-item mb-2 mt-auto">
            <NavLink to="/logout" className="nav-link d-flex align-items-center text-white" onClick={onClose}>
              <LogOut className="me-2" size={18} /> Logout
            </NavLink>
          </li>
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
