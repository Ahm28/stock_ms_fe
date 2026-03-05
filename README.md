# Inventory System Frontend (React + TypeScript + vite)

Repositori ini berisi antarmuka pengguna (UI) untuk sistem manajemen stok sparepart. Dibangun dengan fokus pada kecepatan akses, responsivitas, dan keamanan berbasis peran (Role-Based Access Control).

## Dokumentasi Teknis

1. Tech Stack
    - React.js & TypeScript: Framework utama untuk UI yang type-safe.

    - Tailwind CSS: Untuk desain yang modern dan clean.

    - Axios: Integrasi API dengan interceptor untuk menangani JWT Token.

2. Fitur Keamanan (Client-Side)
    - Route Guarding: Mencegah user mengakses halaman yang tidak sesuai dengan role-nya melalui URL.

    - Conditional Rendering: Elemen UI (seperti tombol hapus atau menu user) hanya akan muncul jika user memiliki izin yang tepat.

    - Token Persistence: Mengelola session login agar tidak hilang saat halaman di-refresh.

## User Guide (Panduan Pengguna)

Sistem ini menggunakan hierarki akses untuk menjaga integritas data dan membagi tanggung jawab kerja:

1. Peran: Operator
Operator berfokus pada aktivitas operasional di gudang.

    - Menu Tersedia: Hanya menu Sparepart.

    - Aksi yang Diizinkan:

      - Melihat daftar stok sparepart.

      - Stock In: Menambah jumlah stok saat barang masuk.

      - Stock Out: Mengurangi jumlah stok saat barang keluar.

    - Batasan: Operator tidak dapat menambah, mengubah, atau menghapus data master sparepart maupun user.
2. Peran: Admin & Super Admin    
Fokus pada manajemen data master dan pengawasan sistem.

    - Menu Tersedia: Menu Sparepart dan Menu User Management.

    - Aksi yang Diizinkan:

      - CRUD Sparepart: Menambah jenis sparepart baru, mengedit info, atau menghapus data.

      - CRUD Users: Mengelola akun (membuat akun Operator baru, mengedit, atau menonaktifkan akun).

    - Batasan: Demi keamanan audit, Admin/Super Admin tidak diizinkan melakukan transaksi Stock In atau Stock Out (Hanya tugas Operator).

## Status Stok & Validasi
Sistem secara visual akan memberikan informasi kondisi stok pada tabel sparepart:

  - Normal Stock: Stok berada di atas batas aman (>= 10).

  - Low Stock (Warning): Stok di bawah 10.

  - Out of Stock: Stok kosong (0).

## Cara Menjalankan
1. Install Dependencies:

```Bash
npm install
```

2. Konfigurasi API:
Ubah file .env dan arahkan VITE_API_BASE_URL ke alamat Backend (misal: http://localhost:3001/api/v1).

3. Running:

```Bash
npm run dev
```