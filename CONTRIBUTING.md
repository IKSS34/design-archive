# Contributing to Design Archive

Thank you for helping grow this open-source design directory!

## Curation Standards

We curate high-craft references across branding, studios, web design, type foundries, typography, books, photography, and design tools.

- **Canonical URLs only:** Strip tracking parameters (`utm_*`, `fbclid`, `igsh`, `srsltid`, etc.).
- **No piracy or spam:** Never submit cracked software, pirated fonts, or affiliate spam.
- **Copyright respect:** Never commit third-party copyrighted images, screenshots, or binary assets to this repository. Link directly to the creator's official page.
- **No duplicates:** The validation script checks normalized URLs automatically.

## Adding a Resource via Pull Request

1. Fork this repository and create a new branch.
2. Add an entry to `data/links.json` following `data/schema.json`:

```json
{
  "id": "generate-a-uuid-v4",
  "title": "Klim Type Foundry",
  "url": "https://klim.co.nz/",
  "channel": "foundries",
  "addedAt": "2026-12-10T12:00:00.000Z"
}
```

Allowed `channel` values:
`books`, `branding`, `foundries`, `instagram`, `mockups`, `photography`, `posters`, `resources`, `studios`, `typography`, `vintage`, `web-design`

3. Run the validation and build check locally (Node.js 18+):

```bash
npm run check
```

4. Commit your changes and open a Pull Request. GitHub Actions will automatically verify your submission.
