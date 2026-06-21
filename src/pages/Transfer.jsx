import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import API from "../services/api";

function Transfer() {

  const [senderAccount, setSenderAccount] =
    useState("");

  const [receiverAccount, setReceiverAccount] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const handleTransfer = async (e) => {

    e.preventDefault();

    try {

      const response =
        await API.post(
          "/transactions/transfer",
          {
            senderAccount,
            receiverAccount,
            amount
          }
        );

      alert(response.data);

      setSenderAccount("");
      setReceiverAccount("");
      setAmount("");

    } catch (error) {

      console.log(error);

      alert("Transfer Failed");

    }

  };

  return (
    <>
      <Navbar />

      <div className="container">

        <div className="transfer-card">

          <h2>Money Transfer</h2>

          <form onSubmit={handleTransfer}>

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Sender Account"
              value={senderAccount}
              onChange={(e) =>
                setSenderAccount(
                  e.target.value
                )
              }
              required
            />

            <input
              type="text"
              className="form-control mb-3"
              placeholder="Receiver Account"
              value={receiverAccount}
              onChange={(e) =>
                setReceiverAccount(
                  e.target.value
                )
              }
              required
            />

            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter Amount"
              value={amount}
              onChange={(e) =>
                setAmount(
                  e.target.value
                )
              }
              required
            />

            <button
              type="submit"
              className="btn-transfer"
            >
              Transfer Money
            </button>

          </form>

        </div>

      </div>
    </>
  );
}

export default Transfer;