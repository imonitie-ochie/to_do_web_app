import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";
import "./App.css";

const App = () => {
  const [user, setUser] = useState(null);

  return (
  
      <Routes>
        {/* Home (only when logged in) */}
        <Route
          path="/"
          element={
            user ? (
              <Home user={user} onLogout={() => setUser(null)} />
            ) : (
              <Login onSwitch={() => {}} onLogin={setUser} />
            )
          }
        />

        {/* Login route */}
        <Route
          path="/login"
          element={<Login onSwitch={() => {}} onLogin={setUser} />}
        />

        {/* Register route */}
        <Route
          path="/register"
          element={<Register onSwitch={() => {}} onRegister={setUser} />}
        />
      </Routes>
   
  );
};

export default App;
