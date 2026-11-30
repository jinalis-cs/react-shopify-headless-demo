import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './DemoPage.css'

const initialProducts = ['Notebook', 'Desk lamp', 'Ceramic mug']

function ProductCard({ name, price }) {
  const [quantity, setQuantity] = useState(0)

  return (
    <article className="practice-product-card">
      <h3>{name}</h3>
      <p>Unit price: ${price}</p>
      <div className="practice-quantity">
        <span>Quantity</span>
        <button type="button" onClick={() => setQuantity((value) => value + 1)} aria-label={`Add one ${name}`}>+</button>
        <output>{quantity}</output>
        <button type="button" onClick={() => setQuantity((value) => Math.max(0, value - 1))} disabled={quantity === 0} aria-label={`Remove one ${name}`}>−</button>
      </div>
      <strong>Total: ${(price * quantity).toFixed(2)}</strong>
    </article>
  )
}

export default function DemoPage() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [isShowing, setIsShowing] = useState(false)
  const [productName, setProductName] = useState('')
  const [products, setProducts] = useState(initialProducts)
  const [userName, setUserName] = useState('')
  const [userAge, setUserAge] = useState('')
  const [users, setUsers] = useState([])

  function addProduct(event) {
    event.preventDefault()
    const value = productName.trim()
    if (!value) return
    setProducts((current) => [...current, value])
    setProductName('')
  }

  function addUser(event) {
    event.preventDefault()
    const nameValue = userName.trim()
    if (!nameValue || !userAge) return
    setUsers((current) => [...current, { id: crypto.randomUUID(), name: nameValue, age: userAge }])
    setUserName('')
    setUserAge('')
  }

  return (
    <main className="react-demo-page">
      <header className="practice-header">
        <a className="practice-brand" href="/">Studio<span>Supply</span></a>
        <nav aria-label="Main navigation">
          <a href="/">Store home</a>
          <a href="/products">Products</a>
          <a className="active" href="/demo" aria-current="page">React practice</a>
        </nav>
      </header>

      <section className="practice-intro">
        <p className="practice-kicker">A SANDBOX FOR LEARNING</p>
        <h1>React <em>practice.</em></h1>
        <p>Try state, events, lists, forms, and reusable components here. Changes you make are local to this page.</p>
      </section>

      <section className="practice-grid" aria-label="React practice exercises">
        <article className="practice-panel">
          <p className="practice-number">01 · STATE</p>
          <h2>Counter</h2>
          <p>Use a click event to update a number.</p>
          <div className="practice-counter"><output aria-live="polite">{count}</output><div>
            <button type="button" onClick={() => setCount((value) => value - 1)}>−</button>
            <button type="button" onClick={() => setCount((value) => value + 1)}>+</button>
          </div></div>
        </article>

        <article className="practice-panel">
          <p className="practice-number">02 · CONTROLLED INPUT</p>
          <h2>Your name</h2>
          <label className="practice-label" htmlFor="practice-name">Type something</label>
          <input id="practice-name" className="practice-input" value={name} onChange={(event) => setName(event.target.value)} placeholder="Start typing…" />
          <p className="practice-result">{name ? `Hello, ${name}!` : 'Your text will appear here.'}</p>
        </article>

        <article className="practice-panel">
          <p className="practice-number">03 · CONDITIONAL RENDERING</p>
          <h2>Toggle content</h2>
          <p>Show or hide a message with state.</p>
          <button className="practice-button" type="button" onClick={() => setIsShowing((value) => !value)}>{isShowing ? 'Hide message' : 'Show message'}</button>
          {isShowing && <p className="practice-result">The message is visible. You toggled it with React.</p>}
        </article>

        <article className="practice-panel">
          <p className="practice-number">04 · ARRAYS</p>
          <h2>Product list</h2>
          <form className="practice-add-form" onSubmit={addProduct}>
            <label className="practice-label" htmlFor="practice-product">Add an item</label>
            <div><input id="practice-product" className="practice-input" value={productName} onChange={(event) => setProductName(event.target.value)} placeholder="e.g. Sketchbook" /><button className="practice-button" type="submit">Add</button></div>
          </form>
          <ul className="practice-list">{products.map((product, index) => <li key={`${product}-${index}`}>{product}</li>)}</ul>
        </article>

        <article className="practice-panel">
          <p className="practice-number">05 · OBJECTS + FORMS</p>
          <h2>People list</h2>
          <form className="practice-user-form" onSubmit={addUser}>
            <div><label className="practice-label" htmlFor="practice-user-name">Name</label><input id="practice-user-name" className="practice-input" value={userName} onChange={(event) => setUserName(event.target.value)} placeholder="Full name" required /></div>
            <div><label className="practice-label" htmlFor="practice-user-age">Age</label><input id="practice-user-age" className="practice-input" type="number" min="1" max="120" value={userAge} onChange={(event) => setUserAge(event.target.value)} placeholder="Age" required /></div>
            <button className="practice-button" type="submit">Add person</button>
          </form>
          {users.length > 0 ? <ul className="practice-list">{users.map((user) => <li key={user.id}>{user.name} <span>Age {user.age}</span></li>)}</ul> : <p className="practice-result">People you add will show here.</p>}
        </article>

        <article className="practice-panel practice-panel-wide">
          <p className="practice-number">06 · REUSABLE COMPONENTS</p>
          <h2>Product cards</h2>
          <p>Each card manages its own quantity state.</p>
          <div className="practice-cards">{products.map((product, index) => <ProductCard key={`${product}-${index}`} name={product} price={10 + index * 5} />)}</div>
        </article>
      </section>

      <section className="practice-starter">
        <div className="practice-logos" aria-label="React and Vite logos">
          <img src={heroImg} className="practice-hero-image" alt="" />
          <img src={reactLogo} className="practice-react-logo" alt="React" />
          <img src={viteLogo} className="practice-vite-logo" alt="Vite" />
        </div>
        <div><p className="practice-kicker">THE ORIGINAL STARTER</p><h2>Keep experimenting.</h2><p>Try editing <code>src/DemoPage.jsx</code> and save to see Vite refresh the page.</p></div>
        <a className="practice-button practice-link-button" href="https://react.dev/learn" target="_blank" rel="noreferrer">React learning guide ↗</a>
      </section>

      <footer className="practice-footer"><a href="/">← Back to Studio Supply</a><span>YOUR REACT PLAYGROUND</span></footer>
    </main>
  )
}
