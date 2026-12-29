# Bursa Turizm Ofisi — Akıllı Gezi Rotası Asistanı

Bursa'yı ziyaret eden turistlerin **"bir günüm var, ne yapayım?"** veya **"dört gün kalacağım, nasıl gezeyim?"** sorularına yanıt veren, mobil uyumlu ve çift dilli (Türkçe / İngilizce) akıllı gezi rotası asistanıdır.

Projede **Nazlı**, turistleri karşılayan yapay zekâ destekli dijital asistan olarak konumlandırılmıştır.

## Canlı Site
- **Vercel:** https://bursa-turizm-ofisi.vercel.app
- **GitHub:** https://github.com/azranurysll/bursa-turizm-ofisi

## Özellikler
- **Esnek Süre & Gün Seçimi:** 2–3 saat, yarım gün, tam gün veya 1–7 gün arası çok günlük rota planlama
- **Kısıt Tabanlı Filtreleme:** Bütçe, ilgi alanı, ulaşım/yürüme mesafesi (`Yürüme`, `Orta`, `Toplu Taşıma`, `Özel Araç`) ve başlangıç saati seçimi
- **Açılış Saatleri ve Ulaşım:** Mekanların açılış saatlerine uygun sıralama ve Google Maps yönlendirme bağlantıları
- **İnteraktif Harita:** Anahtar gerektirmeyen **Leaflet.js + OpenStreetMap** harita görünümü
- **Çift Dilli Kullanım:** Tek tıkla **TR | EN** arayüz desteği
- **Nazlı Sohbet Asistanı:** Hızlı soru butonları ve yönlendirici sohbet alanı
- **Paylaşım:** Oluşturulan rotayı tek tıkla kopyalama ve WhatsApp ile paylaşma
- **Canlı ve Mobil Uyumlu Tasarım:** Açılış animasyonlu, telefon ekranına uyumlu Bursa yeşili & altın teması

## Ekip ve Görev Dağılımı
- **Azranur Uysalol** (`@azranurysll`): Proje koordinasyonu, arayüz ve animasyon tasarımı (`index.html`, `style.css`), `README.md` dokümantasyonu ve Vercel yayını
- **Elif Berra Öz** (`@elifberra89-bot`): Bursa mekan veri seti (`data.js`), kural tabanlı rota algoritması, harita entegrasyonu, TR/EN dil geçişi ve Nazlı sohbet mantığı (`script.js`)

## Kullanılan Teknolojiler
- **HTML5, CSS3, JavaScript**
- **Leaflet.js & OpenStreetMap** (harita katmanı)
- **GitHub & Vercel** (sürüm kontrolü ve canlı yayın)

## Dosya Yapısı
- `index.html` — Sayfa yapısı ve arayüz bileşenleri
- `style.css` — Bursa teması, açılış animasyonları ve mobil uyumlu tasarım
- `data.js` — Bursa gezi durakları veri seti
- `script.js` — Kural tabanlı rota motoru, harita, dil değişimi ve sohbet asistanı
- `README.md` — Proje tanıtımı, etik/güvenlik ve YZ kullanım bildirimi

## Etik ve Güvenlik
- Bu depoda **hiçbir gizli API anahtarı, şifre veya erişim jetonu (token)** bulunmamaktadır.
- Harita ve yönlendirme özellikleri ücretsiz ve anahtarsız açık kaynak çözümlerle (**OpenStreetMap / Leaflet.js**) sağlanmaktadır.
- İleride harici bir dil modeli (LLM) API'si eklenecek olursa, anahtarlar istemci koduna yazılmadan yalnızca sunucu tarafında (Vercel Environment Variables) saklanır.

## Yapay Zekâ (YZ) Kullanımı
Bu projenin planlanması, arayüz taslakları, CSS animasyonları, hata giderme ve dokümantasyon (`README.md`) aşamalarında **Gemini** yapay zekâ asistanından destek alınmıştır. Üretilen içerik ve kodlar ekip tarafından incelenerek projeye uyarlanmıştır.
