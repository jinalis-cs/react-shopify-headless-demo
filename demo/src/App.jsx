import HomePage from './HomePage.jsx'
import ProductsPage from './ProductsPage.jsx'
import Contact from './ContactPage.jsx'
import CustomerPage from './CustomerPage.jsx'
import DemoPage from './DemoPage.jsx'

function App() {
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/'

  if (currentPath === '/products') return <ProductsPage />
  if (currentPath === '/contact') return <Contact />
  if (currentPath === '/customer') return <CustomerPage />
  if (currentPath === '/demo') return <DemoPage />
  return <HomePage />
}

export default App
