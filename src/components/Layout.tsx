// import React from "react";
// import Sidebar from "./Sidebar";
// import Header from "./Header";
// import DashboardPage from "../pages/DashboardPage";

// const Layout: React.FC = () => {
//   return (
//     <div className="gidanbu-app d-flex">
//       <Sidebar />
//       <div className="main-content flex-grow-1">
//         <Header />
//         <div className="content-area p-4">
//           <DashboardPage />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Layout;
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import DashboardPage from "../pages/DashboardPage";
import ProductList from "../pages/ProductList";
import { Routes, Route } from "react-router-dom";
import "./Layout.css";
import CreateProduct from "./CreateProduct";
import SettingsPage from "./SettingsPage";
import OrdersPage from "./OrdersPage";
import Logout from "../pages/Logout";
import CustomersPage from "./CustomersPage";

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={`layout-container ${sidebarOpen ? "sidebar-open" : ""}`}>
      {/* ✅ Sidebar */}
      <aside className={`sidebar-container ${sidebarOpen ? "open" : ""}`}>
        <Sidebar />
      </aside>

      {/* ✅ Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* ✅ Main content area */}
      <div className="main-container">
        {/* ✅ Pass toggle function to Header */}
        <header className="header-container">
          <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        </header>

        <main className="content-scroll-area p-3 p-md-4">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/add-product" element={<CreateProduct />} />
            <Route path="/Settings" element={<SettingsPage />} />
            <Route path="/Orders" element={<OrdersPage />} />
            <Route path="/Customers" element={<CustomersPage />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Layout;
