# Design Archive

[![Validate Dataset](https://img.shields.io/badge/validation-automated-brightgreen)](#validation--cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Curated Resources](https://img.shields.io/badge/resources-391-black)](#dataset-overview)

An open-source, community-curated directory of **design studios, branding case studies, independent type foundries, web design references, and creative tools** — powered by a clean JSON dataset, zero-dependency validation tooling, and a static web interface ready for GitHub Pages.

## Why Design Archive?

Design inspiration is scattered across private Discord servers, ephemeral bookmarks, and paywalled aggregators. **Design Archive** turns curated design references into a **transparent, searchable, version-controlled open-source index** that any designer or developer can browse, fork, export (JSON/CSV), or contribute to via Pull Requests.

To respect creators' intellectual property, this repository stores **only canonical source URLs and structured metadata** — never redistributed copyrighted imagery or third-party assets.

## Features

- **Zero-Dependency Web Directory (`index.html`)** — Fast client-side search (press `/`), category filtering, sorting, light/dark mode, and one-click JSON/CSV export. Works on GitHub Pages and offline.
- **Structured Open Dataset (`data/links.json`)** — Validated against a formal JSON Schema (`data/schema.json`) with clean, tracking-free URLs.
- **Automated CI Validation** — GitHub Actions verify every Pull Request for schema compliance, duplicate URLs, malformed links, and tracking parameters.
- **One-Click GitHub Pages Deployment** — Includes a ready-to-run workflow (`.github/workflows/pages.yml`).

## Dataset Overview

Currently indexing **391 curated references** across **12 categories**:

| Category | Resources |
| --- | ---: |
| `#studios` | 101 |
| `#branding` | 91 |
| `#web-design` | 76 |
| `#resources` | 35 |
| `#foundries` | 24 |
| `#instagram` | 20 |
| `#books` | 14 |
| `#typography` | 11 |
| `#photography` | 11 |
| `#mockups` | 3 |
| `#vintage` | 3 |
| `#posters` | 2 |

## Quick Start

```bash
# Clone the repository
git clone https://github.com/<your-username>/design-archive.git
cd design-archive

# Validate the dataset (requires Node.js 18+)
npm run validate

# Print live dataset statistics
npm run stats

# Rebuild offline bundle after editing data/links.json
npm run build
```

To preview locally, open `index.html` directly in your browser or serve the directory with any static server:

```bash
npx serve .
```

## Contributing

Contributions are welcome! You can suggest new studios, foundries, case studies, or tools in two ways:

1. **Pull Request (preferred):** Add your entry to `data/links.json`, run `npm run check`, and open a PR.
2. **GitHub Issue:** Use the [Submit a Design Resource](.github/ISSUE_TEMPLATE/submit-resource.yml) template.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the exact schema and curation guidelines.

## License

The source code, tooling, and structured metadata index in this repository are released under the [MIT License](LICENSE). All linked websites, studios, typefaces, and visual works remain the property of their respective owners.
