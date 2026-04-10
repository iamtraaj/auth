import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Login = () => {
  const { login, currentUser } = useAuth();
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (currentUser) navigate("/dashboard");
  }, [currentUser, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = login(identifier, password);
    if (user) navigate("/dashboard");
    else alert("Invalid credentials!");
  };

  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-dark">
      <div
        className="card p-4 shadow"
        style={{
          width: "350px",
          backgroundColor: "#1e1e1e",
          color: "white",
          borderRadius: "10px",
        }}
      >
        <h3 className="text-center mb-4">Log in</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-2 rounded-3"
            placeholder="Mobile number, username or email"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
          />

          <input
            type="password"
            className="form-control mb-3 rounded-3"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="btn btn-primary w-100 mb-2 rounded-3">
            Log In
          </button>
        </form>

        <div className="text-center mb-2">
          <a href="#" className="text-decoration-none text-light">
            Forgot password?
          </a>
        </div>

        <hr className="bg-secondary" />

        <div className="text-center">
          <span>Don't have an account? </span>
          <a href="/signup" className="text-decoration-none text-primary">
            Create new account
          </a>
        </div>
      </div>
    </div>
  );
};
