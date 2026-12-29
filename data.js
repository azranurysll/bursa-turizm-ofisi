// Bursa Turizm Ofisi - Mekân Veritabanı (API anahtarı gerektirmez)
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
    ucretTl: 150,
    ulasim: "az",
    googleMod: "walking",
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
    ucretTl: 350,
    ulasim: "toplu",
    googleMod: "transit",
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
    ucretTl: 650,
    ulasim: "toplu",
    googleMod: "transit",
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
    lng: "29.0574",
    acilis: "00:00",
    kapanis: "23:59",
    sureSaat: 1.0,
    ucretTl: 0,
    ulasim: "az",
    googleMod: "walking",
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
    ucretTl: 100,
    ulasim: "az",
    googleMod: "walking",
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
    ucretTl: 200,
    ulasim: "az",
    googleMod: "walking",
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
    ucretTl: 0,
    ulasim: "arac",
    googleMod: "driving",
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
    ucretTl: 180,
    ulasim: "toplu",
    googleMod: "driving",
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
    ucretTl: 250,
    ulasim: "arac",
    googleMod: "driving",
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
    ucretTl: 120,
    ulasim: "az",
    googleMod: "walking",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Heykel Meydanı'nda kentin tarihini, bıçakçılığını ve gündelik yaşamını anlatan müze.",
      en: "Museum in Heykel Square showcasing Bursa's history, bladesmithing, and culture."
    }
  },
  {
    id: "mudanya-mütareke",
    ad: { tr: "Mudanya Sahili & Mütareke Evi", en: "Mudanya Coast & Armistice House" },
    kategori: "doga",
    lat: 40.3758,
    lng: 28.8837,
    acilis: "09:00",
    kapanis: "17:30",
    sureSaat: 2.5,
    ucretTl: 150,
    ulasim: "arac",
    googleMod: "driving",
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
    ucretTl: 220,
    ulasim: "az",
    googleMod: "walking",
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Yerel lezzetler, peynir-zeytin tezgâhları ve geleneksel çarşı atmosferi.",
      en: "Traditional market street with regional cheeses, olives, and sweets."
    }
  }
].map((m) => ({ ...m, lng: Number(m.lng) }));