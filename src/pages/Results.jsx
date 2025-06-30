import { useEffect, useState } from 'react';
import './Results.css';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const NextArrow = ({ onClick }) => (
  <div className="arrow next-arrow" onClick={onClick}>
    <span>›</span>
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div className="arrow prev-arrow" onClick={onClick}>
    <span>‹</span>
  </div>
);

export default function Results() {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const answers = {
    q1: localStorage.getItem('q1'),
    q2: localStorage.getItem('q2'),
    q3: localStorage.getItem('q3'),
    q4: localStorage.getItem('q4'),
    q5: localStorage.getItem('q5'),
  };

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('wishlist')) || [];
    setWishlist(saved);
  }, []);

  useEffect(() => {
    fetch('https://jeval.com.au/collections/hair-care/products.json?page=1')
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
    localStorage.setItem('wishlist', JSON.stringify(updated));
  };

  const restartQuiz = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  const sliderSettings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: Math.min(products.length, 2),
    slidesToScroll: 1,
    arrows: products.length > 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
    ],
  };
  const noMatches = products.length === 0;
  
  return (
    <div className="results-wrapper">
      <div className="hero">
        <h1>Build your everyday self care routine.</h1>
        <p>
          Perfect for if you're looking for soft, nourished skin, our moisturizing
          body washes are made with skin-natural nutrients that work with your skin to
          replenish moisture.
        </p>
        <button className="outline-btn" onClick={restartQuiz}>
          Retake the quiz
        </button>
      </div>

      <div className="content-row">
        <div className="routine-box">
          <h2>Daily routine</h2>
          <p>
            Perfect for if you're looking for soft, nourished skin, our moisturizing
            body washes are made with skin-natural nutrients that work with your skin
            to replenish moisture. With a light formula, the bubbly lather leaves
            your skin feeling cleansed and cared for.
          </p>
        </div>

        <div className="slider-box">
          {products.length === 0 ? (
            <p>No matching products found.</p>
          ) : (
            <Slider {...sliderSettings}>
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <img
                    src={
                      product.images?.[0]?.src ||
                      'https://via.placeholder.com/300x300?text=No+Image'
                    }
                    alt={product.title}
                    className="product-image"
                  />
                  <h4>{product.title}</h4>
                  <p className="product-description">
                    {product.body_html.replace(/<[^>]*>?/gm, '').slice(0, 100)}...
                  </p>
                  <div className="bottom-row">
                    <span className="product-price">
                      ${product.variants[0].price}
                    </span>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="wishlist-btn"
                    >
                      {wishlist.includes(product.id) ? <FaHeart /> : <FaRegHeart />}
                    </button>
                  </div>
                </div>
              ))}
            </Slider>
          )}
        </div>
      </div>
    </div>
  );
}
