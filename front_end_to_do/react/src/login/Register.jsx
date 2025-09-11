import { useState } from "react";
import { signupUser } from "../api/user_api";

export default function Register({ onSwitch, onRegister }) {
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      try {
        const result = await signupUser(formData);
        setMessage(`✅ ${result.message}`);
        console.log("User:", result.user);
        if (onRegister) onRegister(result.user);
      } catch (err) {
        setMessage("❌ Signup failed");
        console.error(err.response?.data || err.message);
      }
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.fullname.trim()) newErrors.username = "Username is required";
    if (!formData.email.includes("@")) newErrors.email = "Valid email is required";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    return newErrors;
  };

  return (
    <>
      <h2 className="title">Register</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          className="todo-input"
          value={formData.username}
          onChange={handleChange}
          required
        />
        {errors.username && <p className="error">{errors.username}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="todo-input"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="todo-input"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit" className="add-button">Register</button>
      </form>

      {message && <p>{message}</p>}

      <p className="switch-text">
        Already have an account?{" "}
        <span className="switch-link" onClick={onSwitch}>
          Login
        </span>
      </p>
    </>
  );
}
