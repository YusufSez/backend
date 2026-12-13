# Teslim Kontrol Listesi

Yönergedeki zorunlu ve isteğe bağlı maddelerin proje içi karşılığı.

## Zorunlu — Aşama 01–04

| Madde | Durum | Konum |
|-------|-------|-------|
| Sistem senaryosu / ihtiyaç analizi | Tamam | `docs/IHTIYAC_ANALIZI.md`, `docs/PROJE_TANITIM.md` |
| Veri modeli tasarımı | Tamam | `docs/VERI_MODELI.md` |
| API tasarım / endpoint listesi | Tamam | `docs/API_TASARIM.md` |
| Node.js + Express proje | Tamam | `package.json`, `src/app.js` |
| Klasör + routing yapısı | Tamam | `src/routes`, `src/controllers`, `src/services` |
| CRUD (ekle/listele/detay/güncelle/sil) | Tamam | `src/routes/taskRoutes.js` |
| Logger middleware | Tamam | `src/middleware/logger.js` |
| Proje Tanıtım Dokümanı | Tamam | `docs/PROJE_TANITIM.md` |
| Kurulum Notu (README) | Tamam | `README.md` |
| Postman CRUD ekran görüntüleri | Tamam | `docs/screenshots/01-05-*.png` |
| Postman collection | Tamam | `postman/TaskFlow.postman_collection.json` |
| Kaynak kod teslimi | Tamam | proje kökü |
| GitHub public repo | Kullanıcı adımı | push + public yap |

## İsteğe Bağlı

| Madde | Durum | Konum |
|-------|-------|-------|
| Filtreleme / arama / sayfalama / sıralama | Tamam | `taskService.listTasks` + rotalar |
| Validation middleware | Tamam | `src/middleware/validateTask.js` |
| Raporlama servisleri | Tamam | `/reports/*` |
| API dokümantasyonu | Tamam | `docs/API_DOKUMANTASYONU.md` |
| Test dokümantasyonu | Tamam | `docs/TEST_DOKUMANTASYONU.md` |
| Kullanım kılavuzu | Tamam | `docs/KULLANIM_KILAVUZU.md` |

## Değerlendirme Kriterleri Eşlemesi

| Kriter | Puan | Kanıt |
|--------|------|-------|
| CRUD İşlemleri | 30 | çalışan endpointler + screenshots |
| Routing Yapısı | 15 | `taskRoutes` / `reportRoutes` |
| Temel Middleware (Logger) | 15 | `logger.js` + `logs/api.log` |
| Kod Kalitesi | 15 | katmanlı yapı |
| Dokümantasyon (Temel) | 15 | tanıtım + README |
| Test Süreçleri (Postman) | 10 | collection + screenshots |
