# SS Garment · Custom T-shirt storefront

Explore a Next.js storefront for custom apparel. Browse sample products at
`/products`, work on artwork at `/design`, and review sizes, colors and quantities
at `/cart`. This is a development project. The checkout button is a placeholder.
Do not use the demo to take payments or collect real customer data.

## Run the cart tests

With Node.js 24 and npm, run these commands from a terminal.
No database, credentials or dependency installation is needed for this suite.

```sh
git clone https://github.com/Santosh0607/WebApp-Ecommerce.git
cd WebApp-Ecommerce
npm test
```

The tests exercise browser storage helpers, including corrupted carts and failed
writes. They do not exercise the React interface or server routes.

## Run the development app

1. Copy `.env.example` to `.env`. Use only a disposable development database.
2. Set DATABASE_URL and DIRECT_URL for PostgreSQL. Use the Supabase settings
   from your own development project. Image background removal requires a
   PhotoRoom key. Keep private values out of NEXT_PUBLIC_ variables.
3. Run `npm ci` to install the locked dependencies and generate the Prisma client.
4. Verify both URLs point to your empty development database before running
   `npx prisma db push`. Stop if Prisma warns about data loss.
5. Run `npm run dev` and open http://localhost:3000/products.
6. Check a production build locally with `npm run build`.

See [Contributing](CONTRIBUTING.md) for manual checks and
[Security](SECURITY.md) for private reporting. Code license: [MIT](LICENSE).
