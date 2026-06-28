import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

import laptop from "../assets/images/laptop.jpg";
import phone from "../assets/images/phone.jpg";
import headphones from "../assets/images/headphones.jpg";
import watch from "../assets/images/watch.jpg";
import shoes from "../assets/images/shoes.jpg";
import camera from "../assets/images/camera.jpg";
import bag from "../assets/images/bag.jpg";

import "../css/Home.css";

function Products() {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Heading */}
      <h1 className="heading">All Products</h1>

      {/* Product Cards */}
      <div className="products">

        <ProductCard
          image={laptop}
          name="Gaming Laptop"
          rating="⭐⭐⭐⭐⭐"
          price="55,999"
        />

        <ProductCard
          image={phone}
          name="Smart Phone"
          rating="⭐⭐⭐⭐☆"
          price="29,999"
        />

        <ProductCard
          image={headphones}
          name="Wireless Headphones"
          rating="⭐⭐⭐⭐⭐"
          price="2,999"
        />

        <ProductCard
          image={watch}
          name="Smart Watch"
          rating="⭐⭐⭐⭐☆"
          price="4,999"
        />

        <ProductCard
          image={shoes}
          name="Running Shoes"
          rating="⭐⭐⭐⭐⭐"
          price="3,499"
        />

        <ProductCard
          image={camera}
          name="DSLR Camera"
          rating="⭐⭐⭐⭐⭐"
          price="45,999"
        />

        <ProductCard
          image={bag}
          name="Travel Backpack"
          rating="⭐⭐⭐⭐☆"
          price="1,999"
        />

      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Products;