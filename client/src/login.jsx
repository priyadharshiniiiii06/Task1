import { useState } from 'react'

function Login() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  return (
    <div className="login">
      <h1>🍴 FoodieHub</h1>
      <h2>Welcome Back!</h2>
      <p>Login to order your favourite food.</p>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={() => alert('Welcome ' + name + '!')}>
        Login
      </button>

      <p>Don't have an account? Sign Up</p>
    </div>
  )
}

export default Login