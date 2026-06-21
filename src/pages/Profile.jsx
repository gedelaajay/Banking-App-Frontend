import React from "react";
import Navbar from "../components/Navbar";

function Profile() {

  const user = {
    name: "John",
    email: "john@gmail.com",
    phone: "9876543210"
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="card p-4">

          <h2>Profile</h2>

          <hr />

          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Phone:</strong> {user.phone}
          </p>

        </div>

      </div>
    </>
  );
}

export default Profile;