# Aplikasi Web Model Populasi Indonesia - Flask & Bootstrap

Aplikasi web interaktif untuk visualisasi dan prediksi populasi Indonesia menggunakan Birth-Death Model, dibangun dengan Flask dan Bootstrap.

## 🚀 Fitur

- **Dashboard Interaktif**: Tampilan overview dengan statistik utama dan grafik gabungan
- **Grafik Populasi Historis**: Visualisasi data populasi dari tahun 1955-2050
- **Prediksi Birth-Death Model**: Grafik prediksi menggunakan model eksponensial
- **Simulasi Iteratif**: Simulasi sistem dinamik Birth-Death Model
- **Perbandingan Metode**: Perbandingan antara prediksi eksponensial dan simulasi iteratif
- **Statistik Lengkap**: Tabel statistik deskriptif dan informasi dataset
- **Responsive Design**: Desain responsif menggunakan Bootstrap 5

## 📋 Persyaratan

- Python 3.8 atau lebih baru
- File `indonesia_population.csv` di direktori yang sama dengan aplikasi

## 🔧 Instalasi

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Pastikan file `indonesia_population.csv` ada di direktori yang sama dengan `app_flask.py`

## ▶️ Menjalankan Aplikasi

### Windows:
Double-click `run_flask.bat` atau jalankan:
```bash
python app_flask.py
```

### Linux/Mac:
```bash
python3 app_flask.py
```

Aplikasi akan berjalan di `http://localhost:5000`

Buka browser dan akses `http://localhost:5000`

## 📊 Struktur Aplikasi

Aplikasi memiliki 5 section utama:

1. **Dashboard**: Overview dengan metrik utama dan grafik gabungan
2. **Historis**: Visualisasi data populasi historis dengan tabel
3. **Prediksi**: Grafik dan informasi parameter model Birth-Death
4. **Simulasi**: Simulasi sistem dinamik dengan metode iteratif
5. **Statistik**: Tabel statistik deskriptif dan informasi dataset

## 🎨 Teknologi yang Digunakan

- **Flask**: Framework web Python
- **Bootstrap 5**: Framework CSS untuk styling responsif
- **Chart.js**: Library JavaScript untuk visualisasi grafik interaktif
- **Pandas**: Manipulasi data
- **NumPy**: Komputasi numerik
- **SciPy**: Optimasi dan fitting kurva

## 📁 Struktur File

```
.
├── app_flask.py              # Aplikasi Flask utama
├── templates/
│   └── index.html            # Template HTML dengan Bootstrap
├── indonesia_population.csv  # Data populasi
├── requirements.txt          # Dependencies
├── run_flask.bat            # Script untuk menjalankan (Windows)
└── README_FLASK.md          # Dokumentasi
```

## 🔌 API Endpoints

Aplikasi menyediakan beberapa API endpoints:

- `GET /api/historical` - Data populasi historis (JSON)
- `GET /api/prediction` - Data prediksi model (JSON)
- `GET /api/simulation` - Data simulasi iteratif (JSON)
- `GET /api/parameters` - Parameter model (JSON)
- `GET /api/statistics` - Statistik dataset (JSON)

## 📝 Catatan

- Model menggunakan kurva fitting eksponensial untuk prediksi
- Parameter model (P₀, r, b, d) dihitung secara otomatis dari data
- Prediksi dilakukan hingga tahun 2070
- Grafik menggunakan Chart.js untuk interaktivitas (zoom, hover, dll)

## 👨‍💻 Pengembangan

Untuk development mode dengan auto-reload:
```python
app.run(debug=True)
```

## 🐛 Troubleshooting

Jika terjadi error:
1. Pastikan semua dependencies terinstall: `pip install -r requirements.txt`
2. Pastikan file `indonesia_population.csv` ada di direktori yang sama
3. Pastikan port 5000 tidak digunakan oleh aplikasi lain
4. Cek console untuk error message

