# SS Garment | Custom T-shirt storefront

This is a Next.js and TypeScript demo of a custom T-shirt shop. You can browse sample shirts, experiment with the design editor, and try the cart.

The catalog is sample data and checkout does not place real orders. Do not enter customer information, payment details or real passwords.

## Run it locally

If you just want to look around, clone the repository. Use Node.js 22 and npm. Internet access is needed to download dependencies and fonts.

```sh
git clone https://github.com/Santosh0607/WebApp-Ecommerce.git
cd WebApp-Ecommerce
npm ci --ignore-scripts --no-audit --no-fund
npx --no-install prisma generate
npm test
npm run dev
```

Open the [catalog](http://localhost:3000/products) or [gallery](http://localhost:3000/gallery). If Next.js chooses another port, use the one printed in your terminal. Try adding a shirt to the cart, refreshing the page, and changing its quantity. These frontend flows work without a database, account, API keys or `.env` file. The design editor requests database-backed images, so that part is not a complete offline demo.

### Run the helper tests without installing dependencies

From a fresh clone, use Node.js 24 and npm:

```sh
npm test
```

No dependency installation, database or credentials are needed for this suite. It checks cart storage and copying editor links; use a browser to check React interactions. GitHub Actions uses Node 24 for these tests and Node 22 for the app build.

## Optional database setup

You do not need this for the frontend examples below.

1. Copy `.env.example` to `.env` and use a disposable development database.
2. Set `DATABASE_URL` and `DIRECT_URL` for PostgreSQL. Use Supabase settings from your own development project. Image background removal needs a PhotoRoom key. Keep private values out of `NEXT_PUBLIC_` variables.
3. Run `npm ci` to install the locked dependencies and generate the Prisma client.
4. Verify both database URLs point to your empty development database before running `npx prisma db push`. Stop if Prisma warns about data loss.
5. Run `npm run dev` and open http://localhost:3000/products.
6. Stop the dev server and run `npm run build` to check a production build locally.

## Contributing

[Unassigned first issues without a linked PR](https://github.com/Santosh0607/WebApp-Ecommerce/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22+no%3Aassignee+-linked%3Apr) · [All open issues](https://github.com/Santosh0607/WebApp-Ecommerce/issues?q=is%3Aissue+is%3Aopen) · [Pull requests](https://github.com/Santosh0607/WebApp-Ecommerce/pulls) · [Contribution guide](CONTRIBUTING.md)

If you are new here, try reproducing one small problem first. Check the issue's current status, comments and pull requests before starting and leave a short note about your approach. [Fork the repository](https://github.com/Santosh0607/WebApp-Ecommerce/fork), clone your fork, and make a branch for your change:

```sh
git switch -c fix/my-change
```

Follow the local setup above. Here are some examples worth trying without configuring a database. The expected behavior is the goal of each issue, not a promise that it is already implemented.

| Try this | Expected behavior | Code |
| --- | --- | --- |
| [Tab through gallery cards](https://github.com/Santosh0607/WebApp-Ecommerce/issues/12) without using the mouse. | Focused controls stay visible and have names. | [Gallery](app/gallery/page.tsx) |
| [Toggle a password](https://github.com/Santosh0607/WebApp-Ecommerce/issues/16) with Space. Use dummy text; do not submit. | The button announces its next action and keeps focus. | [Login](app/login/page.tsx) and [registration](app/register/page.tsx) |
| [Add a shirt and visit the cart](https://github.com/Santosh0607/WebApp-Ecommerce/issues/17). | The demo explains that checkout is unavailable and offers a way back to shopping. | [Cart](app/cart/page.tsx) |
| [Add the same shirt twice](https://github.com/Santosh0607/WebApp-Ecommerce/issues/14). | One message appears per action; the second describes the quantity change. | [Cart context](app/context/CartContext.tsx) |
| [Check a catalog thumbnail](https://github.com/Santosh0607/WebApp-Ecommerce/issues/3) after adding a shirt. | Custom artwork takes priority, followed by a product image and then the bag icon. | [Cart preview](app/cart/page.tsx) |

For thumbnail tests, the sample catalog uses a placeholder URL. Temporarily set one product's `image` to `/uploads/black-tshirt.png` in [the catalog](app/products/page.tsx). Remove the old cart line and add the product again. Repeat with a missing image URL to check the fallback. Revert that sample data change before submitting.

For a larger change:

- **Catalog:** [Select a size](https://github.com/Santosh0607/WebApp-Ecommerce/issues/2), [save a favorite](https://github.com/Santosh0607/WebApp-Ecommerce/issues/5) or [focus search from the header](https://github.com/Santosh0607/WebApp-Ecommerce/issues/13). Compare the Classic Crew Neck and Oversized Tee in [the product list](app/products/page.tsx); they support different sizes.
- **Editor:** [Carry the selected product into the editor](https://github.com/Santosh0607/WebApp-Ecommerce/issues/4) or [keep the last design when a file cannot be read](https://github.com/Santosh0607/WebApp-Ecommerce/issues/15). The [route](app/design/page.tsx) loads [DesignStudio](app/design/DesignStudio.tsx), which owns the shirt and artwork state.

Keep pull requests focused. Describe the problem, your change and how you tested it. Include a regression test for changed behavior and a screenshot for visual changes. Run `npm test` and, for app changes, stop the dev server and run `npm run build`. Mention anything you couldn't check. First-time contributors may see their checks waiting for approval; [the contribution guide explains why](CONTRIBUTING.md#first-time-pull-request-checks).

Thanks to the contributors who have helped improve the project. [See the contributor history](https://github.com/Santosh0607/WebApp-Ecommerce/graphs/contributors).

See [Contributing](CONTRIBUTING.md) for manual checks and [Security](SECURITY.md) for private reporting. The code is licensed under [MIT](LICENSE).
