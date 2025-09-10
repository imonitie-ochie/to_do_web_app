import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";

import Login from "./login/Login";
import Register from "./login/Register";
import Home from "./Home";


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
