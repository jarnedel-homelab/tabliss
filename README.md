<h1 align="center">Tabliss</h1>

<p align="center">A beautiful, customisable New Tab page for Firefox and Chrome.</p>

![Tabliss Screenshot](screenshot.png)

<p align="center"><a href="https://tabliss.io">https://tabliss.io</a></p>

## Homelab fork

This fork adds a Countdown widget and publishes the Firefox add-on as
**Tabliss (homelab)**, signed by Mozilla as an unlisted add-on.

To release, bump the version and push the tag:

```sh
npm version minor   # or patch / major
git push --follow-tags
```

The `Release` workflow then tests, builds and signs the add-on, and attaches the
signed `.xpi` and `updates.json` to a GitHub release. Firefox checks
`updates.json` and updates installed copies by itself. Install the first version
by opening the `.xpi` from the latest release in Firefox.

Repository secrets used by the workflow:

- `MOZILLA_API_KEY` / `MOZILLA_API_SECRET`: AMO API credentials (JWT issuer and secret)
- `UNSPLASH_API_KEY`: needed for the Unsplash background
- `GIPHY_API_KEY`: optional, for the GIPHY background

## Usage

Install dependencies with `npm install` before running the following scripts.

- `npm run dev[:target]` Local development server
- `npm run build[:target]` Production build
- `npm run translations` Manage translation files

To develop with external services you will additionally need to signup for your own API keys
and enter them into your `.env` file. Get started by copying the example provided `cp .env.example .env`.

## Translations

Checkout the guide to [adding translations](TRANSLATING.md).
