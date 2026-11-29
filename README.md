# CETAKIN

Platform kreatif dan pemasaran sablon serta percetakan Indonesia.

**Ide Bagus, Cetak Bagus.**

## Mulai

Gunakan Node.js `>=22.23.4` dan npm.

```sh
npm install
npm run dev
```

Server pengembangan berjalan di `http://localhost:4321`.

## Validasi dan build

```sh
npm.cmd run check
npm.cmd run build
npm.cmd run preview
```

Build menjalankan pemeriksaan TypeScript/Astro sebelum membuat situs statis ke `dist/`.

## Struktur

```text
public/
  images/
src/
  assets/articles/       # Sumber gambar artikel yang dioptimalkan Astro
  components/
  content/
    articles/             # Artikel Markdown
  content.config.ts       # Content Layer dan schema artikel
  data/                   # Data lokal katalog produk dan layanan cetak
  layouts/
  pages/
  styles/
  utils/
```

Styling menggunakan Tailwind CSS 4 melalui plugin Vite resmi. Metadata artikel dikelola dengan Astro Content Layer dan schema Zod di `src/content.config.ts`. Tambahkan artikel sebagai file Markdown di `src/content/articles/`; rute artikel dan kategori akan dibuat saat build.

Arsip artikel tersedia di `/artikel/`, pencarian berjalan di browser tanpa backend, dan kategori dibuat otomatis dari kategori artikel yang diterbitkan. Sitemap, RSS, dan robots tersedia di `/sitemap-index.xml`, `/rss.xml`, dan `/robots.txt`.

Halaman artikel, arsip, dan kategori menggunakan navigasi `SiteHeader`, footer `SiteFooter`, serta breadcrumb yang dapat dipakai ulang. `ArticleCard` menampilkan konten di beranda dan halaman artikel. Integrasi resmi `@astrojs/rss` dan `@astrojs/sitemap` menghasilkan feed RSS dan sitemap.

Katalog produk tersedia di `/produk/` dengan pencarian dan filter kategori di browser; detail produk dibuat dari data lokal di `src/data/products.ts`. Informasi proses cetak tersedia di `/layanan/`, sedangkan panduan format, resolusi, warna, bleed, font, dan persiapan artwork tersedia di `/panduan/`.

Metadata SEO umum dikelola di `src/utils/site.ts` dan diterapkan melalui `src/layouts/BaseLayout.astro`. `SITE_URL` menentukan domain canonical dan sitemap; saat ini nilainya default ke `https://cetakin.id`. Atur variabel tersebut di environment deployment jika domain produksi berbeda. Di PowerShell:

```powershell
$env:SITE_URL = "https://domain-produksi-anda"
npm.cmd run build
```

Sitemap hanya memuat halaman statis terbit. Artikel dengan `draft: true` tidak masuk ke rute publik, daftar, RSS, atau sitemap.
