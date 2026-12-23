# Website icons for cjaratech.com

Upload these files to the top folder of the website:

- `favicon.ico`
- `favicon.svg`
- `favicon-96.png`
- `apple-touch-icon.png`
- `icon-192.png`
- `icon-512.png`

Then paste this between `<head>` and `</head>` on each page that should show the icon:

```html
<link rel="icon" href="/favicon.ico" sizes="32x32" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/favicon-96.png" type="image/png" sizes="96x96" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

Browsers hold on to old icons, so the new one can take a day to appear.

The files are made from `src/design-system/logo.json` by `node scripts/generate-icons.mjs`.
