# schild-next

Minimal Next.js wrapper for `schild.swf` using the self-hosted Ruffle runtime.

## Local development

```powershell
npm install
npm run dev
```

Open:

```text
http://localhost:3000/schild.swf?namee=Italo
```

The `namee` query string is forwarded to the SWF as a FlashVar and on the raw SWF request URL.

## Deploy to Vercel

Import this folder as a Vercel project. Vercel will run `npm install` and `npm run build`.
