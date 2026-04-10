import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Signup = () => {
  const { signup, currentUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    month: "",
    day: "",
    year: "",
    name: "",
    gender: "",
    username: "",
  });

  useEffect(() => {
    if (currentUser) navigate("/dashboard");
  }, [currentUser, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    signup(form);
    alert("Account created successfully!");
    navigate("/login");
  };

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const years = Array.from(
    { length: 100 },
    (_, i) => new Date().getFullYear() - i,
  );

  return (
    <div className="vh-98 d-flex justify-content-center align-items-center bg-dark">
      <div
        className="card p-4 shadow"
        style={{
          width: "400px",
          backgroundColor: "#1e1e1e",
          color: "white",
          borderRadius: "10px",
        }}
      >
        <h3 className="text-center mb-3">Sign Up</h3>
        <p className="text-center text-light mb-3">
          Create an account to continue
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="form-control mb-2 rounded-3"
            placeholder="Mobile number or email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            className="form-control mb-2 rounded-3"
            placeholder="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {/* Birthday */}
          <label className="form-label mt-2">Birthday</label>
          <div className="d-flex mb-2 gap-2">
            <select
              className="form-select rounded-3"
              name="month"
              value={form.month}
              onChange={handleChange}
              required
            >
              <option value="">Month</option>
              {months.map((m, i) => (
                <option key={i} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              className="form-select rounded-3"
              name="day"
              value={form.day}
              onChange={handleChange}
              required
            >
              <option value="">Day</option>
              {days.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              className="form-select rounded-3"
              name="year"
              value={form.year}
              onChange={handleChange}
              required
            >
              <option value="">Year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <input
            type="text"
            className="form-control mb-2 rounded-3"
            placeholder="Full name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <select
            className="form-select mb-2 rounded-3"
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="text"
            className="form-control mb-2 rounded-3"
            placeholder="Username"
            name="username"
            value={form.username}
            onChange={handleChange}
            required
          />

          <small className="text-light d-block mb-3">
            By signing up, you agree to our Terms and Privacy Policy.
          </small>

          <button
            type="submit"
            className="btn btn-primary w-100 mb-2 rounded-3"
          >
            Sign Up
          </button>
        </form>

        <div className="text-center">
          <button
            className="btn btn-outline-secondary w-100 rounded-3"
            onClick={() => navigate("/login")}
          >
            I already have an account
          </button>
        </div>
      </div>
    </div>
  );
};
