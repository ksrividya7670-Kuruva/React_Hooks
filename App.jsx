import { useState } from 'react';
import './App.css';

const SHOES = [
  { id: 1, name: 'Nike Air Max', price: 120, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80' },
  { id: 2, name: 'Adidas Ultraboost', price: 180, image: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=500&q=80' },
  { id: 3, name: 'Puma RS-X', price: 110, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80' },
  { id: 4, name: 'New Balance 574', price: 90, image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=500&q=80' },
  { id: 5, name: 'Vans Old Skool', price: 65, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&q=80' },
  { id: 6, name: 'Converse Chuck Taylor', price: 60, image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500&q=80' },
];

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (shoe) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === shoe.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...shoe, quantity: 1 }];
    });
  };

  const removeFromCart = (shoeId) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === shoeId);
      if (existing.quantity === 1) {
        return prevCart.filter((item) => item.id !== shoeId);
      }
      return prevCart.map((item) =>
        item.id === shoeId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="container">
      <div className="shoes-section">
        <h2>Available Shoes</h2>
        <div className="shoes-grid">
          {SHOES.map((shoe) => (
            <div key={shoe.id} className="shoe-card">
              <img src={shoe.image} alt={shoe.name} />
              <div className="shoe-details">
                <h3>{shoe.name}</h3>
                <p>${shoe.price}</p>
                <button onClick={() => addToCart(shoe)}>Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="cart-section">
        <h2>Shopping Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div>
                  <h4>{item.name}</h4>
                  <p>${item.price} x {item.quantity}</p>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => removeFromCart(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)}>+</button>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <h3>Total: ${cartTotal}</h3>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
