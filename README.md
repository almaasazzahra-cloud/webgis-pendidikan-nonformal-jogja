# Sebaran Pendidikan Nonformal dan Jaringan Jalan Kota Yogyakarta

WebGIS interaktif untuk melihat lokasi lembaga pendidikan nonformal tahun 2025 menurut kemantren dan jaringan jalan di sekitarnya. Ketik nama lembaga pada tombol pencarian atau pilih titik untuk melihat identitas, jenis layanan, dan alamat.

## Sumber data

Ketiga layer vektor berasal dari layanan WFS [Geoportal Pemerintah Kota Yogyakarta](https://geoportal.jogjakota.go.id/).

| Geometri | Nama dataset | Fitur |
|---|---|---:|
| Titik | Sebaran Pendidikan Non Formal di Kota Yogyakarta Tahun 2025 | 82 |
| Garis | Jalan Kota Yogyakarta | 1.897 |
| Poligon | Batas Administrasi Kecamatan Kota Yogyakarta | 14 |

URL koneksi WFS QGIS: `https://geoportal.jogjakota.go.id/geoserver/ows`.

Satu dari 83 titik pada data sumber berada di luar batas kota. Peta menampilkan 82 titik di dalam batas kota.
Basemap: [Rupabumi Indonesia](https://geoservices.big.go.id/rbi/rest/services/BASEMAP/Rupabumi_Indonesia/MapServer) dari Badan Informasi Geospasial (BIG). Pembuatan peta: QGIS 3.40 dan ekspor qgis2web OpenLayers.

## Publikasi

1. Ekstrak ZIP dan buka `index.html` untuk melihat peta. Basemap memerlukan internet.
2. Buat repositori publik `webgis-pendidikan-nonformal-jogja`.
3. Unggah seluruh isi ZIP. Letakkan `index.html` di root repositori dan pertahankan susunan folder pendukung.
4. Pilih **Settings → Pages → Deploy from a branch → main → /(root) → Save**.
5. Buka tautan GitHub Pages. Uji pencarian nama lembaga, popup atribut, dan alat ukur sebelum mengirim judul, sumber, dan tautan ke EMAS 3.
