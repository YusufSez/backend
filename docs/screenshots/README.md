# Postman Test Ekran Görüntüleri

Zorunlu teslim maddesi: CRUD endpoint’lerinin çalıştığını gösteren test kanıtları.

## Dosyalar

| Dosya | Endpoint | Durum |
|-------|----------|-------|
| `01-create.png` | `POST /tasks` | 201 |
| `02-list.png` | `GET /tasks` | 200 |
| `03-detail.png` | `GET /tasks/:id` | 200 |
| `04-update.png` | `PUT /tasks/:id` | 200 |
| `05-delete.png` | `DELETE /tasks/:id` | 200 |

Ham JSON kanıtları: `evidence/`  
HTML önizlemeler: `preview/`

## Postman ile yeniden almak isterseniz

1. `npm start`
2. `postman/TaskFlow.postman_collection.json` dosyasını Import edin
3. **02 CRUD (Zorunlu)** klasöründeki istekleri sırayla çalıştırın
4. Ekran görüntülerini bu klasöre kaydedin
