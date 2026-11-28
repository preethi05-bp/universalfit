
import { useState } from "react";
import API from "../api/axios";

function Register({ onLogin }) {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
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
      const response = await API.post("register/", formData);
      setMessage(response.data.message);

      setFormData({
        username: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setMessage(
        JSON.stringify(error.response?.data || "Registration failed")
      );
    }
  };

  return (
    <div className="register-page">
      <header className="register-header">
  <h2 className="brand-logo">UniversalFit<span>.</span></h2>

  <p className="eyebrow">WELCOME TO UNIVERSALFIT</p>
  <h1>Create your account.</h1>
  <p>Find your perfect fit across brands with your personal size assistant.</p>
</header>

     <form className="register-form" onSubmit={handleSubmit}>
        <input
          className="register-input"
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        <input
          className="register-input"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          className="register-input"
          type="password"
          name="password"
          placeholder="Password (minimum 8 characters)"
          value={formData.password}
          onChange={handleChange}
          minLength={8}
          required
        />

       <button type="submit" className="register-btn">
  Create Account →
</button>
      </form>
      <p className="register-login-link">
  Already have an account?{" "}
  <button type="button" onClick={onLogin}>
    Login
  </button>
</p>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;
