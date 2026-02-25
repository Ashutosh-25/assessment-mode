import React from "react";
import "./../productDetail/ProductDetail.css";
import image from "./../../assets/image/samsung.jpg";
const ProductDetail = () => {
  return (
    <div className="product-detail">
      <header className="header">
        <h1>Samsung Galaxy</h1>
      </header>

      <section className="product-section">
        <div className="product-img">
          <img src={image} />
        </div>
        <div className="product-info">
          <h2>Samsung Galaxy A55 5G (Awesome Navy, 12GB RAM, 256GB Storage)</h2>
          <p>
            Design - Experience cinematic scenes with stunning 6.6” FHD+ Super
            AMOLED display with Vision Booster, 16M Colors and 120Hz Refresh
            Rate. Premium metal frame. Key-island design for intuitive grip. AI
            Enhancements - Circle to search - Music, Image or text. Enhance your
            photos with Camera enhanced by AI and Intelligent visual editing -
            Object eraser. Image remaster. AI edit suggestions. Battery - Do
            more with long-lasting and massive 5000 mAh battery with 25W fast
            charging support. Last up to 2 days on a single charge with 28 hours
            Video playback time. Built to last - Corning Gorilla Glass Victus+
            on both front and back. IP67 rated water and dust resistance.
            Powerful Exynos 1480 processor for fast, flawless mobile
            experiences. Larger Vapor Chamber for heat control. Exclusive
            Features - Future-ready with segment best 4x OS upgrades. Defense
            grade security with Samsung Knox. Hassle free payments with Tap and
            Pay on Samsung Wallet. Seamless experience with OneUI.
          </p>
        </div>
      </section>

      <section className="product-feature">
        <h2>Features</h2>
        <div className="feature-container">
          <div className="feature-box">
            <h3>Design</h3>
            <p>
              Experience cinematic scenes with stunning 6.6” FHD+ Super AMOLED
              display with Vision Booster, 16M Colors and 120Hz Refresh Rate.
              Premium metal frame. Key-island design for intuitive grip.
            </p>
          </div>

          <div className="feature-box">
            <h3>AI Enhancements</h3>
            <p>
              Circle to search - Music, Image or text. Enhance your photos with
              Camera enhanced by AI and Intelligent visual editing - Object
              eraser. Image remaster. AI edit suggestions.
            </p>
          </div>

          <div className="feature-box">
            <h3>Exclusive Features</h3>
            <p>
              Future-ready with segment best 4x OS upgrades. Defense grade
              security with Samsung Knox. Hassle free payments with Tap and Pay
              on Samsung Wallet. Seamless experience with OneUI.
            </p>
          </div>

          <footer className="product-footer">
            <p>Contact us : support@abc.com | +1 (123) 123-4567</p>
            <p> @2026 Lorem ipsum</p>
          </footer>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
