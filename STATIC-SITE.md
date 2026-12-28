# Matoshree Urban

The site exports 42 public pages with the current content. Marathi is the default. The browser saves the visitor’s language under `mu-lang`. The hero demonstration, calculators and transfer simulation run locally. See [the client checklist](CONTENT-TO-VERIFY.md) for publication requirements.

## Development

Use Node.js 22 and npm. In PowerShell use `npm.cmd` and `npx.cmd` if script execution is restricted.

```sh
npm ci
npm run dev
```

## Production and checks

```sh
npm run build
npx tsc --noEmit
npm run lint
npm start -- -l tcp://127.0.0.1:3196
```

With the preview running, use a second terminal from the project root. The tests use local Google Chrome.

```sh
node tests/static.mjs
node tests/transfer.mjs
node tests/upgrade.mjs
```

Deploy the contents of `out/` to the domain root with directory index serving enabled. Preserve subdirectories and `_next/`. The site does not need a Node process at the host. Subdirectory deployments would need asset and route adjustments.

## Maintenance

- Edit `messages/mr.json` and `messages/en.json` together. Product names and descriptions follow the slug order in `src/lib/routes.ts`. Keep icon order in `src/components/Site.tsx` aligned.
- Keep the supplied SVGs, WebP files, fonts and licence notices in `public/`.
- Confirm the registered English name and branch location before launch. Google Maps uses the supplied Vihamandwa link and coordinates. Browser checks validate the link without verifying the live third-party map.
- Use `npm run build` so the postbuild script also generates the prefetch filenames requested by Next.js on Windows.
- Product groups are in `src/lib/routes.ts`. Bilingual interface text is in `messages/` and `src/lib/guide.ts`. Only approved records should be added to `src/lib/publications.ts`.
- Confirm product availability directly with the society. The website publishes no rate schedule. The EMI estimate uses monthly reducing balances. The maturity estimate assumes quarterly compounding and proportional interest for leftover months.
- The enquiry form opens a WhatsApp draft. The visitor reviews and sends it in WhatsApp. No submission endpoint or message storage is provided.
- The UPI example is educational and uses fictional balances. It makes no payment requests.
