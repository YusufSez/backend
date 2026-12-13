# TASKFLOW — API Dokümantasyonu

Base URL: `http://localhost:3000`  
Content-Type: `application/json`

---

## 1. Sistem

### GET `/`
**Açıklama:** API kök bilgisi.

**Response 200**
```json
{
  "success": true,
  "message": "TASKFLOW API çalışıyor.",
  "version": "1.0.0",
  "endpoints": {
    "tasks": "/tasks",
    "reports": "/reports",
    "health": "/health"
  }
}
```

### GET `/health`
**Açıklama:** Sağlık kontrolü.

**Response 200**
```json
{
  "success": true,
  "status": "ok",
  "timestamp": "2026-03-08T12:00:00.000Z"
}
```

---

## 2. Görev CRUD

### POST `/tasks` — Görev Ekleme
**Request**
```json
{
  "title": "Yeni görev",
  "description": "Açıklama metni",
  "priority": "high",
  "assignee": "musa",
  "status": "pending"
}
```

**Response 201**
```json
{
  "success": true,
  "message": "Görev başarıyla oluşturuldu.",
  "data": {
    "id": "uuid",
    "title": "Yeni görev",
    "description": "Açıklama metni",
    "priority": "high",
    "status": "pending",
    "assignee": "musa",
    "createdAt": "2026-03-08T12:00:00.000Z",
    "updatedAt": "2026-03-08T12:00:00.000Z"
  }
}
```

**Response 400** — validation hatası

### GET `/tasks` — Görev Listeleme
Query: `status`, `priority`, `assignee`, `keyword`, `page`, `limit`, `sort`, `order`

**Örnek:** `GET /tasks?status=completed&page=1&limit=10&sort=createdAt`

**Response 200**
```json
{
  "success": true,
  "message": "Görevler listelendi.",
  "data": [ { "id": "...", "title": "..." } ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 4,
    "totalPages": 1,
    "hasNextPage": false,
    "hasPrevPage": false
  }
}
```

### GET `/tasks/:id` — Görev Detayı
**Response 200**
```json
{
  "success": true,
  "message": "Görev detayı getirildi.",
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "title": "API dokümantasyonu hazırla",
    "description": "...",
    "priority": "high",
    "status": "pending",
    "assignee": "musa",
    "createdAt": "2026-03-01T10:00:00.000Z",
    "updatedAt": "2026-03-01T10:00:00.000Z"
  }
}
```

**Response 404**
```json
{ "success": false, "message": "Görev bulunamadı." }
```

### PUT `/tasks/:id` — Görev Güncelleme
**Request (kısmi)**
```json
{
  "status": "completed",
  "priority": "medium"
}
```

**Response 200**
```json
{
  "success": true,
  "message": "Görev başarıyla güncellendi.",
  "data": { "id": "...", "status": "completed", "priority": "medium" }
}
```

### DELETE `/tasks/:id` — Görev Silme
**Response 200**
```json
{
  "success": true,
  "message": "Görev başarıyla silindi."
}
```

---

## 3. Gelişmiş Özellikler

### GET `/tasks/search?keyword=backend`
**Response 200**
```json
{
  "success": true,
  "message": "Arama sonuçları listelendi.",
  "keyword": "backend",
  "count": 1,
  "data": [ { "id": "...", "title": "Backend routing yapısını kur" } ]
}
```

### GET `/tasks/assignee/musa`
**Response 200**
```json
{
  "success": true,
  "message": "Kullanıcıya ait görevler listelendi.",
  "assignee": "musa",
  "count": 2,
  "data": [ { "id": "...", "title": "..." } ]
}
```

### Filtre / Sayfa / Sıra örnekleri
- `GET /tasks?status=completed`
- `GET /tasks?priority=high`
- `GET /tasks?page=1&limit=10`
- `GET /tasks?sort=createdAt&order=asc`

---

## 4. Raporlama

### GET `/reports/completed`
```json
{
  "success": true,
  "message": "Tamamlanan görev sayısı getirildi.",
  "data": { "status": "completed", "count": 1, "tasks": [] }
}
```

### GET `/reports/pending`
```json
{
  "success": true,
  "message": "Bekleyen görev sayısı getirildi.",
  "data": { "status": "pending", "count": 2, "tasks": [] }
}
```

### GET `/reports/summary`
```json
{
  "success": true,
  "message": "Genel sistem özeti getirildi.",
  "data": {
    "totalTasks": 4,
    "byStatus": { "pending": 2, "in-progress": 1, "completed": 1 },
    "byPriority": { "low": 1, "medium": 1, "high": 2 },
    "byAssignee": { "musa": 2, "ayse": 1, "can": 1 },
    "completionRate": 25
  }
}
```

---

## 5. Hata Formatı

```json
{
  "success": false,
  "message": "Geçersiz veya eksik veri gönderildi.",
  "errors": [
    "title zorunludur ve boş olamaz.",
    "priority şu değerlerden biri olmalıdır: low, medium, high"
  ]
}
```
