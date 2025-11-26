import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import plants, { categories } from '../data/plants';
import Header from '../components/Header';
import './ProductsPage.css';

function ProductsPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  const isInCart = (plantId) => {
    return cartItems.some((item) => item.id === plantId);
  };

  return (
    <div className="products-page">
      <Header />
      <main className="products-main">
        <h1 className="products-title">Our Plants Collection</h1>

        {categories.map((category) => (
          <section key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="plants-grid">
              {plants
                .filter((plant) => plant.category === category)
                .map((plant) => (
                  <div key={plant.id} className="plant-card">
                    <div className="plant-image-container">
                      <img
                        src={plant.image}
                        alt={plant.name}
                        className="plant-image"
                      />
                    </div>
                    <div className="plant-info">
                      <h3 className="plant-name">{plant.name}</h3>
                      <p className="plant-description">{plant.description}</p>
                      <p className="plant-price">${plant.price}</p>
                      <button
                        className={`add-to-cart-btn ${isInCart(plant.id) ? 'in-cart' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={isInCart(plant.id)}
                      >
                        {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductsPage;
