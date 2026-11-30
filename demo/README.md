# React + Vite

## Shopify products page

Visit `/products` to see the first five products from your Shopify storefront. The page requests product titles, featured images, starting prices, and up to 20 variants per product through Shopify's Storefront GraphQL API.

To connect your store, copy `.env.example` to `.env.local` and fill in your store's `*.myshopify.com` domain and a public Storefront API access token. Enable the Storefront API product listing access for the token. Restart the Vite dev server after changing environment values. These `VITE_` values are sent to the browser, so use only a public Storefront API token, never an Admin API token.

Shopify docs: [Storefront products query](https://shopify.dev/docs/api/storefront/latest/queries/products).

---

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
