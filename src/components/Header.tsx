// import React from "react";
// import { useTheme } from "../context/ThemeContext";
// import { Button } from "react-bootstrap";
// import { Sun, Moon } from "lucide-react";

// const Header: React.FC = () => {
//   const { darkMode, toggleTheme } = useTheme();

//   return (
//     <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
//       <h5 className="fw-bold">Dashboard</h5>
//       <Button variant={darkMode ? "light" : "dark"} onClick={toggleTheme}>
//         {darkMode ? <Sun size={18} /> : <Moon size={18} />}
//       </Button>
//     </div>
//   );
// };

// export default Header;




// src/components/Header.tsx
import React, { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useGlobalContext } from "../context/globalContext";

// ✅ Add props type
interface HeaderProps {
  onToggleSidebar?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const { dark, toggle } = useTheme();
  const { orders } = useGlobalContext();
  const [dateRange, setDateRange] = useState<string>("");

  useEffect(() => {
    if (orders && orders.length > 0) {
      const sorted = [...orders].sort(
        (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
      const firstOrderDate = new Date(sorted[0].createdAt);
      const today = new Date();
      const formatDate = (d: Date) =>
        d.toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        });
      setDateRange(`${formatDate(firstOrderDate)} - ${formatDate(today)}`);
    } else {
      const today = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
      setDateRange(`N/A - ${today}`);
    }
  }, [orders]);

  return (
    <header
      className={`app-header d-flex flex-wrap align-items-center justify-content-between px-3 py-3 shadow-sm ${
        dark ? "bg-dark text-light" : "bg-light text-dark"
      }`}
      style={{ position: "sticky", top: 0, zIndex: 1000 }}
    >
      {/* Left Section */}
      <div className="d-flex align-items-center flex-grow-1 flex-sm-grow-0 gap-2">
        {/* ✅ Sidebar toggle button (for mobile) */}
        {onToggleSidebar && (
          <button
            className="btn btn-outline-secondary btn-sm d-sm-none"
            onClick={onToggleSidebar}
          >
            <i className="bi bi-list"></i>
          </button>
        )}
        <h5 className="mb-0 fw-bold text-truncate">Dashboard</h5>
      </div>

      {/* Right Section */}
      <div className="d-flex align-items-center gap-2 mt-2 mt-sm-0 flex-wrap justify-content-end">
        <div
          className="date-range btn btn-outline-secondary btn-sm d-flex align-items-center"
          style={{ whiteSpace: "nowrap" }}
        >
          <span className="me-1">{dateRange}</span>
          <i className="bi bi-chevron-down small"></i>
        </div>

        <button
          className={`btn btn-sm theme-toggle rounded-circle ${
            dark ? "btn-light text-dark" : "btn-dark text-light"
          }`}
          onClick={toggle}
          aria-label="Toggle theme"
          style={{
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {dark ? (
            <i className="bi bi-sun-fill"></i>
          ) : (
            <i className="bi bi-moon-fill"></i>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
