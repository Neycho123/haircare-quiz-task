import { useEffect, useState } from "react";
import "./Results.css";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Results() {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  const answers = {
    q1: localStorage.getItem("q1"),
    q2: localStorage.getItem("q2"),
    q3: localStorage.getItem("q3"),
    q4: localStorage.getItem("q4"),
    q5: localStorage.getItem("q5"),
  };

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(saved);
  }, []);

  useEffect(() => {
    fetch("https://jeval.com.au/collections/hair-care/products.json?page=1")
      .then((res) => res.json())
      .then((data) => {
        let items = data.products;
        items = items.filter((p) =>
          Object.values(answers).some((ans) =>
            JSON.stringify(p).toLowerCase().includes(ans?.toLowerCase())
          )
        );
        const sorted = [
          ...items.filter((p) => wishlist.includes(p.id)),
          ...items.filter((p) => !wishlist.includes(p.id)),
        ];
        setProducts(sorted);
      });
  }, [wishlist]);

  const toggleWishlist = (id) => {
    const updated = wishlist.includes(id)
      ? wishlist.filter((w) => w !== id)
      : [...wishlist, id];
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const restartQuiz = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const sliderSettings = {
    dots: true,
    infinite: false,
    arrows: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
  
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };
  
  return (
    <div className="results-wrapper">

      {/* HERO */}
      <div className="hero">
     <div className="hero-content">
     <h1>Build you everyday self care routine.</h1>
    <p>
      Perfect for if you're looking for soft, nourished skin, our moisturizing
      body washes are made with skin-natural nutrients that work with your skin
      to replenish moisture. With a light formula, the bubbly lather leaves your
      skin feeling cleansed and cared for. And by choosing relaxing fragrances
      you can add a moment of calm to the end of your day.
    </p>
    
    <button className="retake-btn" onClick={() => navigate('/')}>
          Retake the quiz</button>
  </div>
</div>

      <div className="content-row">
        <div className="routine-box">
          <h2>Daily routine</h2>
          <p>
            Perfect for if you're looking for soft, nourished skin, our moisturizing body
            washes are made with skin-natural nutrients that work with your skin to
            replenish moisture. With a light formula, the bubbly lather leaves your skin
            feeling cleansed and cared for. And by choosing relaxing fragrances you can add
            a moment of calm to the end of your day.
          </p>
        </div>
        
        <div className="slider-box">
          <Slider {...sliderSettings}>
            {products.map((product) => (
              <div key={product.id} className="product-card">

                <button
                  className="wishlist-heart"
                  onClick={() => toggleWishlist(product.id)}
                >
                  {wishlist.includes(product.id) ? <FaHeart /> : <FaRegHeart />}
                </button>

                <img
                  src={
                    product.images?.[0]?.src ||
                    "https://via.placeholder.com/300"
                  }
                  alt={product.title}
                  className="product-image"
                />
                <h3 className="product-name">{product.title}</h3>
                <p className="product-price">
                  ${product.variants[0].price}
                </p>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
}
