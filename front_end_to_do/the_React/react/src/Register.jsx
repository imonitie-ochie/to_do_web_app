import { useState } from "react";

export default function Register({ onSwitch, onRegister }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && password) {
      onRegister({ name, email });
    }
  };

  return (
    <>
      <h2 className="title">Register</h2>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          className="todo-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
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
        <button type="submit" className="add-button">Register</button>
      </form>
      <p className="switch-text">
        Already have an account?{" "}
        <span className="switch-link" onClick={onSwitch}>
          Login
        </span>
      </p>
    </>
  );
}
