# API Tasarım Dokümanı

## Mimari

- Stil: REST
- Format: JSON
- Kimlik: URL path parametresi (`:id`)
- Filtreleme: Query string
- Hata kodları: 400 / 404 / 500

## Endpoint Listesi

### Sistem
| Method | Path | Açıklama |
|--------|------|----------|
| GET | `/` | API bilgisi |
| GET | `/health` | Sağlık kontrolü |

### Tasks
| Method | Path | Açıklama |
|--------|------|----------|
| GET | `/tasks` | Liste + filtre/sayfa/sıra |
| GET | `/tasks/search` | Keyword arama |
| GET | `/tasks/assignee/:assignee` | Kullanıcı görevleri |
| GET | `/tasks/:id` | Detay |
| POST | `/tasks` | Oluştur |
| PUT | `/tasks/:id` | Güncelle |
| DELETE | `/tasks/:id` | Sil |

### Reports
| Method | Path | Açıklama |
|--------|------|----------|
| GET | `/reports/completed` | Tamamlananlar |
| GET | `/reports/pending` | Bekleyenler |
| GET | `/reports/summary` | Özet |

## Middleware Zinciri

1. `express.json()` — body parse
2. `logger` — tüm istekler
3. Route-specific `validateCreateTask` / `validateUpdateTask`
4. Controller → Service

## Routing Kararı

`/tasks/search` ve `/tasks/assignee/:assignee` rotaları, `/:id` parametreli rotadan **önce** tanımlanır. Aksi halde Express `search` değerini id sanır.
