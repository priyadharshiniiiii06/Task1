import { useEffect, useState } from 'react'
import './App.css'
import Login from './Login'

function App() {
  const [message, setMessage] = useState('Checking...')
  const [order, setOrder] = useState('')
  const [cart, setCart] = useState([])

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(() => setMessage('Backend connection failed'))
  }, [])

  const foods = [
    { name: 'Pizza', price: '₹199', emoji: '🍕' },
    { name: 'Burger', price: '₹129', emoji: '🍔' },
    { name: 'Biryani', price: '₹179', emoji: '🍛' },
    { name: 'Dosa', price: '₹79', emoji: '🥞' }
  ]

  return (
    <div>
      <Login />
      <nav>
        <h2>🍴 FoodieHub</h2>
        <span>Home | Menu | Contact</span>
      </nav>

      <h1>Welcome to FoodieHub</h1>
      <h2>Delicious Food, Delivered Fresh!</h2>
      <p>Order your favourite food online!</p>

      <h3>Our Popular Foods</h3>

      <div className="food-container">
        {foods.map((food, index) => (
          <div className="food-card" key={index}>
            <h2>{food.emoji}</h2>
            <h3>{food.name}</h3>
            <p>{food.price}</p>
            <button onClick={() => {
  setCart([...cart, food])
  setOrder(food.name + ' added to cart!')
}}>
  Order Now
</button>
          </div>
        ))}
      </div>
      {order && <h3>{order}</h3>}
      <h2>🛒 My Cart ({cart.length})</h2>
      {cart.map((item, index) => (
  <p key={index}>
  {item.emoji} {item.name} - {item.price}
  <button onClick={() => setCart(cart.filter((_, i) => i !== index))}>
    Remove
  </button>
</p>
))}
<h3>
  Total: ₹{cart.reduce((total, item) => total + Number(item.price.replace('₹', '')), 0)}
</h3>
<button onClick={() => {
  if (cart.length > 0) {
    alert('Your order has been placed successfully!')
    setCart([])
  } else {
    alert('Please add food to your cart!')
  }
}}>
  Place Order
</button>

{cart.map((item, index) => (
  <p key={index}>{item.emoji} {item.name} - {item.price}</p>
))}

      <p className="status">Backend Status: {message}</p>
    </div>
  )
}

export default App