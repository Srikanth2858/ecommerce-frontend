
import "../css/ProductCard.css";

function ProductCard({
  image,
  name,
  rating,
  price,
  onAddToCart,
  onViewDetails
}) {
  return (
    <div className="product-card">

      <div className="product-card-info">

        <img
          src={image}
          alt={name || "Product"}
        />

        <h3>{name}</h3>

        <p>{rating}</p>

        <strong>₹{price}</strong>

      </div>

      <button onClick={onViewDetails}>
        View Details
      </button>

      <button onClick={onAddToCart}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
