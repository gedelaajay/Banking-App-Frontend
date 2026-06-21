import React from "react";

function AccountCard({ balance, accountNumber }) {
  return (
    <div className="card shadow p-3">

      <h4>Account Details</h4>

      <hr />

      <h5>Account Number</h5>
      <p>{accountNumber}</p>

      <h5>Available Balance</h5>
      <h3>₹ {balance}</h3>

    </div>
  );
}

export default AccountCard;