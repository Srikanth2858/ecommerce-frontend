import { useContext } from "react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { CartContext } from "../context/CartContext";

function Cart() {

    const { cartItems, removeFromCart } = useContext(CartContext);

    const total = cartItems.reduce(
        (sum, item) => sum + Number(item.price.toString().replace(/,/g, "")),
        0
    );

    return (

        <div>

            <Navbar />

            <h1 className="heading">
                Shopping Cart
            </h1>

            {cartItems.length === 0 ? (

                <h2 style={{ textAlign: "center" }}>
                    Cart is Empty
                </h2>

            ) : (

                <div>

                    {cartItems.map((item, index) => (

                        <div
                            key={index}
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                border: "1px solid gray",
                                margin: "20px",
                                padding: "20px"
                            }}
                        >

                            <div>

                                <h2>{item.name}</h2>

                                <h3>₹{item.price}</h3>

                            </div>

                            <button
                                onClick={() => removeFromCart(index)}
                            >
                                Remove
                            </button>

                        </div>

                    ))}

                    <h2
                        style={{
                            textAlign: "center"
                        }}
                    >
                        Total: ₹{total.toLocaleString()}
                    </h2>

                </div>

            )}

            <Footer />

        </div>

    );
}

export default Cart;