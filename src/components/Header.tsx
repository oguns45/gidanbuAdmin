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

const Header: React.FC = () => {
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
      className={`app-header d-flex align-items-center justify-content-between px-4 py-3 ${
        dark ? "bg-dark text-light" : "bg-light text-dark"
      }`}
    >
      <div>
        <h4 className="mb-0 fw-bold">Dashboard</h4>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="date-range btn btn-outline-secondary btn-sm">
          {dateRange} <i className="bi bi-chevron-down"></i>
        </div>
        <button
          className={`btn btn-sm theme-toggle ${
            dark ? "btn-light" : "btn-dark"
          }`}
          onClick={toggle}
          aria-label="Toggle theme"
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
