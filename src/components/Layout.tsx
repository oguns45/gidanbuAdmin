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


import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import DashboardPage from "../pages/DashboardPage";
import ProductList from "../pages/ProductList";
import { Routes, Route } from "react-router-dom";
import "./Layout.css"; // ✅ Import the CSS below
import CreateProduct from "./CreateProduct";
import SettingsPage from "./SettingsPage";
import OrdersPage from "./OrdersPage";
import Logout from "../pages/Logout";
import CustomersPage from "./CustomersPage";

const Layout: React.FC = () => {
  return (
    <div className="layout-container d-flex">
      {/* ✅ Fixed Sidebar */}
      <aside className="sidebar-container">
        <Sidebar />
      </aside>

      {/* ✅ Main content area */}
      <div className="main-container d-flex flex-column">
        {/* ✅ Fixed Header */}
        <header className="header-container">
          <Header />
        </header>

        {/* ✅ Scrollable content */}
        <main className="content-scroll-area p-4">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/add-product" element={<CreateProduct />} />
            <Route path="/Settings" element={<SettingsPage/>} />

            <Route path="/Orders" element={<OrdersPage/>} />
            <Route path="/Customers" element={<CustomersPage />} />
            <Route path="/logout" element={<Logout />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Layout;

