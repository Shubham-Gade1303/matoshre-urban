# Matoshree Urban

The site exports 38 public pages. Marathi is the default. The browser saves the visitor’s language under `mu-lang`. All calculators and the transfer simulation run locally.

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
```

Deploy the contents of `out/` to the domain root with directory index serving enabled. Preserve subdirectories and `_next/`. The site does not need a Node process at the host. Subdirectory deployments would need asset and route adjustments.

## Maintenance

- Edit `messages/mr.json` and `messages/en.json` together. Product names and descriptions follow the slug order in `src/lib/routes.ts`. Keep icon order in `src/components/Site.tsx` aligned.
- Keep the supplied SVGs, WebP files, fonts and licence notices in `public/`.
- Confirm the registered English name and the branch’s precise location before launch. Google Maps searches the supplied address. The browser tests block the external map frame.
- Confirm product availability directly with the society. The website publishes no rate schedule. The EMI estimate uses monthly reducing balances. The maturity estimate assumes quarterly compounding and proportional interest for leftover months.
- The enquiry form opens a mail draft. The visitor sends it from their email app. No submission endpoint or message storage is provided.
- The UPI example is educational and uses fictional balances. It makes no payment requests.
