// Bursa Turizm Ofisi - Mekân Veritabanı (2027 Fiyatlar, Hat & Durak Detayları)
const BURSA_MEKANLAR = [
  {
    id: "ulu-cami",
    ad: { tr: "Bursa Ulu Camii", en: "Grand Mosque of Bursa" },
    kategori: "tarih",
    lat: 40.1836,
    lng: 29.0609,
    acilis: "05:00",
    kapanis: "22:00",
    sureSaat: 1.5,
    ucretTl: 0,
    ulasim: "az",
    googleMod: "walking",
    merkezDurak: "Şehreküstü (BursaRay) / Ulu Cami (T1)",
    hatlar: ["BursaRay (Şehreküstü)", "T1 Tramvay (Ulu Cami)"],
    aktarmaNotu: "BursaRay Şehreküstü istasyonunda inip 5 dk yürüyerek ulaşabilirsiniz.",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Yıldırım Bayezid tarafından yaptırılan 20 kubbeli anıtsal Osmanlı eseri ve hat sanatı koleksiyonu.",
      en: "Monumental 20-dome Ottoman mosque built by Bayezid I, famous for its calligraphy."
    }
  },
  {
    id: "koza-han",
    ad: { tr: "Koza Han", en: "Koza Han Silk Market" },
    kategori: "alisveris",
    lat: 40.1841,
    lng: 29.0628,
    acilis: "08:00",
    kapanis: "21:00",
    sureSaat: 1.5,
    ucretTl: 350,
    ulasim: "az",
    googleMod: "walking",
    merkezDurak: "Şehreküstü (BursaRay) / Heykel (T1)",
    hatlar: ["BursaRay (Şehreküstü)", "T1 Tramvay (Heykel)"],
    aktarmaNotu: "Ulu Cami çıkışından 2 dk yürüyüş; Şehreküstü istasyonundan 6 dk yürüyüş.",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "İpek kumaşlar, şallar ve avludaki çay ocaklarıyla Bursa'nın kalbi.",
      en: "Historic silk market renowned for scarves, textiles, and courtyard tea houses."
    }
  },
  {
    id: "yesil-turbe",
    ad: { tr: "Yeşil Türbe & Külliyesi", en: "Green Tomb & Complex" },
    kategori: "tarih",
    lat: 40.1818,
    lng: 29.0736,
    acilis: "08:30",
    kapanis: "18:00",
    sureSaat: 1.0,
    ucretTl: 0,
    ulasim: "orta",
    googleMod: "walking",
    merkezDurak: "Yeşil (B16 / B17 / 38B)",
    hatlar: ["B16", "B17", "38B"],
    aktarmaNotu: "Heykel/Ulu Cami durağından B16 veya 38B otobüsüne binip Yeşil durağında inin (10 dk).",
    mahalle: "Yeşil",
    aciklama: {
      tr: "Turkuaz İznik çinileriyle bezeli türbe ve panoramik şehir manzarası.",
      en: "Octagonal mausoleum adorned with turquoise İznik tiles and city views."
    }
  },
  {
    id: "cumalikizik",
    ad: { tr: "Cumalıkızık Köyü", en: "Cumalıkızık Village" },
    kategori: "tarih",
    lat: 40.1774,
    lng: 29.1707,
    acilis: "08:00",
    kapanis: "20:00",
    sureSaat: 2.5,
    ucretTl: 850,
    ulasim: "toplu",
    googleMod: "transit",
    merkezDurak: "Cumalıkızık-Değirmenönü (BursaRay)",
    hatlar: ["BursaRay (Kestel Hattı)", "Cumalıkızık Dolmuşu"],
    aktarmaNotu: "BursaRay ile Cumalıkızık-Değirmenönü istasyonuna gidin, çıkıştan dolmuşa aktarma yapın (her 15 dk).",
    mahalle: "Yıldırım",
    aciklama: {
      tr: "UNESCO miras listesindeki 700 yıllık Osmanlı köyü, Arnavut kaldırımları ve kahvaltı sofraları.",
      en: "UNESCO-listed 700-year-old Ottoman village with cobblestone alleys and breakfast."
    }
  },
  {
    id: "bursa-teleferik",
    ad: { tr: "Bursa Teleferik (Uludağ)", en: "Bursa Cable Car (Uludağ)" },
    kategori: "doga",
    lat: 40.1736,
    lng: 29.0695,
    acilis: "08:30",
    kapanis: "19:30",
    sureSaat: 2.5,
    ucretTl: 1200,
    ulasim: "toplu",
    googleMod: "transit",
    merkezDurak: "Teferrüç Teleferik Durağı",
    hatlar: ["1C", "94", "38B"],
    aktarmaNotu: "Heykel/Şehreküstü'den 1C veya 94 otobüsüne binip Teferrüç Teleferik durağında inin (15–20 dk).",
    mahalle: "Teferrüç",
    aciklama: {
      tr: "Orman denizinin üzerinden Sarıalan ve Oteller Bölgesi'ne uzanan teleferik hattı.",
      en: "Scenic cable car ascending over pine forests toward Uludağ."
    }
  },
  {
    id: "tophane-saat",
    ad: { tr: "Tophane Saat Kulesi & Panorama", en: "Tophane Clock Tower & Viewpoint" },
    kategori: "tarih",
    lat: 40.1833,
    lng: 29.0574,
    acilis: "00:00",
    kapanis: "23:59",
    sureSaat: 1.0,
    ucretTl: 0,
    ulasim: "az",
    googleMod: "walking",
    merkezDurak: "Osmangazi (BursaRay) / Tophane (T1)",
    hatlar: ["BursaRay (Osmangazi)", "T1 Tramvay (Tophane)"],
    aktarmaNotu: "Osmangazi istasyonundan 10 dk yürüyüş veya T1 ile Tophane durağında inip 4 dk yokuş yukarı yürüyün.",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Osman Gazi ve Orhan Gazi türbeleriyle Bursa ovasına bakan seyir terası.",
      en: "Panoramic terrace overlooking Bursa with the tombs of Osman and Orhan Gazi."
    }
  },
  {
    id: "emir-sultan",
    ad: { tr: "Emir Sultan Camii", en: "Emir Sultan Mosque" },
    kategori: "tarih",
    lat: 40.1857,
    lng: 29.0865,
    acilis: "05:30",
    kapanis: "21:30",
    sureSaat: 1.0,
    ucretTl: 0,
    ulasim: "orta",
    googleMod: "transit",
    merkezDurak: "Emirsultan (B25 / B16)",
    hatlar: ["B25", "B16"],
    aktarmaNotu: "Yeşil veya Heykel'den B25/B16 otobüsüne binip Emirsultan durağında inin (her 15 dk).",
    mahalle: "Emirsultan",
    aciklama: {
      tr: "Tarihi çarşı dokusu ve huzurlu avlusuyla kentin simge duraklarından.",
      en: "Historic mosque and courtyard set in a lively traditional neighborhood."
    }
  },
  {
    id: "irgandi-koprusu",
    ad: { tr: "Irgandı Çarşılı Köprü", en: "Irgandı Bazaar Bridge" },
    kategori: "alisveris",
    lat: 40.1831,
    lng: 29.0715,
    acilis: "09:00",
    kapanis: "19:30",
    sureSaat: 0.75,
    ucretTl: 300,
    ulasim: "az",
    googleMod: "walking",
    merkezDurak: "Kayhan (T1) / Heykel",
    hatlar: ["T1 Tramvay (Kayhan)", "B16"],
    aktarmaNotu: "Heykel'den 8 dk yürüyüş veya T1 tramvayı ile Kayhan durağında inin.",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Dünyadaki nadir kapalı çarşılı köprülerden biri; cam, çini ve el sanatları atölyeleri.",
      en: "One of the rare covered bazaar bridges in the world, hosting artisan studios."
    }
  },
  {
    id: "kapali-carsi",
    ad: { tr: "Tarihi Kapalı Çarşı & Bakırcılar", en: "Covered Bazaar & Coppersmiths" },
    kategori: "alisveris",
    lat: 40.1839,
    lng: 29.0601,
    acilis: "08:30",
    kapanis: "19:30",
    sureSaat: 1.5,
    ucretTl: 600,
    ulasim: "az",
    googleMod: "walking",
    merkezDurak: "Şehreküstü (BursaRay)",
    hatlar: ["BursaRay (Şehreküstü)", "T1 Tramvay"],
    aktarmaNotu: "Şehreküstü istasyonundan 4 dk yürüyüşle doğrudan çarşı girişine ulaşırsınız.",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Kestane şekeri, havlu, baharat ve el dövmesi bakır alışverişi için ideal.",
      en: "Ideal for candied chestnuts, towels, spices, and handcrafted copperware."
    }
  },
  {
    id: "botanik-park",
    ad: { tr: "Soğanlı Botanik Parkı", en: "Soğanlı Botanic Park" },
    kategori: "doga",
    lat: 40.2156,
    lng: 29.0489,
    acilis: "07:00",
    kapanis: "21:00",
    sureSaat: 2.0,
    ucretTl: 200,
    ulasim: "arac",
    googleMod: "driving",
    merkezDurak: "Botanik Park (15 / 15B / 96)",
    hatlar: ["15", "15B", "96"],
    aktarmaNotu: "Osmangazi/Merkez'den 15 veya 15B otobüsüne binip Botanik Park durağında inin (20 dk).",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Göletleri, tematik bahçeleri ve yürüyüş yollarıyla geniş şehir parkı.",
      en: "Expansive urban park with ponds, themed gardens, and walking trails."
    }
  },
  {
    id: "inkaya-cinari",
    ad: { tr: "İnkaya Tarihi Çınarı", en: "İnkaya Ancient Plane Tree" },
    kategori: "doga",
    lat: 40.1812,
    lng: 29.0268,
    acilis: "07:00",
    kapanis: "21:30",
    sureSaat: 1.0,
    ucretTl: 450,
    ulasim: "toplu",
    googleMod: "driving",
    merkezDurak: "İnkaya Çınarı (B29 / 1C)",
    hatlar: ["B29", "1C"],
    aktarmaNotu: "Heykel'den B29 veya Çekirge yönlü otobüse binip İnkaya Çınarı durağında inin (her 20 dk).",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "600 yılı aşkın yaşıyla gölgesinde çay ve gözleme molası verebileceğin anıt ağaç.",
      en: "Over 600-year-old monumental plane tree popular for tea and gözleme breaks."
    }
  },
  {
    id: "golyazi",
    ad: { tr: "Gölyazı Yarımadası", en: "Gölyazı Peninsula" },
    kategori: "doga",
    lat: 40.1729,
    lng: 28.6869,
    acilis: "06:30",
    kapanis: "21:00",
    sureSaat: 3.0,
    ucretTl: 700,
    ulasim: "arac",
    googleMod: "driving",
    merkezDurak: "Üniversite (BursaRay) → 5G Otobüs",
    hatlar: ["BursaRay (Üniversite Hattı)", "5G", "5G-A"],
    aktarmaNotu: "BursaRay ile Üniversite son durağa gidin, çıkıştan 5G otobüsüne aktarma yapıp Gölyazı'da inin (her 45 dk).",
    mahalle: "Nilüfer",
    aciklama: {
      tr: "Uluabat Gölü kıyısında balıkçı tekneleri, Ağlayan Çınar ve gün batımı manzarası.",
      en: "Lakeside peninsula on Lake Uluabat known for boats and sunset views."
    }
  },
  {
    id: "muradiye-kulliyesi",
    ad: { tr: "Muradiye Külliyesi", en: "Muradiye Complex" },
    kategori: "tarih",
    lat: 40.1873,
    lng: 29.0484,
    acilis: "08:30",
    kapanis: "17:30",
    sureSaat: 1.25,
    ucretTl: 0,
    ulasim: "orta",
    googleMod: "walking",
    merkezDurak: "Muradiye (1C) / Osmangazi (BursaRay)",
    hatlar: ["BursaRay (Osmangazi)", "1C"],
    aktarmaNotu: "Osmangazi istasyonundan 12 dk yürüyüş veya Altıparmak'tan 1C otobüsüyle Muradiye durağında inin.",
    mahalle: "Muradiye",
    aciklama: {
      tr: "Şehzade türbeleri ve sakin bahçesiyle Osmanlı mimarisinin zarif durağı.",
      en: "Serene Ottoman complex featuring prince mausoleums and shaded gardens."
    }
  },
  {
    id: "bursa-kent-muzesi",
    ad: { tr: "Bursa Kent Müzesi", en: "Bursa City Museum" },
    kategori: "tarih",
    lat: 40.1835,
    lng: 29.0637,
    acilis: "09:30",
    kapanis: "17:30",
    sureSaat: 1.5,
    ucretTl: 250,
    ulasim: "az",
    googleMod: "walking",
    merkezDurak: "Heykel (T1) / Şehreküstü (BursaRay)",
    hatlar: ["T1 Tramvay (Heykel)", "BursaRay (Şehreküstü)"],
    aktarmaNotu: "T1 tramvayı ile Heykel durağında inin veya Şehreküstü'den 7 dk yürüyün.",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Heykel Meydanı'nda kentin tarihini, bıçakçılığını ve gündelik yaşamını anlatan müze.",
      en: "Museum in Heykel Square showcasing Bursa's history, bladesmithing, and culture."
    }
  },
  {
    id: "mudanya-mutareke",
    ad: { tr: "Mudanya Sahili & Mütareke Evi", en: "Mudanya Coast & Armistice House" },
    kategori: "doga",
    lat: 40.3758,
    lng: 28.8837,
    acilis: "09:00",
    kapanis: "17:30",
    sureSaat: 2.5,
    ucretTl: 550,
    ulasim: "arac",
    googleMod: "driving",
    merkezDurak: "Emek (BursaRay) → 1/M veya F3",
    hatlar: ["BursaRay (Emek Hattı)", "1/M", "F3"],
    aktarmaNotu: "BursaRay ile Emek son durağa gidin, çıkıştan 1/M veya F3 otobüsüne aktarma yapıp Mudanya İskele'de inin (her 20 dk).",
    mahalle: "Mudanya",
    aciklama: {
      tr: "Marmara kıyısında sahil yürüyüşü, tarihi ahşap konaklar ve deniz havası.",
      en: "Coastal promenade on the Sea of Marmara with historic mansions."
    }
  },
  {
    id: "uzun-carsi",
    ad: { tr: "Uzun Çarşı & Kestane Durakları", en: "Uzun Çarşı Market" },
    kategori: "alisveris",
    lat: 40.1846,
    lng: 29.0593,
    acilis: "08:30",
    kapanis: "20:00",
    sureSaat: 1.0,
    ucretTl: 500,
    ulasim: "az",
    googleMod: "walking",
    merkezDurak: "Şehreküstü (BursaRay)",
    hatlar: ["BursaRay (Şehreküstü)", "T1 Tramvay"],
    aktarmaNotu: "Şehreküstü istasyonunda inip 3 dk yürüyerek çarşıya girin.",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Yerel lezzetler, peynir-zeytin tezgâhları ve geleneksel çarşı atmosferi.",
      en: "Traditional market street with regional cheeses, olives, and sweets."
    }
  }
].map((m) => ({ ...m, lng: Number(m.lng) }));
