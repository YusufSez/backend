# TASKFLOW — Kullanım Kılavuzu

Bu rehber, TASKFLOW API'sini başka bir uygulamaya (frontend, mobil, script) entegre etmek isteyen geliştiriciler içindir.

## 1. Ortamı Hazırlama

```bash
npm install
npm start
```

API adresi: `http://localhost:3000`

## 2. Entegrasyon Adımları

### Adım 1 — Sağlık kontrolü
```http
GET /health
```
`status: ok` dönene kadar istemci tarafında retry uygulayabilirsiniz.

### Adım 2 — Görev oluştur
```http
POST /tasks
Content-Type: application/json
```

Zorunlu alanlar: `title`, `description`, `priority`, `assignee`.

### Adım 3 — Listeyi çek
```http
GET /tasks?page=1&limit=20&sort=createdAt&order=desc
```

UI'da tablo/kart için `data` dizisini, sayfa kontrolleri için `pagination` nesnesini kullanın.

### Adım 4 — Durum güncelle
Kanban sürükle-bırak gibi akışlarda:
```http
PUT /tasks/{id}
{ "status": "in-progress" }
```

### Adım 5 — Rapor paneli
Dashboard için:
```http
GET /reports/summary
```

## 3. Frontend Entegrasyon Notları

- Tüm yanıtlar JSON'dur; `Content-Type: application/json` gönderin.
- Hata durumunda `success: false` ve varsa `errors` dizisini kullanıcıya gösterin.
- `assignee` değeri sunucuda küçük harfe çevrilir; filtrelerde aynı normalizasyonu kullanın.
- Silinen görevler için 404 beklenir; UI'da listeyi yenileyin.

## 4. Fetch Örneği (JavaScript)

```js
async function createTask(task) {
  const res = await fetch('http://localhost:3000/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'İstek başarısız');
  }
  return json.data;
}
```

## 5. Önerilen UI Akışları

1. Görev panosu → `GET /tasks`
2. Filtre çubuğu → `status` / `priority` query
3. Arama kutusu → `/tasks/search?keyword=`
4. Kullanıcı profili görevleri → `/tasks/assignee/:name`
5. Yönetim özeti → `/reports/summary`
