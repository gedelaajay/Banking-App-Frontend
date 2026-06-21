import React, { useState } from "react";
import API from "../services/api";

function Register() {

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const registerUser = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post(
        "/auth/register",
        user
      );

      console.log(response.data);

      alert("Registration Successful");

      setUser({
        fullName: "",
        email: "",
        password: ""
      });

    } catch (error) {

      console.log(error);

      alert("Registration Failed");

    }
  };

  return (
    <div className="page-bg">

      <div className="form-card">

        <h2>Create Account</h2>

        <form onSubmit={registerUser}>

          <input
            type="text"
            className="form-control"
            name="fullName"
            placeholder="Enter Full Name"
            value={user.fullName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            className="form-control"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            className="form-control"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="form-btn"
          >
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

export default Register;