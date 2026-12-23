# SS Garment · Custom T-shirt storefront

A Next.js and TypeScript storefront for choosing a shirt, adding artwork and checking a cart before ordering. The catalog uses sample products. Checkout is a demo. Please keep real orders, payment information and customer data out of the app.

## Make your first contribution

**New to the project?** Try the gallery with a keyboard or add a shirt to the cart. You can reproduce both flows locally without a database, an account or API keys.

[Find a good first issue](https://github.com/Santosh0607/WebApp-Ecommerce/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) · [All open issues](https://github.com/Santosh0607/WebApp-Ecommerce/issues?q=is%3Aissue+is%3Aopen) · [Work in progress](https://github.com/Santosh0607/WebApp-Ecommerce/pulls) · [Contribution guide](CONTRIBUTING.md)

Start with one problem you can reproduce. Check that the issue is still open and skim the latest comments and pull requests. Leave a short note about your approach before you begin so others can avoid duplicating your work.

### Run the storefront without a database

[Fork the repository](https://github.com/Santosh0607/WebApp-Ecommerce/fork), clone your fork, then run these commands in its root with Node.js 22 and npm. Internet access is needed for initial dependency installation. Inter and Poppins are bundled from the locked npm packages; the app does not request them from Google Fonts.

```sh
git switch -c fix/my-change
npm ci --ignore-scripts --no-audit --no-fund
npx --no-install prisma generate
npm test
npm run dev
```

Open [the catalog](http://localhost:3000/products) or [the gallery](http://localhost:3000/gallery). Use the port printed by Next.js if it picked a different one. You can skip `.env` and database setup for the five examples in the table.

### Pick a problem to reproduce

| Try this locally | What should happen | Start here |
| --- | --- | --- |
| [Tab through gallery cards](https://github.com/Santosh0607/WebApp-Ecommerce/issues/12) without moving the mouse. | Focused controls stay visible and have names. | [Gallery](app/gallery/page.tsx) |
| [Toggle a password](https://github.com/Santosh0607/WebApp-Ecommerce/issues/16) with Space, using dummy text. Do not submit. | The button announces its next action and keeps focus. | [Login](app/login/page.tsx) and [registration](app/register/page.tsx) |
| [Add a shirt and visit the cart](https://github.com/Santosh0607/WebApp-Ecommerce/issues/17). | The demo explains that checkout is unavailable and offers a route back to shopping. | [Cart](app/cart/page.tsx) |
| [Add the same shirt twice](https://github.com/Santosh0607/WebApp-Ecommerce/issues/14). | Each action shows one message. The second describes the quantity change. | [Cart context](app/context/CartContext.tsx) |
| [Check a catalog thumbnail](https://github.com/Santosh0607/WebApp-Ecommerce/issues/3) after adding a shirt. | Custom artwork takes priority, then a product image, then the bag icon. | [Cart preview](app/cart/page.tsx) |

**Testing thumbnails?** The sample catalog uses a placeholder URL. For a local check, temporarily set one product’s `image` to `/uploads/black-tshirt.png` in [the catalog](app/products/page.tsx). Remove the old cart line and add the product again. Repeat with a missing image URL to test the fallback. Revert the sample data change before submitting.

### Explore a larger change

- **Catalog** · [Select a size](https://github.com/Santosh0607/WebApp-Ecommerce/issues/2), [save a favorite](https://github.com/Santosh0607/WebApp-Ecommerce/issues/5) or [focus the search box from the header](https://github.com/Santosh0607/WebApp-Ecommerce/issues/13). Compare the Classic Crew Neck and Oversized Tee in [the product list](app/products/page.tsx). They support different sizes.
- **Design editor** · [Carry the selected shirt into the editor](https://github.com/Santosh0607/WebApp-Ecommerce/issues/4) or [keep the last design when a file cannot be read](https://github.com/Santosh0607/WebApp-Ecommerce/issues/15). The [route](app/design/page.tsx) loads [DesignStudio](app/design/DesignStudio.tsx), which owns the shirt and artwork state. The editor requests database-backed images.

### Send a focused pull request

Describe what broke, what changed and how you checked it. Include a regression test for changed behavior and a screenshot for visual changes. For app changes, run `npm run build` after stopping the dev server. Mention any checks you skipped. First-time contributors may see checks waiting for approval. [Here is how that works](CONTRIBUTING.md#first-time-pull-request-checks).

## Run just the helper tests

With Node.js 24 and npm, run these commands from a terminal. No dependency installation, database or credentials are needed.

```sh
git clone https://github.com/Santosh0607/WebApp-Ecommerce.git
cd WebApp-Ecommerce
npm test
```

This suite covers cart storage and copying editor links. Test React interactions separately in a browser.

## Optional setup for database features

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
[Security](SECURITY.md) for private reporting. The code is licensed under [MIT](LICENSE).
