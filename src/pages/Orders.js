
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Orders() {
  const user = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      if (!user?.id) {
        setError("Please login to view your orders.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:8080/api/orders/${user.id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load orders.");
        }

        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [user?.id]);

  return (
    <div>
      <Navbar />

      <div style={{
        maxWidth: "1100px",
        margin: "40px auto",
        padding: "20px"
      }}>
        <h1>My Orders</h1>

        {loading ? (
          <h3>Loading your orders...</h3>
        ) : error ? (
          <p style={{ color: "red" }}>{error}</p>
        ) : orders.length === 0 ? (
          <div>
            <h2>No orders found</h2>
            <p>You haven't placed any orders yet.</p>
            <Link to="/products">Start Shopping</Link>
          </div>
        ) : (
          orders.map((order) => (
            <div
              key={order.orderId}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "20px",
                margin: "20px 0"
              }}
            >
              <h2>Order #{order.orderId}</h2>

              <p>Status: {order.status}</p>
              <p>Payment: {order.paymentMethod}</p>
              <p>
                Date: {order.createdAt
                  ? new Date(order.createdAt).toLocaleString()
                  : "Not available"}
              </p>

              <h3>Products</h3>

              {order.items.map((item) => (
                <div
                  key={item.productId}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                    margin: "15px 0"
                  }}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    style={{
                      width: "90px",
                      height: "90px",
                      objectFit: "contain"
                    }}
                  />

                  <div>
                    <h4>{item.name}</h4>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: ₹{Number(item.price).toLocaleString("en-IN")}</p>
                  </div>
                </div>
              ))}

              <h3>
                Total: ₹{Number(order.totalAmount).toLocaleString("en-IN")}
              </h3>
            </div>
          ))
        )}

        <Link to="/products">Continue Shopping</Link>
      </div>

      <Footer />
    </div>
  );
}

export default Orders;
