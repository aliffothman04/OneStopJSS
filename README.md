# Panduan Lengkap: Pusat Guru

## Bahagian 1: Letakkan laman ini online (GitHub Pages, percuma)

1. Pergi ke [github.com](https://github.com) dan daftar akaun percuma (kalau belum ada).
2. Klik **New repository**. Nama contoh: `pusat-guru`. Set kepada **Public**. Jangan tambah README/gitignore.
3. Dalam repo baharu, klik **uploading an existing file**, dan seret masuk kesemua fail dalam
   folder `portfolio-jss` ini (`index.html`, `tetapan.html`, `style.css`, `script.js`, `tetapan.js`).
   Klik **Commit changes**.
4. Pergi ke **Settings > Pages** (dalam repo). Pada "Branch", pilih `main` dan folder `/ (root)`,
   klik **Save**.
5. Tunggu 1-2 minit, laman awak akan live di:
   `https://<username-github-anda>.github.io/pusat-guru/`

Selepas ini, setiap kali awak nak update fail (`index.html`, `style.css`, dll), upload semula
fail yang sama ke repo tu (ganti fail lama), laman akan update automatik dalam beberapa minit.

> Nak saya bantu buat repo dan push terus dari sini? Bagitahu saya username GitHub awak, atau
> pasang `gh` CLI dan log masuk, dan saya boleh uruskan bahagian teknikal ni untuk awak.

---

## Bahagian 2: Sediakan Google Sheet + Form (pangkalan data)

### Langkah 1: Bina Google Form

Cipta Google Form baharu. Soalan pertama:

1. **Jenis** - Multiple choice: `Sistem` / `Dokumen`

Guna ciri **"Go to section based on answer"** pada soalan Jenis supaya:

- Jika pilih **Sistem** → pergi ke Seksyen A dengan soalan: **Nama**, **Deskripsi**, **Pautan** (link sistem)
- Jika pilih **Dokumen** → pergi ke Seksyen B dengan soalan: **Nama**, **Deskripsi**, **Kategori**
  (jawapan mesti salah satu: `pentadbiran`, `pengajaran`, atau `borang`), dan **Fail** - guna jenis
  soalan **File upload** (Google akan auto simpan fail ke Drive awak dan letak link fail terus
  dalam Sheet, tak payah upload manual lagi)

### Langkah 2: Sambung ke Google Sheet

Tab **Responses** > ikon Sheets hijau > **Create a new spreadsheet**.

### Langkah 3: Kongsi Sheet secara "view only"

Buka Sheet > **Share** > **"Anyone with the link" - Viewer**. (Selamat dikongsi terbuka sebab
cuma nama & link yang dipaparkan; sesiapa jumpa link Sheet PUN TAK BOLEH edit/padam - Google
sendiri sekat, sebab hak Edit hanya untuk awak sebagai pemilik.)

### Langkah 4: Dapatkan link Form

Dalam Form > **Send** > klik ikon 🔗 (link) > salin URL biasa tu.

> Nota: Google **tidak benarkan** borang yang ada soalan File Upload dibenamkan (embed) terus
> dalam laman lain atas sebab keselamatan mereka. Sebab tu halaman Tetapan guna butang "Buka
> Borang" yang buka Form dalam tab baharu, bukan embed terus.

### Langkah 5: Salin ID Sheet dan link edit

URL Sheet contohnya:
```
https://docs.google.com/spreadsheets/d/1AbCdEfGhIjKlMnOpQrStUvWxYz/edit
```
`1AbCdEfGhIjKlMnOpQrStUvWxYz` = **SHEET_ID**. Simpan juga URL penuh ni sebagai **SHEET_EDIT_URL**.

---

## Bahagian 3: Isi tetapan dalam kod

### `script.js` (untuk laman utama papar data)

```js
const CONFIG = {
  SHEET_ID: 'TAMPAL_SHEET_ID_DI_SINI',
  SHEET_NAME: 'Form Responses 1',
  FORM_URL: 'TAMPAL_LINK_FORM_DI_SINI', // link biasa (Send > salin link)
};
```

### `tetapan.js` (untuk halaman /tetapan.html tambah & urus data)

```js
const CONFIG = {
  FORM_URL: 'TAMPAL_LINK_FORM_DI_SINI', // sama seperti FORM_URL di script.js
  SHEET_EDIT_URL: 'TAMPAL_LINK_SHEET_PENUH_DI_SINI',
  PASSWORD: 'tukar-kepada-kata-laluan-anda-sendiri',
};
```

Simpan kedua-dua fail, upload semula ke GitHub (atau refresh kalau test secara tempatan).

---

## Cara guna selepas semua disambungkan

- **Nak tambah sistem/dokumen baharu**: buka laman awak > scroll footer > klik **Tetapan** >
  masuk kata laluan > klik **Buka Borang** (buka dalam tab baharu) > isi dan hantar.
- **Nak edit atau padam entri yang salah**: di halaman Tetapan yang sama, klik **Buka Google
  Sheet**, edit macam biasa (macam Excel) - baris terus hilang dari laman lepas refresh.
- **Kata laluan** di `tetapan.js` bukan keselamatan penuh (sesiapa yang tahu boleh lihat source
  kod). Untuk kandungan yang sensitif, jangan letak di sini - guna untuk pautan/dokumen rujukan
  biasa sahaja.
