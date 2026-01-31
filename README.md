# Barokah Ibu Digital Printing - Next.js 14

Website landing page untuk Barokah Ibu Digital Printing, dibangun dengan Next.js 14 dan Tailwind CSS.

## 🚀 Fitur

- ✅ Next.js 14 dengan App Router
- ✅ TypeScript
- ✅ Tailwind CSS untuk styling
- ✅ Responsive design
- ✅ Font Awesome icons
- ✅ Animasi dan transisi
- ✅ Form kontak interaktif
- ✅ Portfolio dengan filter dan modal
- ✅ Horizontal scroll untuk services
- ✅ SEO optimized

## 📁 Struktur Project

```
barokah-printing-nextjs/
├── app/
│   ├── globals.css      # Global styles + Tailwind
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/
│   ├── Header.tsx       # Navigation header
│   ├── Footer.tsx       # Footer
│   ├── Hero.tsx         # Hero section
│   ├── Features.tsx     # Features section
│   ├── Services.tsx     # Services with horizontal scroll
│   ├── Portfolio.tsx    # Portfolio with filter & modal
│   ├── About.tsx        # About section
│   ├── Testimonials.tsx # Testimonials
│   ├── Contact.tsx      # Contact form
│   └── CTA.tsx          # Call to action
├── public/
│   └── images/          # Static images
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## 🛠️ Cara Menjalankan

### 1. Install Dependencies

```bash
cd barokah-printing-nextjs
npm install
```

### 2. Jalankan Development Server

```bash
npm run dev
```

### 3. Buka di Browser

Buka [http://localhost:3000](http://localhost:3000)

## 📦 Build untuk Production

```bash
npm run build
npm start
```

## 🌐 Deploy ke Vercel

1. Push code ke GitHub
2. Import project di [vercel.com](https://vercel.com)
3. Deploy otomatis!

## 🖼️ Menambahkan Gambar

Taruh gambar di folder `public/images/`:

```
public/
└── images/
    ├── logo/
    │   └── logo-bi.jpeg
    └── services/
        ├── cetak-a3.jpg
        ├── cetak-brosur.jpg
        └── ...
```

Lalu gunakan di komponen:

```tsx
<img src="/images/services/cetak-a3.jpg" alt="Cetak A3" />
```

## 📝 Konfigurasi

### Mengubah Nomor WhatsApp

Edit di komponen yang menggunakan link WhatsApp:
```tsx
href="https://wa.me/6282144888116"
```

### Mengubah Data Services

Edit file `components/Services.tsx`

### Mengubah Data Portfolio

Edit file `components/Portfolio.tsx`

### Mengubah Testimonials

Edit file `components/Testimonials.tsx`

## 🔧 Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Font Awesome
- **Icons (alt)**: Lucide React

## 📄 License

© 2026 Barokah Ibu Digital Printing. All rights reserved.
