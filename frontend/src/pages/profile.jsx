
import { useState, useEffect } from "react";
import API from "../api/axios";

function Profile({ onProfileSaved }) {
  const [measurements, setMeasurements] = useState({
    height: "",
    shoulder: "",
    chest: "",
    bust: "",
    underbust: "",
    neck: "",
    arm_length: "",
    waist: "",
    hip: "",
    thigh: "",
    inseam: "",
    outseam: "",
    fit_preference: "regular",
  });

  const [message, setMessage] = useState("");

useEffect(() => {
  const fetchProfile = async () => {
    try {
      const token = sessionStorage.getItem("token");

      const response = await API.get("profile/", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      setMeasurements((prev) => ({
  ...prev,
  ...Object.fromEntries(
    Object.entries(response.data).map(([key, value]) => [
      key,
      value ?? "",
    ])
  ),
}));
    } catch (error) {
      console.log("Unable to load profile", error);
    }
  };

  fetchProfile();
}, []);

  const handleChange = (e) => {
    setMeasurements({
      ...measurements,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = sessionStorage.getItem("token");

      await API.put("profile/", measurements, {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      setMessage("Measurements saved successfully!");
      onProfileSaved();
    } catch (error) {
      setMessage(
        JSON.stringify(error.response?.data || "Unable to save measurements")
      );
    }
  };

  return (
  <div className="profile-page">
     <nav className="profile-nav">
  <h2 className="brand-logo">UniversalFit<span>.</span></h2>

  <button
    type="button"
    className="back-btn"
    onClick={onProfileSaved}
  >
    Continue to Dashboard →
  </button>
</nav>

<header className="profile-header">
  <p className="eyebrow">YOUR PERSONAL PROFILE</p>
  <h1>Your Body Measurements.</h1>
  <p>
    Add your measurements once and discover your perfect fit
    across different brands.
  </p>
</header>

      <form className="profile-form" onSubmit={handleSubmit}>
        {Object.entries(measurements).map(([key, value]) =>
          key !== "fit_preference" ? (
            <div className="measurement-field" key={key}>
              <label htmlFor={key}>
                {key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())}
              </label>
              <input
                id={key}
                type="number"
                name={key}
                value={value}
                onChange={handleChange}
                min="0"
                step="0.1"
              />
            </div>
          ) : null
        )}

        <label>Preferred Fit</label>
        <select
          name="fit_preference"
          value={measurements.fit_preference}
          onChange={handleChange}
        >
          <option value="slim">Slim</option>
          <option value="regular">Regular</option>
          <option value="relaxed">Relaxed</option>
          <option value="oversized">Oversized</option>
        </select>

        <button type="submit" className="primary-btn profile-save-btn">
  Save Measurements →
</button>
      </form>

{message && (
  <p className="register-message">{message}</p>
)}    </div>
  );
}

export default Profile;
