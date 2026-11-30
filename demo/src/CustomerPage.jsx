import { useState } from 'react'
import './CustomerPage.css'

const SHOP_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN
const STOREFRONT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN
const API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2026-10'

const CUSTOMER_CREATE_MUTATION = `
  mutation CreateCustomer($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer {
        id
        firstName
        lastName
        email
      }
      customerUserErrors {
        code
        field
        message
      }
    }
  }
`

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  updates: false,
}

export default function CustomerPage() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function updateField(event) {
    const { name, value, checked, type } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    setError('')
    setSuccess('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (form.password !== form.confirmPassword) {
      setError('The passwords do not match. Please check them and try again.')
      return
    }

    if (!SHOP_DOMAIN || !STOREFRONT_TOKEN) {
      setError('Shopify customer registration is not configured. Check VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN in demo/.env.local.')
      return
    }

    setLoading(true)
    try {
      const input = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        password: form.password,
        acceptsMarketing: form.updates,
      }
      if (form.phone.trim()) input.phone = form.phone.trim()

      const response = await fetch(`https://${SHOP_DOMAIN}/api/${API_VERSION}/graphql.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': STOREFRONT_TOKEN,
        },
        body: JSON.stringify({ query: CUSTOMER_CREATE_MUTATION, variables: { input } }),
      })

      const result = await response.json()
      const customerErrors = result.data?.customerCreate?.customerUserErrors ?? []
      const graphQLErrors = result.errors ?? []

      if (!response.ok || graphQLErrors.length || customerErrors.length || !result.data?.customerCreate?.customer) {
        const messages = [...graphQLErrors, ...customerErrors].map((item) => item.message).filter(Boolean)
        const hasAccessError = [...graphQLErrors, ...customerErrors].some((item) => item.extensions?.code === 'ACCESS_DENIED' || item.code === 'ACCESS_DENIED')
        if (hasAccessError) {
          throw new Error('Shopify denied customer creation. Enable the unauthenticated_write_customers Storefront API access scope for this token, then create or rotate the token and restart Vite.')
        }
        throw new Error(messages.join(' ') || `Shopify could not create the customer (HTTP ${response.status}).`)
      }

      const customer = result.data.customerCreate.customer
      
       (`Your customer account for ${customer.email} was created. Check your inbox for any account activation instructions from Shopify.`)
      setForm(initialForm)
    } catch (submitError) {
      setError(submitError.message || 'Unable to create the customer. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="customer-page">
      <header className="catalog-header">
        <a className="catalog-brand" href="/">Studio<span>Supply</span></a>
        <nav aria-label="Main navigation">
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a className="active" href="/customer" aria-current="page">Customer</a>
          <a href="/contact">Contact</a>
        </nav>
      </header>

      <section className="customer-intro">
        <p className="customer-eyebrow">A PLACE FOR GOOD THINGS</p>
        <h1>Make it<br /><em>personal.</em></h1>
        <p>Create a Studio Supply customer account to keep your store experience personal and convenient.</p>
      </section>

      <section className="customer-content" aria-label="Create a customer account">
        <div className="customer-side-note">
          <span className="customer-mark" aria-hidden="true">✳</span>
          <p>A few details help us create your account and make your experience feel like yours.</p>
          <a href="/contact">Need a hand? Get in touch ↗</a>
        </div>

        <form className="customer-form" onSubmit={handleSubmit}>
          <p className="customer-form-heading">Your details</p>
          <div className="customer-form-row">
            <div className="customer-field">
              <label htmlFor="customer-first-name">First name</label>
              <input id="customer-first-name" name="firstName" value={form.firstName} onChange={updateField} autoComplete="given-name" placeholder="Jane" required disabled={loading} />
            </div>
            <div className="customer-field">
              <label htmlFor="customer-last-name">Last name</label>
              <input id="customer-last-name" name="lastName" value={form.lastName} onChange={updateField} autoComplete="family-name" placeholder="Smith" required disabled={loading} />
            </div>
          </div>
          <div className="customer-field">
            <label htmlFor="customer-email">Email address</label>
            <input id="customer-email" type="email" name="email" value={form.email} onChange={updateField} autoComplete="email" placeholder="jane@example.com" required disabled={loading} />
          </div>
          <div className="customer-field">
            <label htmlFor="customer-phone">Phone <span>(optional)</span></label>
            <input id="customer-phone" type="tel" name="phone" value={form.phone} onChange={updateField} autoComplete="tel" placeholder="Include country code, e.g. +1" disabled={loading} />
          </div>
          <div className="customer-field">
            <label htmlFor="customer-password">Password</label>
            <input id="customer-password" type="password" name="password" value={form.password} onChange={updateField} autoComplete="new-password" minLength={5} placeholder="At least 5 characters" required disabled={loading} />
          </div>
          <div className="customer-field">
            <label htmlFor="customer-confirm-password">Confirm password</label>
            <input id="customer-confirm-password" type="password" name="confirmPassword" value={form.confirmPassword} onChange={updateField} autoComplete="new-password" minLength={5} placeholder="Enter your password again" required disabled={loading} />
          </div>
          <label className="customer-consent">
            <input type="checkbox" name="updates" checked={form.updates} onChange={updateField} disabled={loading} />
            <span>Send me occasional notes about new pieces and studio news.</span>
          </label>
          <button type="submit" className="customer-submit" disabled={loading}>
            {loading ? 'Creating account…' : 'Create customer account'} <span aria-hidden="true">↗</span>
          </button>
          <p className="customer-privacy">Your password is sent directly to Shopify over HTTPS and is never stored by this page.</p>
          {error && <p className="customer-error" role="alert">{error}</p>}
          {success && <p className="customer-success" role="status">{success}</p>}
        </form>
      </section>

      <footer className="catalog-footer"><span>CRAFTED WITH INTENTION</span><span>© STUDIO SUPPLY</span></footer>
    </main>
  )
}
