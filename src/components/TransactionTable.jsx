import React from "react";

function TransactionTable({ transactions }) {
  return (
    <table className="table table-bordered">

      <thead>
        <tr>
          <th>ID</th>
          <th>Receiver</th>
          <th>Amount</th>
          <th>Date</th>
        </tr>
      </thead>

      <tbody>

        {transactions.map((t) => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.receiver}</td>
            <td>₹ {t.amount}</td>
            <td>{t.date}</td>
          </tr>
        ))}

      </tbody>

    </table>
  );
}

export default TransactionTable;