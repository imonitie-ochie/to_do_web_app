import { useState } from "react";

export default function Login({ onSwitch, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin({ name: "Demo User", email });
    }
  };

  return (
    <>
      <h2 className="title">Login</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          className="todo-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="todo-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="add-button">Login</button>
      </form>
      <p className="switch-text">
        Don’t have an account?{" "}
        <span className="switch-link" onClick={onSwitch}>
          Register
        </span>
      </p>
    </>
  );
}
