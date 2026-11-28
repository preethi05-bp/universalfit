
import { useState } from "react";
import API from "../api/axios";

function Login({ onLoginSuccess, onRegister }) {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("login/", formData);

      sessionStorage.setItem("token", response.data.token);

      setMessage("Login successful! Welcome to UniversalFit.");
onLoginSuccess();
    } catch (error) {
      setMessage(
        JSON.stringify(error.response?.data || "Login failed")
      );
    }
  };

  return (
    <div className="login-page">
      <header className="login-header">
  <h2 className="brand-logo">UniversalFit<span>.</span></h2>

  <p className="eyebrow">WELCOME BACK</p>
  <h1>Login to your account.</h1>
  <p>Continue your journey towards finding your perfect fit.</p>
</header>

      <form className="login-form" onSubmit={handleSubmit}>
        <input
          className="login-input"
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          className="login-input"
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

       <button type="submit" className="login-btn">
  Login to My Account →
</button>
      </form>
      <p className="login-register-link">
  Don't have an account?{" "}
  <button type="button" onClick={onRegister}>
    Register
  </button>
</p>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Login;
