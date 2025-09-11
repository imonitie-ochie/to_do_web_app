// import { useState } from "react";
// import Login from "./Login";
// import Register from "./Register";
// import Home from "./Home";
// import "./App.css";

// export default function App() {
//   const [page, setPage] = useState("login");
//   const [user, setUser] = useState(null);

//   if (user) {
//     return <Home user={user} onLogout={() => setUser(null)} />;
//   }

//   return (
//     <div className="container">
//       {page === "login" ? (
//         <Login onSwitch={() => setPage("register")} onLogin={setUser} />
//       ) : (
//         <Register onSwitch={() => setPage("login")} onRegister={setUser} />
//       )}
//     </div>
//   );
// }