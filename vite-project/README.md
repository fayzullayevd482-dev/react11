# Diyor Fayzullayev Portfolio

## Development

The development command starts Vite and the image-editing API backend:

```powershell
$env:POLLINATIONS_API_KEY = "your Pollinations API key"
npm run dev
```

Open the Vite URL shown in the terminal. The API key is read only by the Node
backend; do not add it to a `VITE_` environment variable or commit it.

Image editing uses Pollinations' `/v1/images/edits` API and requires a valid
Pollinations API key. Other site features remain available without this key.

## Production

Build and run the Node server, which serves both the built site and the API:

```powershell
npm run build
$env:POLLINATIONS_API_KEY = "your Pollinations API key"
npm start
```

The server listens on port `3001` by default. Hosting platforms can set `PORT`
and `HOST`; configure `POLLINATIONS_API_KEY` as a server-side secret in the
hosting environment.
