import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("order_id");

  const [amount, setAmount] = useState(null);
  const [currency, setCurrency] = useState("INR");
  const [loading, setLoading] = useState(true);

  const [vpa, setVpa] = useState("");
  const [paymentId, setPaymentId] = useState(null);
  const [processing, setProcessing] = useState(false);

  //  STEP 1: FETCH ORDER (PUBLIC API)
  useEffect(() => {
    if (!orderId) return;

    async function fetchOrder() {
      try {
        const res = await fetch(
          `http://localhost:8000/api/v1/orders/${orderId}/public`
        );
        const data = await res.json();

        if (data.error) {
          alert(data.error.description);
          return;
        }

        setAmount(data.amount / 100); // paise → rupees
        setCurrency(data.currency);
        setLoading(false);
      } catch (err) {
        alert("Failed to load order");
      }
    }

    fetchOrder();
  }, [orderId]);

  // STEP 2: CREATE PAYMENT
  async function handlePay(e) {
    e.preventDefault();

    if (!vpa) {
      alert("Enter UPI ID");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost:8000/api/v1/payments/public",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            order_id: orderId,
            method: "upi",
            vpa: vpa,
          }),
        }
      );

      const data = await res.json();

      if (data.error) {
        alert(data.error.description);
        return;
      }

      setPaymentId(data.id);
      setProcessing(true);
    } catch (err) {
      alert("Payment failed");
    }
  }

  // ✅ STEP 3: POLL PAYMENT STATUS
  useEffect(() => {
    if (!paymentId) return;

    const interval = setInterval(async () => {
      const res = await fetch(
        `http://localhost:8000/api/v1/payments/${paymentId}`,
        {
          headers: {
            "X-Api-Key": "key_test_abc123",
            "X-Api-Secret": "secret_test_xyz789",
          },
        }
      );

      const data = await res.json();

      if (data.status === "success") {
        clearInterval(interval);
        window.location.href = `/success?payment_id=${paymentId}`;
      }

      if (data.status === "failed") {
        clearInterval(interval);
        window.location.href = `/failure`;
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [paymentId]);

  // UI
  if (loading) return <p>Loading checkout...</p>;

  return (
    <div>
      <h2>Complete Payment</h2>
      <p>Order ID: {orderId}</p>
      <p>Amount: ₹{amount}</p>

      {!processing && (
        <form onSubmit={handlePay}>
          <input
            type="text"
            placeholder="username@bank"
            value={vpa}
            onChange={(e) => setVpa(e.target.value)}
            required
          />
          <button type="submit">Pay ₹{amount}</button>
        </form>
      )}

      {processing && <p>Processing payment...</p>}
    </div>
  );
}
