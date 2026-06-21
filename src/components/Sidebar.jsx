import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-light p-3"
      style={{
        width: "220px",
        minHeight: "100vh"
      }}
    >
      <h4>Menu</h4>

      <ul className="list-group">

        <Link
          className="list-group-item"
          to="/dashboard"
        >
          Dashboard
        </Link>

        <Link
          className="list-group-item"
          to="/transfer"
        >
          Transfer Money
        </Link>

        <Link
          className="list-group-item"
          to="/history"
        >
          Transactions
        </Link>

        <Link
          className="list-group-item"
          to="/profile"
        >
          Profile
        </Link>

      </ul>
    </div>
  );
}

export default Sidebar;