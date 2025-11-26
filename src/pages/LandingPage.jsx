import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="company-description">
          Welcome to Paradise Nursery, your premier destination for beautiful houseplants.
          We bring nature's beauty into your home with our carefully curated collection of
          indoor plants. From air-purifying varieties to stunning tropical specimens,
          we have the perfect green companion for every space. Our plants are
          hand-selected for health and beauty, ensuring you receive only the finest
          specimens to transform your living space into a lush paradise.
        </p>
        <Link to="/products" className="get-started-btn">
          Get Started
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;
