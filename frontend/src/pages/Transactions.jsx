import React, { useEffect, useState } from "react";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTransactions() {
      try {
        const res = await fetch("http://localhost:8000/api/v1/payments", {
          headers: {
            "X-Api-Key": "key_test_abc123",
            "X-Api-Secret": "secret_test_xyz789",
          },
        });

        const data = await res.json();
        setTransactions(data);
      } catch (err) {
        console.error("Failed to fetch transactions", err);
      } finally {
        setLoading(false);
      }
    }

    fetchTransactions();
  }, []);

  if (loading) {
    return <p style={{ padding: "40px" }}>Loading transactions...</p>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Transactions</h2>

      <table
        data-test-id="transactions-table"
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>Order ID</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Status</th>
            <th>Created</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((tx) => (
            <tr
              key={tx.id}
              data-test-id="transaction-row"
              data-payment-id={tx.id}
            >
              <td data-test-id="payment-id">{tx.id}</td>
              <td data-test-id="order-id">{tx.order_id}</td>
              <td data-test-id="amount">{tx.amount}</td>
              <td data-test-id="method">{tx.method}</td>
              <td data-test-id="status">{tx.status}</td>
              <td data-test-id="created-at">
                {new Date(tx.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
