# TASKFLOW — Test Dokümantasyonu

Bu doküman Postman ile yapılacak temel ve gelişmiş test senaryolarını tanımlar.

## Önkoşul

1. `npm install`
2. `npm start`
3. Postman collection import: `postman/TaskFlow.postman_collection.json`

## Temel CRUD Senaryoları (Zorunlu)

| # | Senaryo | İstek | Beklenen |
|---|---------|-------|----------|
| T1 | Görev ekleme | `POST /tasks` geçerli body | 201, `success: true`, `data.id` dolu |
| T2 | Görev listeleme | `GET /tasks` | 200, `data` dizi |
| T3 | Görev detayı | `GET /tasks/:id` | 200, istenen kayıt |
| T4 | Görev güncelleme | `PUT /tasks/:id` | 200, alanlar güncel |
| T5 | Görev silme | `DELETE /tasks/:id` | 200, ardından GET 404 |

### T1 — Body örneği
```json
{
  "title": "Postman CRUD testi",
  "description": "Ekleme senaryosu",
  "priority": "high",
  "assignee": "musa"
}
```

### T3 notu
T1 yanıtındaki `data.id` değerini detay, güncelleme ve silme isteklerinde kullanın.

## Negatif Senaryolar

| # | Senaryo | Beklenen |
|---|--------|----------|
| N1 | Eksik `title` ile POST | 400 + `errors` |
| N2 | Geçersiz `priority` | 400 |
| N3 | Olmayan id ile GET | 404 |
| N4 | Olmayan id ile DELETE | 404 |

## Gelişmiş Senaryolar

| # | Senaryo | İstek |
|---|---------|-------|
| A1 | Durum filtresi | `GET /tasks?status=completed` |
| A2 | Öncelik filtresi | `GET /tasks?priority=high` |
| A3 | Arama | `GET /tasks/search?keyword=backend` |
| A4 | Assignee | `GET /tasks/assignee/musa` |
| A5 | Sayfalama | `GET /tasks?page=1&limit=2` |
| A6 | Sıralama | `GET /tasks?sort=createdAt&order=asc` |
| A7 | Rapor özeti | `GET /reports/summary` |

## Logger Doğrulama

Her istek sonrası:
1. Terminalde `[ISO_DATE] METHOD /path` satırı görünmeli
2. `logs/api.log` dosyasına aynı satır yazılmalı

## Ekran Görüntüsü Kontrol Listesi

Teslim için şu 5 görüntü `docs/screenshots/` altına eklenmiştir:

- [x] `01-create.png` — POST /tasks
- [x] `02-list.png` — GET /tasks
- [x] `03-detail.png` — GET /tasks/:id
- [x] `04-update.png` — PUT /tasks/:id
- [x] `05-delete.png` — DELETE /tasks/:id
