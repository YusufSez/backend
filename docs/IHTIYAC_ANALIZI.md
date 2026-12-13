# İhtiyaç Analizi ve Sistem Tasarımı

## 1. Problem Tanımı

Yazılım ekiplerinde görevlerin kimde olduğu, hangi öncelikte olduğu ve hangi durumda bulunduğu sıklıkla dağınık takip edilir. TASKFLOW, bu ihtiyacı tek bir REST API üzerinden merkezi hale getirir.

## 2. Kullanıcı Rolleri (Mantıksal)

| Rol | Beklenti |
|-----|----------|
| Geliştirici | Kendisine atanan görevleri görür, durum günceller |
| Takım lideri | Görev oluşturur, atar, önceliklendirir, rapor bakar |
| Entegratör / Frontend | API üzerinden liste, filtre ve CRUD kullanır |

> Not: Kimlik doğrulama bu eğitimin zorunlu kapsamında değildir; assignee alanı metin olarak tutulur.

## 3. Fonksiyonel Gereksinimler

### Zorunlu
- FR1: Yeni görev oluşturulabilmeli
- FR2: Tüm görevler listelenebilmeli
- FR3: Tek görev detayı getirilebilmeli
- FR4: Görev güncellenebilmeli
- FR5: Görev silinebilmeli
- FR6: Her istek loglanmalı (method, endpoint, zaman)

### İsteğe bağlı
- FR7: status / priority ile filtreleme
- FR8: keyword arama
- FR9: assignee bazlı listeleme
- FR10: sayfalama ve sıralama
- FR11: validation (title, description, priority, assignee)
- FR12: raporlama (completed, pending, summary)

## 4. Fonksiyonel Olmayan Gereksinimler

- NFR1: JSON response formatı tutarlı olmalı
- NFR2: Hatalarda uygun HTTP kodları dönmeli (400/404/500)
- NFR3: Kod katmanlı ve okunabilir olmalı
- NFR4: Kurulum `npm install` + `npm start` ile yapılabilmeli

## 5. Kapsam Dışı

- Kullanıcı girişi / JWT
- Veritabanı (PostgreSQL, MongoDB vb.)
- Frontend arayüz
- Gerçek zamanlı bildirimler

## 6. Çözüm Yaklaşımı

- Node.js + Express REST API
- Bellek-dışı kalıcılık için `tasks.json`
- Router → Controller → Service ayrımı
- Logger + Validation middleware katmanları
