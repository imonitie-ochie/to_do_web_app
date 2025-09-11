import React, { useState, useEffect } from "react";

function Users() {
  const [users, setUsers] = useState([]);   // state for API data
  const [loading, setLoading] = useState(true); // state for loading
  const [error, setError] = useState(null); // state for errors

  useEffect(() => {
    // call API when component mounts
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // [] means run only once when component mounts

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Users List</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name} - {u.email}</li>
        ))}
      </ul>
    </div>
  );
}

export default Users;
