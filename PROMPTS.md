# Proje Geliştirme Sürecinde Kullanılan Başlıca İstemler (Prompt Günlüğü)

## 1. Arayüz Sadeleştirme ve Filtre Paneli Tasarımı
- "Gezini Kişiselleştir panelindeki GPS konum alma ile başlangıç ve bitiş adresi alanlarını kaldır; kullanıcı doğrudan süre, gün sayısı (1–7), bütçe, ilgi alanı, ulaşım/mesafe ve başlangıç saatini seçerek hızlıca rota oluşturabilsin."

## 2. Dinamik Rota Motoru, Saat ve Bütçe Hesaplama
- "Seçilen gün sayısı, bütçe, ilgi alanı ve ulaşım türüne göre Bursa mekânlarını açılış/kapanış saatleri ve mesafeye uygun şekilde sıralayan bir rota motoru oluştur."
- "Rota kartlarına ↑ ve ↓ sıralama butonları ekle. Durakların sırası değiştiğinde veya bir durak çıkarıldığında tüm saat aralıkları, duraklar arası geçiş süreleri ve Leaflet haritasındaki rota çizgisi otomatik güncellensin."
- "Rota Özeti (KPI) panelinde toplam bütçeyi mekân giriş ücretleri + yemek/mola + ulaşım kırılımıyla ayrı ayrı ve gerçekçi şekilde hesaplayıp göster."

## 3. Koşullu Yemek & Mekân Önerileri
- "Her durağın altına sarı vurgulu bir 'Yemek & Mekân Önerisi' kutusu ekle; ancak bu kutu yalnızca ilgi alanı olarak 'Karışık (Hepsi)' veya 'Alışveriş & Yemek' seçildiğinde görünsün."

## 4. Canlı Harita, Ulaşım ve Nazlı Asistan
- "Leaflet.js haritasında numaralı yeşil pinler, durakları bağlayan kesikli rota çizgisi ve her pin için saat, ücret, 'Google Maps Yol Tarifi' ile 'Google'da İncele' bağlantıları içeren popup kartları oluştur."
- "Sağ alttan açılan 'Nazlı · Turizm Asistanı' sohbet penceresini ve hızlı soru butonlarını ('Bir günüm var, ne yapayım?', 'Ücretsiz gezilecek yerler', 'Bursa'da nerede yemek yenir?', 'Doğa ve manzara rotası') arayüze entegre et."

## 5. Canlı Dağıtım Kontrolü ve Dokümantasyon
- "bursa-turizm-ofisi.vercel.app sitesinin masaüstü ekran görüntülerini (hero, filtre paneli, rota kartları, KPI bütçe kırılımı, canlı harita ve Nazlı asistan) hizalama, okunabilirlik ve renk uyumu açısından incele; görsel veya işlevsel bir eksiklik varsa belirt."
- "Projenin tüm özelliklerini, kullanılan teknolojileri, dosya yapısını (`index.html`, `style.css`, `data.js`, `script.js`) ve yapay zekâ kullanım bildirimini içeren, kısa ama eksiksiz bir `README.md` dosyası ile ödev teslim formu için 'Hocaya not' metni hazırla."

## 6. En Yakın Komşu Rota Motoru ve Saat Penceresi Hizalama
- **İlk İstem (Ekleme):** "Bursa Turizm Ofisi web uygulamasında `rotaOlustur` fonksiyonunu en yakın komşu (`mesafeKm`) sıralaması ve açılış/kapanış saat pencerelerine göre hizalama yapacak şekilde güncelle; erken saatlerde mekanı elemek yerine açılışına çek."
- **Düzenleme İstemi (Çok Günlü Tarih & Hata Ayıklama):** "Statik HTML/CSS yapısını bozmadan yalnızca `script.js` içinde `mesafeKm`, `tarihEkleGun` ve `baslangicTarihi` eksiklerini tamamlayarak Leaflet haritasının boş kalma sorununu çöz."

## 7. Durak Çıkarma ve Canlı KPI / Harita Senkronizasyonu
- **İlk İstem (Ekleme):** "Rota kartlarına durak çıkarma (`mekanCikar` / `cikarilanIds`) özelliği ekle; bir durak silindiğinde o günün toplam saati, KPI kutuları (durak, süre, bütçe) ve Leaflet harita pinleri anında güncellensin."

## 8. Çok Dilli Bütçe Kademeleri (`Ücretsiz / Az / Orta / Yüksek / Sınırsız`)
- **İlk İstem (Ekleme):** "`index.html` ve `style.css` dosyalarına dokunmadan `script.js` içindeki bütçe seçimine Türkçe ve İngilizce destekli Ücretsiz, Az, Orta, Yüksek ve Sınırsız seçeneklerini ekle; `filtreleMekanlar` içindeki ücret sınırlarını buna göre güncelle."

## 9. Günlük Kartlar Arası Toplu Taşıma ve Aktarma Bilgisi
- **İlk İstem (Ekleme):** "Toplu taşıma seçildiğinde haritayı kalabalıklaştırmadan 1. gün, 2. gün rota kartlarının arasına tıklanabilir ulaşım simgesi ekle; açılan kutuda otobüs/metro/aktarma detayını ve Google Maps toplu taşıma bağlantısını göster."
---

## İterasyonlar, Denemeler ve Geri Alınan Düzenlemeler

### 1. GPS Konum ve Başlangıç/Bitiş Adresi Alanlarının Kaldırılması
- **İlk İstem (Ekleme):** "Filtre paneline kullanıcının GPS ile mevcut konumunu alabileceği ve başlangıç/bitiş noktası girebileceği alanlar ekle; rota başlangıcını buna göre ayarla."
- **Düzenleme İstemi (Kaldırma):** "Kullanıcı deneyimini karmaşıklaştırdığı ve hızlı rota oluşturmayı yavaşlattığı için GPS konum alma ile başlangıç/bitiş adresi alanlarını arayüzden tamamen kaldır. Filtre panelini sadece Süre, Kaç Gün (1–7), Bütçe, İlgi Alanı, Ulaşım & Mesafe ve Başlangıç Saati alanlarıyla sadeleştir."

### 2. Yemek & Mekân Önerisi Kutusunun Koşullu Hâle Getirilmesi
- **İlk İstem (Ekleme):** "Her rota durağının altına sarı vurgulu bir 'Yemek & Mekân Önerisi' kutusu ekle ve tüm rotalarda göster."
- **Düzenleme İstemi (Kısıtlama):** "Yemek ve mekân önerileri her ilgi alanında (örneğin yalnızca tarih veya doğa seçildiğinde) gereksiz kalabalık oluşturuyor. Bu kutuyu koşullu hâle getir; yalnızca 'Karışık (Hepsi)' veya 'Alışveriş & Yemek' ilgi alanları seçildiğinde görünsün."

### 3. Bütçe Hesaplamasının Sadeleştirilip Kırılımlı Hâle Getirilmesi
- **İlk İstem:** "Rota Özeti (KPI) panelinde toplam tahmini bütçeyi tek bir toplam rakam olarak göster."
- **Düzenleme İstemi:** "Tek rakam kullanıcıya yeterince şeffaf gelmiyor; bütçeyi 'Mekân + Yemek + Ulaşım' kırılımıyla ayrı ayrı hesaplayıp toplam maliyetin altında göster."

### 4. Durak Sıralama ve Görsel Cila İyileştirmeleri
- **İlk İstem:** "Rota kartlarını statik liste olarak oluştur ve haritaya pinleri sırayla ekle."
- **Düzenleme İstemi:** "Kartlara ↑ / ↓ sıralama ve Çıkar butonları ekle. Sıralama değiştiğinde veya durak çıkarıldığında saat aralıklarını, duraklar arası yürüyüş/ulaşım geçiş sürelerini ve harita çizgisini otomatik yeniden hesapla."
- **Görsel Kontrol İstemi (Canlı Test Sonrası):** "bursa-turizm-ofisi.vercel.app ekran görüntülerine göre 1. duraktaki pasif (disabled) ↑ butonunun görünürlüğünü ve KPI kutusundaki bütçe kırılımı metninin tek satıra sığması için CSS ayarlarını kontrol et."
