# Bursa Turizm Ofisi - Akıllı Gezi Rotası Asistanı

Bursa ziyaretçileri için süre, gün sayısı (1–7), bütçe, ilgi alanı ve ulaşım tercihlerine göre dinamik gezi rotası oluşturan web tabanlı asistan uygulaması.

## Canlı Demo
- **Vercel:** https://bursa-turizm-ofisi.vercel.app/

## Özellikler
- **Sade & Hızlı Planlama:** Doğrudan süre, bütçe, ilgi alanı, ulaşım/mesafe ve başlangıç saatine göre rota oluşturma.
- **Dinamik Rota Motoru & Saat Uyumu:** Seçilen kısıtlara göre Bursa merkez ve çevre duraklarını açılış/kapanış saatleri ve mesafeye göre otomatik sıralama.
- **Durak Düzenleme (Sıralama & Çıkarma):** Durakları `↑` / `↓` butonlarıyla yeniden sıralama (saatler, ulaşım geçişleri ve harita çizgisi anında güncellenir) veya listeden çıkarma.
- **Filtreli Yemek & Mekân Önerileri:** Yalnızca *Karışık* ve *Alışveriş & Yemek* seçildiğinde her durağa özel yöresel lezzet ve bilinen yerel mekân önerileri gösterimi.
- **Gerçekçi Bütçe Kırılımı:** Mekân giriş ücretleri + yemek/mola + ulaşım tahminiyle toplam maliyet özeti (KPI paneli).
- **Canlı Harita & Ulaşım Yönlendirmesi:** Leaflet.js tabanlı numaralı pinler, rota çizgisi, popup detayları ve duraklar arası tıklanabilir Google Maps / BURULAŞ geçiş bağlantıları.
- **Dijital Asistan (Nazlı):** Sağ alttan açılan sohbet penceresi ve hızlı soru butonlarıyla Bursa rehberliği.
- **Çift Dil & Paylaşım:** TR / EN dil desteği, rotayı panoya kopyalama ve WhatsApp üzerinden paylaşma.

## Kullanılan Teknolojiler & Dosya Yapısı
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Harita:** Leaflet.js & OpenStreetMap
- **Yayın:** GitHub & Vercel
- **Dosyalar:**
  - `index.html` — Sayfa iskeleti, filtre paneli, KPI alanı, harita ve Nazlı sohbet arayüzü
  - `style.css` — Responsive tasarım, kart/harita ve mobil uyumluluk stilleri
  - `data.js` — 16 Bursa mekânının koordinat, saat, ücret, ulaşım ve yemek/mekân veritabanı
  - `script.js` — Rota motoru, sıralama, bütçe kırılımı, harita kontrolü, TR/EN çeviri ve sohbet mantığı

## Etik, Güvenlik ve Yapay Zekâ (YZ) Kullanımı
- Bu projenin arayüz iyileştirmeleri, rota algoritması, veri düzenleme ve kod kontrolü süreçlerinde yapay zekâ (**Gemini**) desteğinden yararlanılmıştır.
- Üretilen tüm kodlar geliştiriciler tarafından incelenmiş, düzenlenmiş ve canlı ortamda test edilmiştir.
- Depoda herhangi bir gizli API anahtarı veya hassas kişisel veri bulunmamaktadır.

## İstem (Prompt) Günlüğü
Proje geliştirme sürecinde kullanılan başlıca istemler ve iterasyonlar için [`PROMPTS.md`](./PROMPTS.md) dosyasına bakabilirsiniz.

## Geliştiriciler
- **Azranur Uysalol** & **Elif Berra Öz**
