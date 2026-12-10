
import { useState } from "react";
import { Link } from "react-router-dom";
import { UserRound, Mail, Phone, MapPin, Save } from "lucide-react";


export default function Profile() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
    about: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setMessage(
      "Profile details are ready. Connect your backend API to save your profile."
    );
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-heading">
          <div className="profile-avatar">
            <UserRound size={34} />
          </div>

          <div>
            <h1>My Profile</h1>
            <p>Manage your personal and professional information.</p>
          </div>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>
          <div className="profile-section-title">
            <h2>Personal Information</h2>
            <p>Keep your profile details up to date.</p>
          </div>

          <div className="profile-grid">
            <div className="profile-field">
              <label htmlFor="fullName">
                <UserRound size={16} />
                Full Name *
              </label>

              <input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="email">
                <Mail size={16} />
                Email Address *
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="phone">
                <Phone size={16} />
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="profile-field">
              <label htmlFor="location">
                <MapPin size={16} />
                Location
              </label>

              <input
                id="location"
                name="location"
                type="text"
                placeholder="Your city or location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="profile-field">
            <label htmlFor="skills">Skills</label>

            <input
              id="skills"
              name="skills"
              type="text"
              placeholder="React, Node.js, MongoDB..."
              value={formData.skills}
              onChange={handleChange}
            />
          </div>

          <div className="profile-field">
            <label htmlFor="about">About Me</label>

            <textarea
              id="about"
              name="about"
              rows="5"
              placeholder="Write a short introduction about yourself..."
              value={formData.about}
              onChange={handleChange}
            />
          </div>

          {message && (
            <p className="profile-message">{message}</p>
          )}

          <div className="profile-actions">
            <Link to="/dashboard" className="profile-cancel">
              Cancel
            </Link>

            <button type="submit" className="profile-save">
              <Save size={18} />
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
