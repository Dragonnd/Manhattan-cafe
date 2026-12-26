# Menghubungkan pesanan dan admin panel ke Google Spreadsheet

Website pelanggan dan dashboard kasir menggunakan Google Apps Script yang sama. Tab `Pesanan` berisi kolom:

`no | nama yang memesan | pesanan | pembayaran (via qris atau cash) | catatan opsional | no meja | total harga | waktu pesanan`

Waktu pesanan baru dicatat otomatis. Pesanan lama tetap dipertahankan; baris lama tidak memiliki waktu dan tidak dihitung ke statistik harian.

## Memasang dan memperbarui Apps Script

1. Buka [spreadsheet Manhattan Cafe](https://docs.google.com/spreadsheets/d/1h464ViGUinzwmbgIgzyy_u0QSiloTRV7FDpP1vQCvcg/edit), lalu pilih **Extensions > Apps Script**.
2. Ganti isi `Code.gs` dengan [`Code.gs`](./Code.gs) dari folder ini, lalu simpan. Endpoint terbaru mendukung pemantauan dan penghapusan pesanan dari admin panel.
3. Jalankan fungsi `setupOrdersSheet` dan izinkan akses spreadsheet. Header diperbarui tanpa menghapus baris pesanan yang sudah ada.
4. Di **Project Settings > Script Properties**, tambahkan properti:
   - **Property:** `ADMIN_PIN`
   - **Value:** PIN rahasia pilihan Anda

   PIN diperiksa di Apps Script, bukan disimpan di file website. Jangan bagikan PIN ini.
5. Pilih **Deploy > Manage deployments > Edit** (ikon pensil), pilih **New version**, lalu tekan **Deploy**. Pastikan tipe deployment **Web app**, akses **Anyone**, dan aplikasi berjalan sebagai akun yang memiliki akses spreadsheet.
6. Salin URL Web App berakhiran `/exec` dari deployment tersebut. Pastikan URL yang sama dipakai di `APPS_SCRIPT_WEB_APP_URL` pada `script.js` dan `APPS_SCRIPT_WEB_APP_URL` pada `admin-panel/admin.js`. Kedua file harus menunjuk ke deployment yang berisi kode ini.
7. Unggah perubahan website, folder `admin-panel`, dan file Apps Script ke hosting/editor yang sesuai. Buka `.../admin-panel/` untuk masuk ke dashboard.
8. Uji satu pesanan dari halaman pelanggan, lalu masuk dengan PIN admin dan pastikan pesanan tampil di dashboard serta spreadsheet.

Jangan gunakan URL uji coba `/dev` untuk situs publik. Dashboard hanya dapat membaca pesanan dengan PIN yang disimpan pada Script Properties. Endpoint penerimaan pesanan pelanggan tetap dapat menerima pesanan tanpa PIN.

## Fitur dashboard kasir

- Ringkasan jumlah pesanan, pesanan hari ini, omzet hari ini, dan metode pembayaran.
- Daftar pesanan dengan nama, nomor meja, menu, catatan, waktu, pembayaran, dan total.
- Pencarian, filter tanggal/pembayaran, tombol segarkan, dan sinkronisasi otomatis setiap 30 detik.
- Tombol spreadsheet untuk membuka tab data secara langsung.
- Penghapusan pesanan dengan konfirmasi; pesanan dihapus dari spreadsheet setelah Apps Script mengonfirmasi permintaan.

Dashboard menampilkan hingga 500 pesanan terbaru. Pengelolaan status pesanan tidak ditambahkan karena spreadsheet saat ini belum memiliki kolom status.
