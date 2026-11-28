
import { useState } from "react";
import Register from "./pages/register";
import Login from "./pages/login";
import Profile from "./pages/profile";
import Dashboard from "./pages/Dashboard";
import FindSize from "./pages/FindSize";
import History from "./pages/History";

function App() {
  const [page, setPage] = useState("register");

  const handleLoginSuccess = () => {
    setPage("profile");
  };

  return (
    <div>
      {page === "register" && (
  <Register onLogin={() => setPage("login")} />
)}

      {page === "login" && (
  <Login
    onLoginSuccess={handleLoginSuccess}
    onRegister={() => setPage("register")}
  />
)}

      {page === "profile" && (
        <Profile onProfileSaved={() => setPage("dashboard")} />
      )}

      {page === "dashboard" && (
        <Dashboard
          onEditMeasurements={() => setPage("profile")}
          onFindSize={() => setPage("findsize")}
          onViewHistory={() => setPage("history")}
          onLogout={() => {
            sessionStorage.removeItem("token");
            setPage("login");
          }}
        />
      )}

      {page === "findsize" && (
        <FindSize onBack={() => setPage("dashboard")} />
      )}

      {page === "history" && (
        <History onBack={() => setPage("dashboard")} />
      )}

      {page === "login" && (
        <p>
          Don't have an account?{" "}
          <button onClick={() => setPage("register")}>
            Register
          </button>
        </p>
      )}
    </div>
  );
}

export default App;
