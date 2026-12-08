
import { useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import banner from "../assets/images/banner.jpg";
import laptop from "../assets/images/laptop.jpg";
import phone from "../assets/images/phone.jpg";
import headphones from "../assets/images/headphones.jpg";
import watch from "../assets/images/watch.jpg";
import shoes from "../assets/images/shoes.jpg";
import camera from "../assets/images/camera.jpg";
import bag from "../assets/images/bag.jpg";

// Brand logos
import apple from "../assets/images/apple.png";
import boat from "../assets/images/boat.png";
import canon from "../assets/images/canon.jpg";
import nike from "../assets/images/nike.jpg";
import samsung from "../assets/images/samsung.png";
import sony from "../assets/images/sony.png";

import "../css/Home.css";

const sliderProducts = [
  { image: laptop, name: "Gaming Laptop", price: "₹55,999" },
  { image: phone, name: "Smart Phone", price: "₹29,999" },
  { image: headphones, name: "Wireless Headphones", price: "₹2,999" },
  { image: watch, name: "Smart Watch", price: "₹4,999" },
  { image: shoes, name: "Running Shoes", price: "₹3,499" },
  { image: camera, name: "DSLR Camera", price: "₹45,999" },
  { image: bag, name: "Travel Backpack", price: "₹1,999" }
];

const categories = [
  { name: "Electronics", image: laptop, icon: "💻" },
  { name: "Mobiles", image: phone, icon: "📱" },
  { name: "Headphones", image: headphones, icon: "🎧" },
  { name: "Watches", image: watch, icon: "⌚" },
  { name: "Shoes", image: shoes, icon: "👟" },
  { name: "Cameras", image: camera, icon: "📷" },
  { name: "Bags", image: bag, icon: "🎒" }
];

const brands = [
  { name: "SAMSUNG", subtitle: "Technology", image: samsung },
  { name: "APPLE", subtitle: "Premium devices", image: apple },
  { name: "SONY", subtitle: "Entertainment", image: sony },
  { name: "NIKE", subtitle: "Sportswear", image: nike },
  { name: "CANON", subtitle: "Photography", image: canon },
  { name: "boAt", subtitle: "Audio accessories", image: boat }
];

function Home() {
  const [slide, setSlide] = useState(0);

  const nextSlide = () => {
    setSlide((prev) => (prev + 1) % sliderProducts.length);
  };

  const prevSlide = () => {
    setSlide(
      (prev) => (prev - 1 + sliderProducts.length) % sliderProducts.length
    );
  };

  const visibleProducts = [
    sliderProducts[slide],
    sliderProducts[(slide + 1) % sliderProducts.length],
    sliderProducts[(slide + 2) % sliderProducts.length]
  ];

  return (
    <div className="home-page">
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="discount-banner">
          <img src={banner} alt="ShopEasy special discount offers" />
        </div>

        <div className="slider-section">
          <div className="slider-heading">
            <h2>Trending Products</h2>
            <p>Explore our latest collection</p>
          </div>

          <div className="slider-content">
            <button
              className="slider-arrow"
              onClick={prevSlide}
              aria-label="Previous products"
            >
              &#10094;
            </button>

            <div className="slider-products">
              {visibleProducts.map((product) => (
                <Link
                  to={`/products?product=${encodeURIComponent(product.name)}`}
                  className="slider-product"
                  key={product.name}
                >
                  <img src={product.image} alt={product.name} />
                  <h3>{product.name}</h3>
                  <p>{product.price}</p>
                  <span>View Product →</span>
                </Link>
              ))}
            </div>

            <button
              className="slider-arrow"
              onClick={nextSlide}
              aria-label="Next products"
            >
              &#10095;
            </button>
          </div>
        </div>
      </section>

      {/* SPECIAL OFFERS */}
      <section className="offers-section">
        <div className="section-heading">
          <h2>Special Offers</h2>
          <p>Great deals on products you love</p>
        </div>

        <div className="offers-grid">
          <Link
            to="/products?category=Electronics"
            className="offer-card offer-blue"
          >
            <div>
              <span className="offer-label">HOT DEAL</span>
              <h2>Upgrade Your Technology</h2>
              <p>Explore laptops and electronics</p>
              <strong>Shop Now →</strong>
            </div>
            <img src={laptop} alt="Laptop offer" />
          </Link>

          <Link
            to="/products?category=Headphones"
            className="offer-card offer-orange"
          >
            <div>
              <span className="offer-label">TRENDING</span>
              <h2>Music Without Limits</h2>
              <p>Discover wireless headphones</p>
              <strong>Explore Now →</strong>
            </div>
            <img src={headphones} alt="Headphones offer" />
          </Link>

          <Link
            to="/products?category=Shoes"
            className="offer-card offer-purple"
          >
            <div>
              <span className="offer-label">NEW COLLECTION</span>
              <h2>Step Into Style</h2>
              <p>Find your everyday favourites</p>
              <strong>Shop Now →</strong>
            </div>
            <img src={shoes} alt="Shoes collection" />
          </Link>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="category-section">
        <div className="section-heading">
          <h2>Shop by Category</h2>
          <p>Find everything you need in one place</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="category-card"
              key={category.name}
            >
              <img src={category.image} alt={category.name} />
              <h3>
                {category.icon} {category.name}
              </h3>
              <span>Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* POPULAR BRANDS */}
      <section className="brands-section">
        <div className="section-heading">
          <h2>Popular Brands</h2>
          <p>Discover some of the popular names in shopping</p>
        </div>

        <div className="brands-grid">
          {brands.map((brand) => (
            <div className="brand-card" key={brand.name}>
              <img src={brand.image} alt={`${brand.name} logo`} />
              <h3>{brand.name}</h3>
              <p>{brand.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY SHOPEASY */}
      <section className="benefits-section">
        <div className="section-heading">
          <h2>Why ShopEasy?</h2>
          <p>A better shopping experience starts here</p>
        </div>

        <div className="benefits-grid">
          <div className="benefit-card">
            <span>🚚</span>
            <h3>Fast Delivery</h3>
            <p>Get your favourite products delivered to your doorstep.</p>
          </div>

          <div className="benefit-card">
            <span>🔒</span>
            <h3>Secure Payments</h3>
            <p>Enjoy a safe and convenient shopping experience.</p>
          </div>

          <div className="benefit-card">
            <span>↩️</span>
            <h3>Easy Returns</h3>
            <p>Shop with confidence and enjoy easy returns.</p>
          </div>

          <div className="benefit-card">
            <span>💬</span>
            <h3>Customer Support</h3>
            <p>We're here to help with your shopping experience.</p>
          </div>
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="bottom-banner">
        <div>
          <h2>Shopping Made Simple!</h2>
          <p>Discover more products and find your favourites.</p>
          <Link to="/products">Explore All Products →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
