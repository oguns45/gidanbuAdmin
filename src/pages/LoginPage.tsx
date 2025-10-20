import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, XCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext"; // ✅ Ensure this hook exists

const Logout: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const { dark } = useTheme(); // ✅ Theme hook

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("id");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  return (
    <div
      className={`d-flex flex-column justify-content-center align-items-center vh-100 vw-100 position-relative ${
        dark ? "bg-dark text-light" : "bg-light text-dark"
      }`}
      style={{ overflow: "hidden" }}
    >
      <div className="text-center">
        <h3 className="fw-bold mb-3">Logout</h3>
        <p className={`mb-4 ${dark ? "text-secondary" : "text-muted"}`}>
          You’re currently signed in. Click below to safely log out of your account.
        </p>
        <button
          className="btn btn-danger d-flex align-items-center px-4 py-2 fw-semibold rounded-3 shadow-sm"
          onClick={() => setShowModal(true)}
        >
          <LogOut size={18} className="me-2" />
          Logout
        </button>
      </div>

      {showModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center fade-in"
          style={{
            backgroundColor: dark
              ? "rgba(0, 0, 0, 0.8)"
              : "rgba(0, 0, 0, 0.55)",
            zIndex: 1050,
          }}
        >
          {/* 🔳 Modal Box */}
          <div
            className={`rounded-4 shadow-lg p-4 text-center scale-in border border-5 ${
              dark
                ? "bg-secondary border-danger text-light"
                : "bg-white border-danger text-dark"
            }`}
            style={{
              width: "400px",
              height: "400px",
              borderRadius: "25px",
              boxShadow: dark
                ? "0 6px 30px rgba(255, 255, 255, 0.1)"
                : "0 6px 30px rgba(0, 0, 0, 0.3)",
            }}
          >
            <XCircle size={60} className="text-danger mx-auto mb-3" />
            <h5 className="fw-bold mb-3">Are you sure you want to log out?</h5>
            <p className={dark ? "text-light opacity-75 mb-4" : "text-muted mb-4"}>
              You’ll need to sign in again to access your dashboard.
            </p>
            <div className="d-flex justify-content-center gap-3 mt-4">
              <button
                className={`btn px-4 fw-semibold ${
                  dark ? "btn-outline-light" : "btn-outline-secondary"
                }`}
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button className="btn btn-danger px-4 fw-semibold" onClick={handleLogout}>
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Logout;
