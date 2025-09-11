import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/user_api";  // ✅ make sure file exists and path is correct

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // ✅ call your API
      const response = await loginUser(loginData);

      // Assuming API returns { message, user }
      setMessage(`✅ ${response.message}`);
      onLogin(response.user); // update App state
      navigate("/"); // go home
    } catch (err) {
      setMessage("❌ Login failed");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <>
      <h2 className="title">Login</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="todo-input"
          value={loginData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="todo-input"
          value={loginData.password}
          onChange={handleChange}
          required
        />
        <button type="submit" className="add-button">Login</button>
      </form>
      {message && <p>{message}</p>}
      <p className="switch-text">
        Don’t have an account?{" "}
        <span className="switch-link" onClick={() => navigate("/register")}>
          Register
        </span>
      </p>
    </>
  );
}
