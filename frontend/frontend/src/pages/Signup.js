import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await API.post("/auth/signup", form);
      alert("Registered Successfully 🎉");
      navigate("/");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="card signup-card shadow-lg p-4">
        <h3 className="text-center mb-4">Create Account 🚀</h3>

        <form onSubmit={handleSubmit} noValidate>
          {/* Name */}
          <input
            className={`form-control mb-1 ${errors.name ? "is-invalid" : ""}`}
            placeholder="Name"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          {errors.name && (
            <div className="invalid-feedback d-block">
              {errors.name}
            </div>
          )}

          {/* Email */}
          <input
            className={`form-control mb-1 mt-3 ${
              errors.email ? "is-invalid" : ""
            }`}
            type="email"
            placeholder="Email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          {errors.email && (
            <div className="invalid-feedback d-block">
              {errors.email}
            </div>
          )}

          {/* Password */}
          <div className="input-group mt-3">
            <input
              className={`form-control ${
                errors.password ? "is-invalid" : ""
              }`}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i
                className={`bi ${
                  showPassword ? "bi-eye-slash" : "bi-eye"
                }`}
              ></i>
            </button>
          </div>
          {errors.password && (
            <div className="invalid-feedback d-block">
              {errors.password}
            </div>
          )}

          <button className="btn btn-success w-100 mt-4 signup-btn">
            Register
          </button>

          <p className="mt-3 text-center">
            Already have account? <Link to="/">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;