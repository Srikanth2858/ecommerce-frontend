
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import laptop from "../assets/images/laptop.jpg";
import phone from "../assets/images/phone.jpg";
import headphones from "../assets/images/headphones.jpg";
import watch from "../assets/images/watch.jpg";
import shoes from "../assets/images/shoes.jpg";
import camera from "../assets/images/camera.jpg";
import bag from "../assets/images/bag.jpg";

import "../css/Cart.css";

const recommendedProducts = [
  { image: laptop, name: "Gaming Laptop", rating: "⭐⭐⭐⭐⭐", price: "55,999" },
  { image: phone, name: "Smart Phone", rating: "⭐⭐⭐⭐☆", price: "29,999" },
  { image: headphones, name: "Wireless Headphones", rating: "⭐⭐⭐⭐⭐", price: "2,999" },
  { image: watch, name: "Smart Watch", rating: "⭐⭐⭐⭐☆", price: "4,999" },
  { image: shoes, name: "Running Shoes", rating: "⭐⭐⭐⭐⭐", price: "3,499" },
  { image: camera, name: "DSLR Camera", rating: "⭐⭐⭐⭐⭐", price: "45,999" },
  { image: bag, name: "Travel Backpack", rating: "⭐⭐⭐⭐☆", price: "1,999" }
];

function formatPrice(price) {
  return Number(price || 0).toLocaleString("en-IN");
}

function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [previousOrders, setPreviousOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cartError, setCartError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const userId = user?.id;

  // Convert backend cart items into frontend format
  const convertCartData = (data) => {
    return data.map((item) => {
      const product = item.product;

      const sellingPrice =
        Number(product.discountPrice) > 0
          ? Number(product.discountPrice)
          : Number(product.price || 0);

      const ratingValue = Math.max(
        0,
        Math.min(5, Math.round(Number(product.rating || 0)))
      );

      return {
        id: item.id,
        databaseId: product.id,
        name: product.name,
        image: product.imageUrl,
        rating:
          "⭐".repeat(ratingValue) +
          "☆".repeat(5 - ratingValue),
        price: formatPrice(sellingPrice),
        quantity: item.quantity
      };
    });
  };

  // Fetch cart from MySQL
  const loadCart = useCallback(async () => {
    if (!userId) {
      setCart([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setCartError("");

      const response = await fetch(
        `http://localhost:8080/api/cart/${userId}`
      );

      if (!response.ok) {
        throw new Error("Unable to load your cart.");
      }

      const data = await response.json();
      const convertedCart = convertCartData(data);

      setCart(convertedCart);

      localStorage.setItem(
        "cart",
        JSON.stringify(convertedCart)
      );

    } catch (error) {
      console.error("Cart loading error:", error);
      setCartError(error.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Load cart and previous orders
  useEffect(() => {
    loadCart();

    const orders = JSON.parse(
      localStorage.getItem("orders") || "[]"
    );

    setPreviousOrders(orders);
  }, [loadCart]);

  // Update quantity in MySQL
  const changeQuantity = async (product, amount) => {
    if (!userId || !product.databaseId) return;

    const newQuantity = product.quantity + amount;

    try {
      let response;

      if (newQuantity <= 0) {
        response = await fetch(
          `http://localhost:8080/api/cart/${userId}/remove/${product.databaseId}`,
          {
            method: "DELETE"
          }
        );
      } else {
        response = await fetch(
          `http://localhost:8080/api/cart/${userId}/update/${product.databaseId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              quantity: newQuantity
            })
          }
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update quantity.");
      }

      await loadCart();
      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      console.error("Quantity update error:", error);
      alert(error.message);
    }
  };

  // Remove product from MySQL
  const removeProduct = async (product) => {
    if (!userId || !product.databaseId) return;

    try {
      const response = await fetch(
        `http://localhost:8080/api/cart/${userId}/remove/${product.databaseId}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to remove product.");
      }

      await loadCart();
      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      console.error("Remove product error:", error);
      alert(error.message);
    }
  };

  // Add previously ordered database product again
  const addAgain = async (product) => {
    if (!userId) {
      alert("Please login first.");
      return;
    }

    if (!product.databaseId) {
      alert("This previous product is not connected to the database.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/cart/${userId}/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            productId: product.databaseId,
            quantity: 1
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add product.");
      }

      await loadCart();
      window.dispatchEvent(new Event("cartUpdated"));

      alert("Product added to your cart!");

    } catch (error) {
      console.error("Add again error:", error);
      alert(error.message);
    }
  };

  const getPrice = (price) => {
    return Number(String(price).replace(/,/g, "")) || 0;
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) =>
      total + getPrice(item.price) * item.quantity,
    0
  );

  const delivery = cart.length > 0 ? 0 : 0;
  const grandTotal = subtotal + delivery;

  return (
    <div className="cart-page">
      <Navbar />

      <div className="cart-page-container">
        <h1 className="cart-main-heading">My Shopping Cart</h1>

        <div className="cart-layout">

          {/* LEFT SIDE - CART PRODUCTS */}
          <div className="cart-left-section">
            <div className="cart-section-heading">
              <h2>Shopping Cart</h2>
              <span>{totalItems} Items</span>
            </div>

            {loading ? (
              <div className="cart-empty">
                <h2>Loading your cart...</h2>
              </div>
            ) : cartError ? (
              <div className="cart-empty">
                <h2>Unable to load cart</h2>
                <p>{cartError}</p>
                <button onClick={loadCart}>
                  Try Again
                </button>
              </div>
            ) : !userId ? (
              <div className="cart-empty">
                <div className="empty-cart-icon">🛒</div>
                <h2>Please Login</h2>
                <p>Login to view your saved shopping cart.</p>
                <Link to="/login" className="continue-shopping">
                  Login
                </Link>
              </div>
            ) : cart.length === 0 ? (
              <div className="cart-empty">
                <div className="empty-cart-icon">🛒</div>
                <h2>Your Cart is Empty!</h2>
                <p>Add products to your cart to see them here.</p>
                <Link to="/products" className="continue-shopping">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <div className="cart-product-list">
                {cart.map((product) => (
                  <div
                    className="cart-product"
                    key={product.databaseId}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <div className="cart-product-info">
                      <h3>{product.name}</h3>

                      <p className="cart-product-rating">
                        {product.rating}
                      </p>

                      <p className="cart-product-price">
                        ₹{product.price}
                      </p>

                      <div className="cart-product-actions">
                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              changeQuantity(product, -1)
                            }
                          >
                            −
                          </button>

                          <span>{product.quantity}</span>

                          <button
                            onClick={() =>
                              changeQuantity(product, 1)
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          className="remove-product"
                          onClick={() => removeProduct(product)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-total">
                      ₹{formatPrice(
                        getPrice(product.price) * product.quantity
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT SIDE - ORDER SUMMARY */}
          <aside className="cart-right-section">
            <div className="order-summary">
              <h2>Price Details</h2>

              <div className="summary-row">
                <span>Price ({totalItems} items)</span>
                <span>₹{formatPrice(subtotal)}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Charges</span>
                <span className="free-delivery">FREE</span>
              </div>

              <div className="summary-row">
                <span>Discount</span>
                <span className="discount-text">₹0</span>
              </div>

              <div className="summary-total">
                <strong>Total Amount</strong>
                <strong>₹{formatPrice(grandTotal)}</strong>
              </div>

              <button
                className="checkout-button"
                disabled={cart.length === 0 || loading}
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>

              <p className="secure-message">
                🔒 Safe and Secure Payments
              </p>
            </div>

            {/* RECOMMENDED PRODUCTS */}
            <div className="cart-recommendations">
              <h2>Recommended For You</h2>

              {recommendedProducts.slice(0, 3).map((product) => (
                <div
                  className="recommended-item"
                  key={product.name}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <div>
                    <h4>{product.name}</h4>
                    <p>{product.rating}</p>
                    <strong>₹{product.price}</strong>
                    <Link to="/products">View Product</Link>
                  </div>
                </div>
              ))}

              <Link
                to="/products"
                className="view-more-products"
              >
                View All Products →
              </Link>
            </div>
          </aside>
        </div>

        {/* PREVIOUSLY ORDERED PRODUCTS */}
        <section className="previous-orders-section">
          <h2>Previously Ordered Products</h2>

          <p className="previous-orders-subtitle">
            Products from your previous purchases.
          </p>

          {previousOrders.length > 0 ? (
            <div className="previous-orders-grid">
              {previousOrders.map((product, index) => (
                <div
                  className="previous-order-card"
                  key={`${product.name}-${index}`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <h3>{product.name}</h3>
                  <p>₹{product.price}</p>
                  <span>Previously Ordered</span>

                  <button onClick={() => addAgain(product)}>
                    Add Again
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-previous-orders">
              <p>You haven't placed any orders yet.</p>
              <Link to="/products">Start Shopping</Link>
            </div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default Cart;
