import React, {
  useEffect,
  useState
} from "react";

import Navbar from "../components/Navbar.jsx";
import API from "../services/api";

function History() {

  const [transactions,
    setTransactions] =
    useState([]);

  useEffect(() => {

    API.get(
      "/transactions/history"
    )
    .then((response) => {

      setTransactions(
        response.data
      );

    })
    .catch((error) => {

      console.log(error);

    });

  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">

        <div className="history-card">

          <h2>
            Transaction History
          </h2>

          <table
            className="table table-bordered table-hover"
          >

            <thead>

              <tr>
                <th>ID</th>
                <th>Sender</th>
                <th>Receiver</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>

            </thead>

            <tbody>

              {transactions.map(
                (t) => (

                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.senderAccount}</td>
                  <td>{t.receiverAccount}</td>
                  <td>₹ {t.amount}</td>
                  <td>{t.transactionDate}</td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default History;