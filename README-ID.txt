MIABLOOM AI BUSINESS TOOLKIT — PAKET WEBSITE INDEPENDEN

Fitur:
1. Caption Promosi Generator
2. Deskripsi Produk Generator
3. Ide Konten TikTok Generator
4. Script Video Promosi Generator
5. Desain Iklan Generator

Akses member:
- Pendaftaran membuat akun berstatus pending.
- Login hanya diberikan kepada akun berstatus approved.
- Admin menyetujui member melalui SQL di schema.sql.
- Tidak ada fitur lisensi reseller atau pemberian hak reseller.

PERSIAPAN DEPLOY
1. Buat situs Netlify baru (jangan gunakan situs Cloudflare/MIABLOOM lama).
2. Hubungkan repository GitHub yang berisi folder ini.
3. Buat database Neon baru khusus website ini, lalu jalankan schema.sql di SQL Editor.
4. Di Netlify > Site configuration > Environment variables, tambahkan:
   DATABASE_URL = connection string Neon
   JWT_SECRET = string acak panjang (minimal 32 karakter)
   OPENAI_API_KEY = API key OpenAI
   OPENAI_MODEL = gpt-4.1-mini (opsional)
5. Deploy ulang. Untuk menjalankan lokal: npm install lalu npx netlify dev.

CATATAN PENTING
- Ini adalah starter website siap deploy, tetapi belum live sampai database dan API key dihubungkan.
- Pembuatan konten AI membutuhkan API key dan dapat menimbulkan biaya penggunaan API; hosting/database memiliki batas paket gratis masing-masing.
- Jangan masukkan DATABASE_URL, JWT_SECRET, atau OPENAI_API_KEY ke file frontend atau repository publik.
- Persetujuan member dilakukan melalui database; halaman admin khusus belum disertakan pada versi awal.
- Situs dan database ini terpisah dari website MIABLOOM yang sudah ada.
