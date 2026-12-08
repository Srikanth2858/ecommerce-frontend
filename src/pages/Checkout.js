
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Checkout() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const cart = JSON.parse(
    localStorage.getItem("cart") || "[]"
  );

  const total = cart.reduce((sum, item) => {
    const price = Number(
      String(item.price || 0).replace(/[₹,]/g, "")
    );

    return sum + price * Number(item.quantity || 1);
  }, 0);

  const placeOrder = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!user || !user.id) {
      setMessage("Please login before placing an order.");
      return;
    }

    if (cart.length === 0) {
      setMessage("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:8080/api/orders/${user.id}/place`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            paymentMethod: paymentMethod
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Order placement failed.");
        return;
      }

      localStorage.removeItem("cart");

      window.dispatchEvent(new Event("cartUpdated"));

      navigate("/orders", {
        state: {
          orderId: data.orderId,
          totalAmount: data.totalAmount
        }
      });

    } catch (error) {
      setMessage("Cannot connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <div style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "25px",
        boxShadow: "0 0 10px #ddd",
        borderRadius: "10px"
      }}>

        <h1>Checkout</h1>

        <h3>Order Summary</h3>

        <p>Number of products: {cart.length}</p>

        <h2>Total: ₹{total.toLocaleString("en-IN")}</h2>

        <form onSubmit={placeOrder}>

          <h3>Select Payment Method</h3>

          <label style={{ display: "block", margin: "15px 0" }}>
            <input
              type="radio"
              value="COD"
              checked={paymentMethod === "COD"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>

          <label style={{ display: "block", margin: "15px 0" }}>
            <input
              type="radio"
              value="DEMO_ONLINE"
              checked={paymentMethod === "DEMO_ONLINE"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Online Payment (Demo only)
          </label>

          {message && (
            <p style={{ color: "red" }}>{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px 25px",
              background: "#222",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

        </form>

      </div>

      <Footer />
    </div>
  );
}

export default Checkout;

