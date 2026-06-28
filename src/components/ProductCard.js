import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import "../css/ProductCard.css";

function ProductCard({ image, name, rating, price }) {

    const { addToCart } = useContext(CartContext);

    return (

        <div className="card">

            <img src={image} alt={name} />

            <h3>{name}</h3>

            <p>{rating}</p>

            <h2>₹{price}</h2>

            <button
                onClick={() =>
                    addToCart({
                        image,
                        name,
                        rating,
                        price
                    })
                }
            >
                Add to Cart
            </button>

        </div>

    );
}

export default ProductCard;