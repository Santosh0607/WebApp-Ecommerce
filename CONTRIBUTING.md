# Contributing

Start with a reproducible problem. Search existing issues, describe the expected
behavior, and mention the affected route and browser. For a larger feature,
discuss the scope before writing code.

1. Fork the repository and create a focused branch from main.
2. Follow the README for local setup. Use fictitious products and artwork.
3. Add a regression test for behavior changes. Run npm test and, for app
   changes, npm run build. Report any skipped checks and the reason.
4. Open a pull request with the problem, what changed, and how you tested it.
   Include a screenshot for a visual change, with personal details removed.

## First-time pull request checks

If checks on your fork pull request are waiting for approval, you don't need
to push another commit to start them. A maintainer will review the changes first.
Include the result of `npm test` in your pull request and note any checks
you couldn't run.

For maintainers: Review **Files changed**, especially workflow and dependency
changes, before approving Actions to run. If the changes are safe and GitHub
asks for approval, select **Approve workflows to run** in the pull request's
merge status panel. Wait for both the cart tests and the app build before
merging. Keep the existing fork approval requirement in place.

[GitHub guide: Approve workflow runs from public forks](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/approve-runs-from-forks)

## First frontend change without a database

The product list in `app/products/page.tsx` uses sample data. You can work on
the catalog filters or the mobile menu without a Supabase account, production
credentials, or a database migration. Use Node.js 22 and npm in a fresh clone of your fork.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npx --no-install prisma generate
npm test
npm run dev
```

Open http://localhost:3000/products. For a filter test, search for
`Classic Crew Neck`, then `no-such-shirt`. Check the count and whether the
empty state helps you return to the catalog. For the menu, switch to a phone
viewport and try navigating with Tab, Enter and Escape.

This setup needs internet access to install dependencies. Font files are then served
by the app itself, without a Google Fonts connection. It does not
configure payments, background removal or database-backed pages. Never use
real passwords with the demo login.

## Manual cart checks

- Add a catalog product, reload the page and verify its quantity and total.
- Change quantity, remove the last item and refresh. The cart should stay empty.
- Add two different designs and verify each preview survives a refresh.
- Block site storage in a test profile. Check that the cart remains usable in
  memory and that the warning explains why changes may disappear.
- Navigate with a keyboard and check the accessible names of quantity controls.

Keep credentials, database dumps and real orders out of issues and pull requests.
See SECURITY.md for sensitive reports.
