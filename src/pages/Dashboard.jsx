import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import API from "../services/api";

function Dashboard() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const email =
      localStorage.getItem("email");

    if(email){

      API.get(`/account/${email}`)
        .then((response) => {

          setUser(response.data);

        })
        .catch((error) => {

          console.log(error);

        });

    }

  }, []);

  return (
    <>
      <Navbar />

      <div className="container dashboard-container">

        <div className="row">

          <div className="col-md-6">

            <div className="account-card">

              <h4>Account Number</h4>

              <h3>
                {user
                  ? user.accountNumber
                  : "Loading..."}
              </h3>

              <div className="balance">

                ₹
                {user
                  ? user.balance
                  : "0"}

              </div>

            </div>

          </div>

          <div className="col-md-3">

            <div className="stats-card">

              <h4>Total Balance</h4>

              <h2>

                ₹
                {user
                  ? user.balance
                  : "0"}

              </h2>

            </div>

          </div>

          <div className="col-md-3">

            <div className="stats-card">

              <h4>Account Holder</h4>

              <h2>

                {user
                  ? user.fullName
                  : "Loading"}

              </h2>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;