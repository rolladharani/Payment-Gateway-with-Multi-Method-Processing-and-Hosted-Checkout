import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    async function fetchPayments() {
      try {
        const res = await fetch("http://localhost:8000/api/v1/payments", {
          headers: {
            "X-Api-Key": "key_test_abc123",
            "X-Api-Secret": "secret_test_xyz789",
          },
        });

        const data = await res.json();
        setPayments(data);
      } catch (err) {
        console.error("Failed to load payments", err);
      }
    }

    fetchPayments();
  }, []);

  const totalTransactions = payments.length;

  const successfulPayments = payments.filter(
    (p) => p.status === "success"
  );

  const totalAmount = successfulPayments.reduce(
    (sum, p) => sum + p.amount,
    0
  );

  const successRate =
    totalTransactions === 0
      ? 0
      : Math.round(
          (successfulPayments.length / totalTransactions) * 100
        );

  return (
    <div style={{ padding: "40px" }} data-test-id="dashboard">
      <h2>Merchant Dashboard</h2>

      <div data-test-id="api-credentials">
        <div>
          <label>API Key</label>
          <div data-test-id="api-key">key_test_abc123</div>
        </div>

        <br />

        <div>
          <label>API Secret</label>
          <div data-test-id="api-secret">secret_test_xyz789</div>
        </div>
      </div>

      <br /><br />

      <div data-test-id="stats-container">
        <div data-test-id="total-transactions">
          {totalTransactions}
        </div>

        <div data-test-id="total-amount">
          ₹{(totalAmount / 100).toFixed(2)}
        </div>

        <div data-test-id="success-rate">
          {successRate}%
        </div>
      </div>

      <br /><br />

      <button
        data-test-id="view-transactions"
        onClick={() => navigate("/dashboard/transactions")}
      >
        View Transactions
      </button>
    </div>
  );
}
