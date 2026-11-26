# Homestay Website

Website statis untuk profil homestay, dibangun dengan HTML, CSS, dan JavaScript murni.

## Menjalankan secara lokal

Buka `index.html` di browser. Untuk pengujian yang lebih konsisten, jalankan dari static server lokal, misalnya ekstensi Live Server di VS Code.

## Konfigurasi sebelum publikasi

Edit `js/data.js` untuk mengisi:

- nama dan deskripsi homestay;
- nomor WhatsApp dalam format internasional, misalnya `628123456789`;
- pesan otomatis WhatsApp;
- tautan Booking.com resmi;
- alamat, Google Maps, email, dan sosial media.

Setelah aset foto asli tersedia, letakkan di `assets/images/` lalu ganti placeholder visual di halaman HTML. Jangan mempublikasikan placeholder sebagai dokumentasi properti.

## Deployment

Unggah seluruh isi proyek ke static hosting seperti GitHub Pages, Netlify, Cloudflare Pages, atau hosting web biasa. Setelah domain tersedia, tambahkan canonical URL, URL Open Graph, dan sitemap yang memakai domain tersebut.
