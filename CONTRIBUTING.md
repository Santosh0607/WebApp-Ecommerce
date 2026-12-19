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

## Manual cart checks

- Add a catalog product, reload the page and verify its quantity and total.
- Change quantity, remove the last item and refresh. The cart should stay empty.
- Add two different designs and verify each preview survives a refresh.
- Block site storage in a test profile. Check that the cart remains usable in
  memory and that the warning explains why changes may disappear.
- Navigate with a keyboard and check the accessible names of quantity controls.

Keep credentials, database dumps and real orders out of issues and pull requests.
See SECURITY.md for sensitive reports.
