import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">

      <div className="left-panel">

        <h2>Banking App</h2>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>

        <Link to="/dashboard">Dashboard</Link>

        <Link to="/transfer">Transfer</Link>

        <Link to="/history">History</Link>

        <Link to="/profile">Profile</Link>

      </div>

      <div className="right-panel">

        <h1>Secure Banking Application</h1>

        <p>Account Creation</p>
        <p>Money Transfer</p>
        <p>Transaction History</p>
        <p>ACID Transactions</p>

      </div>

    </div>
  );
}

export default Home;