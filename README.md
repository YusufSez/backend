# TASKFLOW API

Görev ve Proje Yönetim Sistemi — Node.js / Express REST API bitirme projesi.

## Özellikler

### Zorunlu
- Görev CRUD (oluştur, listele, detay, güncelle, sil)
- Temel Logger middleware (konsol + `logs/api.log`)
- JSON tabanlı veri saklama

### İsteğe bağlı (projeye dahil edildi)
- Durum / öncelik / assignee filtreleme
- Keyword arama
- Sayfalama ve sıralama
- Validation middleware
- Raporlama servisleri
- Kapsamlı dokümantasyon seti

## Gereksinimler

- Node.js 18+
- npm 9+

## Kurulum

```bash
git clone <repo-url>
cd backend
npm install
```

## Çalıştırma

```bash
# üretim
npm start

# geliştirme (nodemon)
npm run dev
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde ayağa kalkar.

Port değiştirmek için:

```bash
# Windows PowerShell
$env:PORT=4000; npm start

# macOS / Linux
PORT=4000 npm start
```

## Hızlı Sağlık Kontrolü

```bash
curl http://localhost:3000/health
```

## Temel Endpointler

| Method | Endpoint | Açıklama |
|--------|----------|----------|
| GET | `/tasks` | Tüm görevleri listele |
| GET | `/tasks/:id` | Görev detayı |
| POST | `/tasks` | Yeni görev oluştur |
| PUT | `/tasks/:id` | Görev güncelle |
| DELETE | `/tasks/:id` | Görev sil |
| GET | `/tasks/search?keyword=` | Arama |
| GET | `/tasks/assignee/:name` | Kullanıcıya göre liste |
| GET | `/reports/completed` | Tamamlanan görevler |
| GET | `/reports/pending` | Bekleyen görevler |
| GET | `/reports/summary` | Sistem özeti |

## Örnek İstek

```bash
curl -X POST http://localhost:3000/tasks ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Yeni görev\",\"description\":\"Açıklama\",\"priority\":\"high\",\"assignee\":\"musa\"}"
```

## Proje Yapısı

```text
backend/
├── docs/                  # Proje tanıtım ve ek dokümanlar
├── postman/               # Postman collection
├── src/
│   ├── controllers/
│   ├── data/tasks.json
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── app.js
├── package.json
└── README.md
```

## Dokümantasyon

- [Proje Tanıtım Dokümanı](docs/PROJE_TANITIM.md)
- [İhtiyaç Analizi](docs/IHTIYAC_ANALIZI.md)
- [API Tasarım](docs/API_TASARIM.md)
- [Veri Modeli](docs/VERI_MODELI.md)
- [API Dokümantasyonu](docs/API_DOKUMANTASYONU.md)
- [Test Dokümantasyonu](docs/TEST_DOKUMANTASYONU.md)
- [Kullanım Kılavuzu](docs/KULLANIM_KILAVUZU.md)
- [Teslim Kontrol Listesi](docs/TESLIM_KONTROL_LISTESI.md)
- [Postman Ekran Görüntüleri](docs/screenshots/README.md)

## Postman

1. Postman'i açın
2. `postman/TaskFlow.postman_collection.json` dosyasını Import edin
3. Collection içindeki istekleri sırayla çalıştırın
4. CRUD sonuçlarının ekran görüntülerini `docs/screenshots/` klasörüne kaydedin

## Lisans

ISC
