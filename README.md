# OezyLabs — API Workspace

OezyLabs adalah API workspace statis (HTML + JavaScript) untuk mengelola dan mencoba REST API dari berbagai provider. Tampilan desktop menggunakan workspace tiga panel bernuansa Windows klasik, sementara tablet dan mobile mempertahankan pola compact. Desktop mode aktif pada lebar 1024px ke atas.

Fitur utama: katalog lintas-provider dengan pengelompokan fungsi dan versi V1/V2, Provider Manager, request playground, API Workspace lokal, API Code Generator (cURL, JavaScript Fetch, Python Requests, PHP cURL), JSON Explorer, JSON Diff, Provider Health Monitor, OpenAPI JSON Importer, pengaturan autentikasi, dan endpoint custom.

## Deploy ke GitHub Pages
1. Buat repo baru di GitHub, lalu upload semua file di folder ini (termasuk `.github/workflows/pages.yml`).
2. Buka Settings, lalu Pages, lalu Source: **GitHub Actions**.
3. Push ke branch `main`. Alamat situs muncul di tab Actions setelah workflow selesai.

## ApiKey
Diisi lewat tombol Pengaturan di app dan disimpan di localStorage browser masing-masing. Jangan menaruh key di kode, karena repo Pages bersifat publik.

## Provider dan endpoint
Katalog gabungan saat build ini memuat **4.007 API endpoint** dari **14 provider aktif**. Ada 16 definisi provider API di katalog; dua provider belum memiliki endpoint yang tercatat. `Request URL bebas` disediakan sebagai alat request terpisah, bukan dihitung sebagai endpoint provider.

- Provider dikelola melalui menu **Providers**. Provider baru disimpan secara lokal di browser.
- Endpoint custom dapat ditambahkan melalui **Tambah Endpoint**.
- Endpoint dari spesifikasi OpenAPI JSON dapat diimpor melalui **Import OpenAPI**.
- Untuk katalog permanen, tambahkan provider di `catalog.js` dan endpoint di `catalog.js` atau data hasil pemindai.
- API yang sejenis dikelompokkan sebagai V1, V2, dan seterusnya; setiap versi tetap memakai provider, base URL, method, autentikasi, parameter, dan path masing-masing. Deduplikasi membedakan HTTP method supaya GET dan POST pada path sama tetap dapat dipertahankan.

## Jika muncul "Gagal terhubung"
Biasanya server API memblokir akses langsung dari browser (CORS). Isi Proxy CORS di Pengaturan, misalnya Cloudflare Worker milikmu sendiri.

## Catatan
- Provider, workspace, endpoint custom, dan pengaturan yang ditambahkan lewat UI tersimpan di localStorage browser dan tidak otomatis tersinkron ke perangkat lain.
- Health Monitor menguji host dari browser. Error CORS tidak dapat disamakan dengan server offline.
- OpenAPI importer saat ini menerima file atau teks JSON; YAML dan parameter header/cookie belum diimpor.
- `keys.js` berisi apiKey bawaan. Repo ini publik, jadi siapa pun bisa membacanya.
- `logo.png` dipakai sebagai ikon dan `qris.jpg` untuk donasi.
- Beberapa apiKey cadangan per provider ditulis dipisah tanda `|`. Otomatis berpindah saat kena limit.
- `scripts/scan.py` memindai dokumentasi API setiap hari (GitHub Actions) dan menulis `catalog.generated.js` serta `scan-report.json`.
