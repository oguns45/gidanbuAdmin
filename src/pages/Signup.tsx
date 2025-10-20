import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";

const Signup: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const apiBaseUrl = "http://localhost:5000/api/auth/signup";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const response = await axios.post(apiBaseUrl, { name, email, password });
      if (response.status === 201) {
        alert("Signup successful! Please log in.");
        navigate("/login");
      }
    } catch (err) {
      setError("Error creating account. Try again.");
    }
  };

  return (
    <div className="container vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100">
        <div className="col-md-6 offset-md-3">
          <div className="card p-4 shadow-lg border-0 bg-light">
            <h2 className="text-center mb-4">Create an Account</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3 position-relative">
                <input
                  type="text"
                  className="form-control rounded-pill ps-4"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <FaUser className="position-absolute top-50 end-0 me-3 translate-middle-y text-muted" />
              </div>
              <div className="mb-3 position-relative">
                <input
                  type="email"
                  className="form-control rounded-pill ps-4"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <FaEnvelope className="position-absolute top-50 end-0 me-3 translate-middle-y text-muted" />
              </div>
              <div className="mb-3 position-relative">
                <input
                  type="password"
                  className="form-control rounded-pill ps-4"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <FaLock className="position-absolute top-50 end-0 me-3 translate-middle-y text-muted" />
              </div>
              <div className="mb-3 position-relative">
                <input
                  type="password"
                  className="form-control rounded-pill ps-4"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <FaLock className="position-absolute top-50 end-0 me-3 translate-middle-y text-muted" />
              </div>
              {error && <p className="text-danger text-center">{error}</p>}
              <button type="submit" className="btn btn-primary w-100 rounded-pill">
                Sign Up
              </button>
              <div className="text-center mt-3">
                <p>Already have an account? <a href="/login" className="text-decoration-none">Login</a></p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
