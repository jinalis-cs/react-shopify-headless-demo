import { useEffect, useState } from 'react'
import './ProductsPage.css'

const SHOP_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN
const API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2026-10'

const PRODUCTS_QUERY = `
  query FirstFiveProducts {
    products(first: 5) {
      nodes {
        id
        title
        featuredImage { url altText }
        priceRange { minVariantPrice { amount currencyCode } }
        variants(first: 20) {
          nodes {
            id
            title
            price { amount currencyCode }
            selectedOptions { name value }
          }
        }
      }
    }
  }
`

function formatMoney(money) {
  if (!money) return 'Price unavailable'
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: money.currencyCode,
  }).format(Number(money.amount))
}

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!SHOP_DOMAIN || !STOREFRONT_TOKEN) {
      setError('Add your Shopify store domain and Storefront API token to demo/.env.local to load products.')
      setLoading(false)
      return
    }

    const controller = new AbortController()
    async function loadProducts() {
      try {
        const response = await fetch(`https://${SHOP_DOMAIN}/api/${API_VERSION}/graphql.json`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
          },
          body: JSON.stringify({ query: PRODUCTS_QUERY }),
          signal: controller.signal,
        })
        const result = await response.json()
        if (!response.ok || result.errors?.length) {
          throw new Error(result.errors?.map((item) => item.message).join(' ') || 'Shopify could not load products.')
        }
        setProducts(result.data?.products?.nodes ?? [])
      } catch (loadError) {
        if (loadError.name !== 'AbortError') setError(loadError.message || 'Unable to load products from Shopify.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadProducts()
    return () => controller.abort()
  }, [])

  return (
    <main className="catalog-page">
      <header className="catalog-header">
        <a className="catalog-brand" href="/">Studio<span>Supply</span></a>
        <nav aria-label="Main navigation">
          <a href="/">Home</a>
          <a className="active" href="/products" aria-current="page">Products</a>
          <a href="/customer">Customer</a>
          <a href="/contact">Contact</a>
        </nav>
        <span className="catalog-count">SHOPIFY CATALOG</span>
      </header>

      <section className="catalog-intro">
        <p className="catalog-eyebrow">THE COLLECTION · 01—05</p>
        <h1>Objects for<br /><em>every day.</em></h1>
        <p className="catalog-copy">A considered selection from our store. Made to be used, loved, and lived with.</p>
      </section>

      {loading && <div className="catalog-state" role="status"><span className="loading-dot" /> Connecting to your Shopify store…</div>}
      {error && <div className="catalog-state catalog-error" role="alert">{error}</div>}
      {!loading && !error && products.length === 0 && <div className="catalog-state">No products are available in the store yet.</div>}

      {!loading && !error && products.length > 0 && (
        <section className="product-grid" aria-label="First five Shopify products">
          {products.map((product, index) => (
            <article className="catalog-card" key={product.id}>
              <div className="catalog-image-wrap">
                <span className="catalog-index">0{index + 1}</span>
                {product.featuredImage?.url ? (
                  <img src={product.featuredImage.url} alt={product.featuredImage.altText || product.title} loading="lazy" />
                ) : (
                  <div className="image-placeholder" aria-label="No product image">Image coming soon</div>
                )}
              </div>
              <div className="catalog-card-info">
                <div className="catalog-title-price">
                  <h2>{product.title}</h2>
                  <p>{formatMoney(product.priceRange?.minVariantPrice)}</p>
                </div>
                <p className="variant-label">VARIANTS <span>{product.variants?.nodes?.length ?? 0}</span></p>
                <ul className="variant-list">
                  {(product.variants?.nodes ?? []).map((variant) => (
                    <li key={variant.id}>
                      <span>{variant.selectedOptions?.map((option) => option.value).join(' / ') || variant.title}</span>
                      <span>{formatMoney(variant.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>
      )}
      <footer className="catalog-footer"><span>CRAFTED WITH INTENTION</span><span>© STUDIO SUPPLY</span></footer>
    </main>
  )
}
