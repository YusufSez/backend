# Veri Modeli Tasarımı

## Task (Görev)

| Alan | Tip | Zorunlu | Açıklama |
|------|-----|---------|----------|
| id | string (UUID) | Evet (otomatik) | Benzersiz görev kimliği |
| title | string | Evet | Görev başlığı (3–120 karakter) |
| description | string | Evet | Görev açıklaması (max 1000 karakter) |
| priority | enum | Evet | `low`, `medium`, `high` |
| status | enum | Hayır* | `pending`, `in-progress`, `completed` |
| assignee | string | Evet | Atanan kişi (küçük harfe normalize edilir) |
| createdAt | ISO datetime | Evet (otomatik) | Oluşturulma zamanı |
| updatedAt | ISO datetime | Evet (otomatik) | Son güncelleme zamanı |

\* Oluşturmada varsayılan: `pending`

## Örnek Kayıt

```json
{
  "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "title": "API dokümantasyonu hazırla",
  "description": "Endpoint request/response örnekleri yazılacak.",
  "priority": "high",
  "status": "pending",
  "assignee": "musa",
  "createdAt": "2026-03-01T10:00:00.000Z",
  "updatedAt": "2026-03-01T10:00:00.000Z"
}
```

## Saklama

Veriler `src/data/tasks.json` dosyasında dizi olarak tutulur. Her yazma işleminde dosya güncellenir.
