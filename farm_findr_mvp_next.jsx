# FarmstandFindr - MVP Next.js + PWA + QR Scaffold

## 📁 Repository Structure
```
farmfindr/
├── .env.example
├── package.json
├── next.config.js
├── public/
│   ├── manifest.json
│   ├── icons/
│   │   ├── icon-192x192.png
│   │   └── icon-512x512.png
│   └── sw.js
├── prisma/
│   └── schema.prisma
├── src/
│   ├── pages/
│   │   ├── index.tsx
│   │   ├── api/
│   │   │   ├── vendors.ts
│   │   │   ├── qrcode.ts
│   │   │   └── auth.ts
│   ├── components/
│   │   ├── FarmCard.tsx
│   │   ├── MapView.tsx
│   │   ├── Navbar.tsx
│   │   └── QRDisplay.tsx
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── auth.ts
│   │   └── qrcode.ts
│   └── styles/
│       └── globals.css
├── tsconfig.json
└── README.md
```

---

## ⚙️ PWA Setup

### `next.config.js`
```js
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
});

module.exports = withPWA({
  reactStrictMode: true,
});
```

### `public/manifest.json`
```json
{
  "name": "FarmFindr",
  "short_name": "FarmFindr",
  "description": "Discover and support local farm stands near you.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#f7fff7",
  "theme_color": "#1b9c85",
  "icons": [
    { "src": "/icons/icon-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512x512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

### `public/sw.js`
```js
self.addEventListener('install', (e) => {
  console.log('Service worker installed');
});

self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
```

---

## 🧾 QR Code Feature

### `src/lib/qrcode.ts`
```ts
import QRCode from 'qrcode';

export async function generateQR(data: string) {
  try {
    return await QRCode.toDataURL(data);
  } catch (err) {
    console.error('QR generation failed:', err);
    return null;
  }
}
```

### `src/pages/api/qrcode.ts`
```ts
import { generateQR } from '../../lib/qrcode';

export default async function handler(req, res) {
  const { vendor } = req.query;
  const qr = await generateQR(`https://farmfindr.app/vendor/${vendor}`);
  res.status(200).json({ qr });
}
```

### `src/components/QRDisplay.tsx`
```tsx
import { useEffect, useState } from 'react';

export default function QRDisplay({ vendor }) {
  const [qr, setQR] = useState('');
  useEffect(() => {
    fetch(`/api/qrcode?vendor=${vendor}`).then(r => r.json()).then(d => setQR(d.qr));
  }, [vendor]);
  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-medium mb-2">Vendor QR Code</h3>
      {qr && <img src={qr} alt="Vendor QR" className="w-48 h-48" />}
    </div>
  );
}
```

You can drop `<QRDisplay vendor={vendor.name} />` inside a vendor card or profile page to show a live QR.

---

## 💰 Monetization Use
Each QR can link to a vendor’s loyalty program or Stripe subscription landing page. Add analytics to track scans for premium plans.

---

## 🔧 Installation Notes
```bash
npm install next-pwa qrcode
```

Then rebuild your app:
```bash
npm run dev
```

To test PWA installation:
1. Run on Chrome or Edge → Inspect → Lighthouse → Check PWA.
2. Add to home screen to confirm offline capability.

---

## 🌍 Next Steps
- Integrate Stripe payments for vendor listings.
- Add caching to service worker for offline vendor data.
- Allow vendors to download printable QR PDF badges.

---

Would you like me to **generate a new ZIP** with this PWA + QR code system included?
