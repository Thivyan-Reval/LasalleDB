import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("lasalle_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [page, setPage] = useState("login");

  const handleLoginSuccess = (user) => {
    localStorage.setItem("lasalle_user", JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("lasalle_user");
    setCurrentUser(null);
    setPage("login");
  };

  if (!currentUser) {
    if (page === "register") {
      return <Register goToLogin={() => setPage("login")} />;
    }
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        goToRegister={() => setPage("register")}
      />
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "2rem auto", fontFamily: "system-ui, sans-serif", padding: "0 1rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ margin: 0 }}>La Salle DB</h1>
          <div style={{ color: "#555", fontSize: 14 }}>
            Signed in as <b>{currentUser.firstName} {currentUser.lastName}</b> ({currentUser.role})
          </div>
        </div>
        <button onClick={handleLogout} style={{ padding: "6px 12px", cursor: "pointer" }}>
          Logout
        </button>
      </div>
    </div>
  );
}