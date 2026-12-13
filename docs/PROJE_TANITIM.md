# TASKFLOW — Proje Tanıtım Dokümanı

## 1. Amaç

TASKFLOW, bir yazılım şirketinin ekip içindeki görevleri, projeleri ve çalışan sorumluluklarını REST API üzerinden takip etmesini sağlayan bir Görev ve Proje Yönetim Sistemidir.

Bu bitirme projesi kapsamında Node.js ve Express.js kullanılarak gerçek hayatta kullanılabilir bir backend API tasarlanmış ve geliştirilmiştir.

## 2. Senaryo

Şirket ekipleri günlük işlerini görevler üzerinden yönetmek istemektedir. Sistem:

- Yeni görev oluşturulmasını
- Görevlerin çalışanlara atanmasını
- Görev durumlarının izlenmesini
- Öncelik yönetimini
- Filtreleme, arama ve temel raporlamayı

destekler. İstemci tarafı (web / mobil) bu API üzerinden konuşur; tüm iş mantığı sunucu tarafındadır.

## 3. Sistem Özellikleri

### Zorunlu kapsam
- Görev ekleme, listeleme, detay, güncelleme, silme (CRUD)
- Logger middleware (method, endpoint, zaman damgası)
- JSON dosyası ile veri saklama
- Temiz routing ve klasör yapısı

### Genişletilmiş kapsam (isteğe bağlı pratikler)
- Duruma / önceliğe / kullanıcıya göre filtreleme
- Keyword arama
- Sayfalama ve sıralama
- Validation middleware
- Raporlama endpointleri (`completed`, `pending`, `summary`)

## 4. Teknoloji Yığını

| Bileşen | Teknoloji |
|---------|-----------|
| Runtime | Node.js |
| Framework | Express.js |
| Veri | JSON dosya (`src/data/tasks.json`) |
| Kimlik | UUID |
| Test | Postman |
| Geliştirme | nodemon |

## 5. Mimari Özet

```text
İstek → Logger → Router → Validation (gerekirse) → Controller → Service → JSON Store → Response
```

Katmanlar:
- **Routes:** HTTP yollarını tanımlar
- **Controllers:** İstek/yanıt biçimlendirmesi
- **Services:** İş kuralları
- **Middleware:** Logger ve doğrulama
- **Data:** Kalıcı JSON depolama

## 6. Temel Veri Alanları

Bir görev şu alanlara sahiptir:

- `id` — benzersiz kimlik
- `title` — başlık
- `description` — açıklama
- `priority` — `low` | `medium` | `high`
- `status` — `pending` | `in-progress` | `completed`
- `assignee` — sorumlu kullanıcı
- `createdAt` / `updatedAt` — zaman damgaları

## 7. Teslim Çıktıları

1. Proje tanıtım dokümanı (bu dosya)
2. Kurulum notu (`README.md`)
3. Postman test ekran görüntüleri (`docs/screenshots/`)
4. Kaynak kod + `package.json`

## 8. Sonuç

TASKFLOW, eğitim boyunca öğrenilen Node.js temelleri, Express sunucu geliştirme, REST tasarımı, middleware, routing ve CRUD konularını uygulamalı olarak gösteren çalışan bir backend projesidir.
