
import { useState, useEffect, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

import { getProductImage } from "../utils/productImages";

import "../css/Home.css";
import "../css/Products.css";

const categoryBrands = {
  Shoes: ["Nike", "Adidas", "Puma", "Reebok", "Skechers", "New Balance"],
  Mobiles: ["Samsung", "Apple", "OnePlus", "Vivo", "Oppo", "Realme", "Xiaomi"],
  Electronics: ["Samsung", "Apple", "OnePlus", "Xiaomi", "HP", "Dell", "Lenovo"],
  Headphones: ["boAt", "Sony", "JBL", "Bose", "Noise", "Sennheiser"],
  Watches: ["Apple", "Samsung", "Titan", "Fastrack", "Noise", "Fire-Boltt"],
  Cameras: ["Canon", "Nikon", "Sony", "Fujifilm", "Panasonic"],
  Bags: ["Wildcraft", "Skybags", "American Tourister", "Safari", "Puma", "Nike"]
};

const categories = [
  "Mobiles",
  "Electronics",
  "Headphones",
  "Watches",
  "Shoes",
  "Cameras",
  "Bags"
];

function formatPrice(price) {
  return Number(price || 0).toLocaleString("en-IN");
}

function getRatingStars(rating) {
  const value = Math.max(
    0,
    Math.min(5, Math.round(Number(rating || 0)))
  );

  return "⭐".repeat(value) + "☆".repeat(5 - value);
}

function Products() {
  const [searchParams] = useSearchParams();

  const searchTerm = searchParams.get("search") || "";
  const selectedProduct = searchParams.get("product") || "";
  const selectedCategory = searchParams.get("category") || "";

  const showCategoryFilter =
    !searchTerm && !selectedProduct && !selectedCategory;

  const [backendProducts, setBackendProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(60000);

  const [selectedProductDetails, setSelectedProductDetails] = useState(null);
  const [drawerQuantity, setDrawerQuantity] = useState(1);

  const [cart, setCart] = useState([]);
  const [showCartDetails, setShowCartDetails] = useState(true);

  const user = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  // Convert backend cart data into frontend format
  const convertCartData = (data) => {
    return data.map((item) => {
      const product = item.product || {};

      const sellingPrice =
        Number(product.discountPrice) > 0
          ? Number(product.discountPrice)
          : Number(product.price || 0);

      return {
        databaseId: product.id,
        name: product.name,
        image: getProductImage(product),
        rating: getRatingStars(product.rating),
        price: formatPrice(sellingPrice),
        priceValue: sellingPrice,
        quantity: item.quantity || 1
      };
    });
  };

  // Load products from database
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/products"
        );

        if (!response.ok) {
          throw new Error("Unable to load products");
        }

        const data = await response.json();

        const convertedProducts = data.map((product) => {
          const sellingPrice =
            Number(product.discountPrice) > 0
              ? Number(product.discountPrice)
              : Number(product.price || 0);

          return {
            id: product.id,
            databaseId: product.id,
            name: product.name,
            brand: product.brand || "Other",
            category: product.category || "Other",
            image: getProductImage(product),
            rating: getRatingStars(product.rating),
            price: formatPrice(sellingPrice),
            priceValue: sellingPrice,
            originalPriceValue: Number(product.price || 0),
            description:
              product.description ||
              "Explore this product from ShopEasy.",
            stock: product.stock
          };
        });

        setBackendProducts(convertedProducts);
      } catch (error) {
        console.error("Product loading error:", error);
        setBackendProducts([]);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Load cart directly from database
  const loadCart = useCallback(async () => {
    if (!user?.id) {
      setCart([]);
      localStorage.removeItem("cart");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/cart/${user.id}`
      );

      if (!response.ok) {
        throw new Error("Unable to load cart");
      }

      const data = await response.json();
      const convertedCart = convertCartData(data);

      setCart(convertedCart);
      localStorage.setItem("cart", JSON.stringify(convertedCart));
    } catch (error) {
      console.error("Cart loading error:", error);
    }
  }, [user?.id]);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((item) => item !== brand)
        : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedBrands([]);
    setMaxPrice(60000);
  };

  const openProductDetails = (product) => {
    setSelectedProductDetails(product);
    setDrawerQuantity(1);
  };

  const closeProductDetails = () => {
    setSelectedProductDetails(null);
    setDrawerQuantity(1);
  };

  // Add product to MySQL cart
  const addProductToCart = async (product, quantity = 1) => {
    if (!user?.id) {
      alert("Please login before adding products to your cart.");
      return;
    }

    if (!product?.databaseId) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/cart/${user.id}/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            productId: product.databaseId,
            quantity: quantity
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not add product");
      }

      await loadCart();

      window.dispatchEvent(new Event("cartUpdated"));

      setSelectedProductDetails(null);
      setDrawerQuantity(1);
      setShowCartDetails(true);

    } catch (error) {
      console.error("Add to cart error:", error);
      alert(error.message || "Unable to connect to the server.");
    }
  };

  // Remove product from database cart
  const removeCartProduct = async (productId) => {
    if (!user?.id) return;

    try {
      const response = await fetch(
        `http://localhost:8080/api/cart/${user.id}/remove/${productId}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error("Unable to remove product");
      }

      await loadCart();
      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      console.error("Remove cart error:", error);
      alert(error.message);
    }
  };

  // Update quantity in database cart
  const updateCartQuantity = async (productId, change) => {
    if (!user?.id) return;

    const item = cart.find(
      (cartItem) => cartItem.databaseId === productId
    );

    if (!item) return;

    const newQuantity = item.quantity + change;

    if (newQuantity <= 0) {
      await removeCartProduct(productId);
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/cart/${user.id}/update/${productId}`,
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

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Unable to update quantity");
      }

      await loadCart();
      window.dispatchEvent(new Event("cartUpdated"));

    } catch (error) {
      console.error("Quantity update error:", error);
      alert(error.message);
    }
  };

  // Only database products are displayed
  const allProducts = backendProducts;

  const brands = selectedCategory
    ? categoryBrands[selectedCategory] || []
    : [...new Set(Object.values(categoryBrands).flat())];

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch =
      !searchTerm ||
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesProduct =
      !selectedProduct ||
      product.name.toLowerCase() === selectedProduct.toLowerCase();

    const category = selectedCategory.toLowerCase();

    const matchesCategory =
      !selectedCategory ||
      (category === "mobiles"
        ? product.category.toLowerCase() === "electronics" &&
          product.name.toLowerCase().includes("phone")
        : product.category.toLowerCase() === category);

    const matchesBrand =
      selectedBrands.length === 0 ||
      selectedBrands.includes(product.brand);

    const matchesPrice = product.priceValue <= maxPrice;

    return (
      matchesSearch &&
      matchesProduct &&
      matchesCategory &&
      matchesBrand &&
      matchesPrice
    );
  });

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + item.priceValue * item.quantity,
    0
  );

  let pageTitle = "All Products";

  if (searchTerm) {
    pageTitle = `Search Results for "${searchTerm}"`;
  } else if (selectedProduct) {
    pageTitle = selectedProduct;
  } else if (selectedCategory) {
    pageTitle = `${selectedCategory} Products`;
  }

  return (
    <div className="products-page">

      <Navbar />

      <div className="products-page-heading">
        <h1>{pageTitle}</h1>
        <p>Discover products and find your favourites</p>
      </div>

      <div className="products-layout">

        <aside className="filter-sidebar">

          <div className="filter-heading">
            <h2>Filters</h2>
            <button onClick={clearFilters}>Clear All</button>
          </div>

          {showCategoryFilter && (
            <div className="filter-group">
              <h3>Product Categories</h3>

              {categories.map((category) => (
                <Link
                  key={category}
                  to={`/products?category=${encodeURIComponent(category)}`}
                  className="category-filter-link"
                >
                  {category}
                </Link>
              ))}
            </div>
          )}

          <div className="filter-group">
            <h3>Brand</h3>

            {brands.map((brand) => (
              <label className="filter-option" key={brand}>
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                />

                <span>{brand}</span>
              </label>
            ))}
          </div>

          <div className="filter-group price-filter">
            <h3>Price Range</h3>

            <div className="price-values">
              <span>₹0</span>
              <strong>₹{maxPrice.toLocaleString("en-IN")}</strong>
            </div>

            <input
              type="range"
              min="0"
              max="60000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="price-slider"
            />

            <div className="price-labels">
              <span>₹0</span>
              <span>₹60,000</span>
            </div>
          </div>

          <div className="filter-group">
            <h3>Selected Filters</h3>

            {selectedBrands.length === 0 && maxPrice === 60000 ? (
              <p className="filter-hint">No filters selected</p>
            ) : (
              <>
                {selectedBrands.map((brand) => (
                  <span className="selected-filter" key={brand}>
                    {brand}
                  </span>
                ))}

                <p className="filter-hint">
                  Maximum price: ₹{maxPrice.toLocaleString("en-IN")}
                </p>
              </>
            )}
          </div>

        </aside>

        <main className="products-content">

          <div className="products-toolbar">
            <div>
              <h2>Products</h2>

              <p>
                {loading
                  ? "Loading products..."
                  : `${filteredProducts.length} products found`}
              </p>
            </div>
          </div>

          {loading ? (
            <div className="no-products-found">
              <h2>Loading products...</h2>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="products">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  image={product.image}
                  name={product.name}
                  rating={product.rating}
                  price={product.price}
                  onViewDetails={() => openProductDetails(product)}
                  onAddToCart={() => addProductToCart(product, 1)}
                />
              ))}

            </div>
          ) : (
            <div className="no-products-found">
              <h2>😕 No Products Found</h2>

              <p>
                {backendProducts.length === 0
                  ? "No products are currently available in the database."
                  : "Try changing your search or filters."}
              </p>

              <button onClick={clearFilters}>Clear Filters</button>
            </div>
          )}

        </main>
      </div>

      {selectedProductDetails && (
        <>
          <div
            className="product-drawer-overlay"
            onClick={closeProductDetails}
          ></div>

          <aside className="product-details-drawer">

            <div className="drawer-header">
              <h2>Product Details</h2>
              <button onClick={closeProductDetails}>✕</button>
            </div>

            <img
              className="drawer-product-image"
              src={selectedProductDetails.image}
              alt={selectedProductDetails.name}
            />

            <h2 className="drawer-product-name">
              {selectedProductDetails.name}
            </h2>

            <p className="drawer-rating">
              {selectedProductDetails.rating}
            </p>

            <p className="drawer-brand">
              Brand: {selectedProductDetails.brand}
            </p>

            <h2 className="drawer-price">
              ₹{selectedProductDetails.price}
            </h2>

            {selectedProductDetails.originalPriceValue >
              selectedProductDetails.priceValue && (
                <p>
                  Original Price: ₹
                  {formatPrice(selectedProductDetails.originalPriceValue)}
                </p>
              )}

            <p className="drawer-description">
              {selectedProductDetails.description}
            </p>

            <div className="drawer-quantity">
              <span>Quantity</span>

              <div>
                <button
                  onClick={() =>
                    setDrawerQuantity((prev) => Math.max(1, prev - 1))
                  }
                >
                  −
                </button>

                <strong>{drawerQuantity}</strong>

                <button
                  onClick={() => {
                    if (
                      selectedProductDetails.stock == null ||
                      drawerQuantity < selectedProductDetails.stock
                    ) {
                      setDrawerQuantity((prev) => prev + 1);
                    }
                  }}
                >
                  +
                </button>
              </div>
            </div>

            <div className="drawer-total">
              <span>Total Price</span>

              <strong>
                ₹{formatPrice(
                  selectedProductDetails.priceValue * drawerQuantity
                )}
              </strong>
            </div>

            <button
              className="drawer-add-button"
              onClick={() =>
                addProductToCart(selectedProductDetails, drawerQuantity)
              }
            >
              Add to Cart
            </button>

          </aside>
        </>
      )}

      {cart.length > 0 && (
        <div className="bottom-cart-bar">

          <div className="bottom-cart-left">
            <div className="bottom-cart-icon">🛒</div>

            <div>
              <h3>My Shopping Cart</h3>
              <p>{cartCount} items added</p>
            </div>
          </div>

          {showCartDetails && (
            <div className="bottom-cart-products">

              {cart.map((item) => (
                <div
                  className="bottom-cart-item"
                  key={item.databaseId}
                >
                  <img src={item.image} alt={item.name} />

                  <div className="bottom-cart-item-info">
                    <strong>{item.name}</strong>

                    <span>₹{formatPrice(item.priceValue)}</span>

                    <div className="bottom-quantity">
                      <button
                        onClick={() =>
                          updateCartQuantity(item.databaseId, -1)
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateCartQuantity(item.databaseId, 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-cart-item"
                    onClick={() => removeCartProduct(item.databaseId)}
                    title="Remove product"
                  >
                    ✕
                  </button>
                </div>
              ))}

            </div>
          )}

          <div className="bottom-cart-right">
            <div>
              <span>Total</span>
              <strong>₹{formatPrice(cartTotal)}</strong>
            </div>

            <Link to="/cart" className="view-cart-button">
              View Cart →
            </Link>

            <button
              className="hide-cart-button"
              onClick={() => setShowCartDetails((prev) => !prev)}
            >
              {showCartDetails ? "Hide Items" : "Show Items"}
            </button>
          </div>

        </div>
      )}

      <Footer />

    </div>
  );
}

export default Products;
