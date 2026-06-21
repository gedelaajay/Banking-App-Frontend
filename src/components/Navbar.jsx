import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">

        <Link className="navbar-brand" to="/dashboard">
          Banking App
        </Link>

        <div>
          <Link className="btn btn-outline-light me-2" to="/transfer">
            Transfer
          </Link>

          <Link className="btn btn-outline-light me-2" to="/history">
            History
          </Link>

          <Link className="btn btn-outline-light" to="/profile">
            Profile
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;