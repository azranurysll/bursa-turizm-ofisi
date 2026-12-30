// Bursa Turizm Ofisi - Mekân Veritabanı (2027 Fiyatlar, Güvenli Ulaşım & Yemek/Mekân Önerileri)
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
    aktarmaNotu: "BursaRay Şehreküstü istasyonunda inip kısa yürüyüşle ulaşabilirsiniz. Güncel otobüs hatları için Google Maps veya BURULAŞ uygulamasını kontrol edin.",
    yemekOneri: {
      tr: "İskender kebap & şıra (Kebapçı İskender – Mavi Dükkan) veya Kayhan Pideli Köfte (Tarihi Kayhan Çarşısı)",
      en: "Iskender kebab & shira (Kebapçı İskender – Blue Shop) or Kayhan Pita Meatballs (Historical Kayhan Bazaar)"
    },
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
    aktarmaNotu: "Ulu Cami çıkışından yürüme mesafesindedir. Güncel otobüs hatları için Google Maps veya BURULAŞ uygulamasını kontrol edin.",
    yemekOneri: {
      tr: "Avluda Türk kahvesi & çay molası (Koza Han Çay Ocakları) veya yanında Tahinli Pide (Tarihi Abdal Fırını)",
      en: "Turkish coffee & tea in the courtyard (Koza Han Tea Houses) or Tahini Pide (Abdal Bakery)"
    },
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
    merkezDurak: "Yeşil Bölgesi",
    hatlar: ["Güncel hat için Google Maps / BURULAŞ"],
    aktarmaNotu: "Heykel/Merkez yönünden yürüyüş veya toplu taşımayla ulaşabilirsiniz. Güncel otobüs hatları ve saatler için alttaki Google Maps bağlantısını kullanın.",
    yemekOneri: {
      tr: "Manzaralı çay & tost molası (Yeşil Kahve) veya Bursa usulü Cantık (Yeşil Pide)",
      en: "Tea & snack with a view (Yeşil Coffee House) or Bursa-style Cantık (Yeşil Pide)"
    },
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
    hatlar: ["BursaRay (Kestel yönü)", "Aktarma: Dolmuş / Otobüs"],
    aktarmaNotu: "BursaRay ile Cumalıkızık-Değirmenönü istasyonuna gidip köy yönlü aktarma kullanabilirsiniz. Güncel hat ve saatler için Google Maps veya BURULAŞ'ı kontrol edin.",
    yemekOneri: {
      tr: "Serpme köy kahvaltısı & ev yapımı reçel (Narlı Bahçe, Mavi Boncuk veya Taşlı Konak)",
      en: "Traditional village breakfast & homemade jams (Narlı Bahçe, Mavi Boncuk, or Taşlı Konak)"
    },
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
    merkezDurak: "Teferrüç İstasyonu",
    hatlar: ["Güncel hat için Google Maps / BURULAŞ"],
    aktarmaNotu: "Merkezden Teferrüç Teleferik İstasyonu'na giden güncel otobüs hatları ve saatler için alttaki Google Maps bağlantısını veya BURULAŞ uygulamasını kontrol edin.",
    yemekOneri: {
      tr: "Sarıalan'da sucuk ekmek & sıcak salep (Sarıalan Yayla Tesisleri / Dağ Evleri)",
      en: "Grilled sujuk sandwich & hot salep at Sarıalan (Sarıalan Plateau Cafes)"
    },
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
    aktarmaNotu: "Osmangazi istasyonundan veya Ulu Cami'den yürüyerek ulaşabilirsiniz. Güncel otobüs hatları için Google Maps veya BURULAŞ uygulamasını kontrol edin.",
    yemekOneri: {
      tr: "Şehir manzaralı çay & kahve (Tophane Parkı Çay Bahçesi / Büyükşehir Sosyal Tesisleri)",
      en: "Tea & coffee overlooking the city (Tophane Park Tea Garden)"
    },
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
    merkezDurak: "Emirsultan Bölgesi",
    hatlar: ["Güncel hat için Google Maps / BURULAŞ"],
    aktarmaNotu: "Yeşil veya Merkez yönünden toplu taşımayla ulaşabilirsiniz. Güncel otobüs hatları ve saatler için alttaki Google Maps bağlantısını kullanın.",
    yemekOneri: {
      tr: "Avlu çevresinde kestane şekeri, simit & çay (Emir Sultan Meydanı çay bahçeleri)",
      en: "Candied chestnuts, simit & tea around the square (Emir Sultan Tea Gardens)"
    },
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
    hatlar: ["T1 Tramvay (Kayhan)"],
    aktarmaNotu: "Heykel'den yürüme mesafesindedir veya T1 tramvayı ile Kayhan durağında inebilirsiniz.",
    yemekOneri: {
      tr: "Butik kahve & tatlı molası (Irgandı Sanat Kafeleri) veya yakında Pideli Köfte (Kayhan Çarşısı)",
      en: "Boutique coffee & dessert (Irgandı Bridge Cafes) or nearby Pita Meatballs (Kayhan Bazaar)"
    },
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
    aktarmaNotu: "Şehreküstü istasyonundan kısa yürüyüşle çarşı girişine ulaşabilirsiniz.",
    yemekOneri: {
      tr: "Taze Kestane Şekeri tadımı (Kafkas / Ünlü) & Tahinli Pide (Tarihi Abdal Fırını)",
      en: "Candied chestnuts (Kafkas / Ünlü) & Tahini Pide (Abdal Bakery)"
    },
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
    merkezDurak: "Botanik Park Bölgesi",
    hatlar: ["Güncel hat için Google Maps / BURULAŞ"],
    aktarmaNotu: "Merkezden Botanik Park yönüne giden güncel otobüs hatları ve saatler için alttaki Google Maps bağlantısını veya BURULAŞ uygulamasını kontrol edin.",
    yemekOneri: {
      tr: "İskender veya ızgara çeşitleri (Botanik Park İskender / Park İçi Kır Bahçeleri & Çay)",
      en: "Iskender kebab or grilled dishes (Botanik Park Iskender / Garden Cafes)"
    },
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
    merkezDurak: "İnkaya Çınarı",
    hatlar: ["Güncel hat için Google Maps / BURULAŞ"],
    aktarmaNotu: "Çekirge/Uludağ yolu yönüne giden güncel otobüs hatları ve saatler için alttaki Google Maps bağlantısını veya BURULAŞ uygulamasını kontrol edin.",
    yemekOneri: {
      tr: "Çınar altında gözleme, ayran & semaver çay (İnkaya Tarihi Çınar Çay Bahçesi)",
      en: "Gözleme, ayran & samovar tea under the ancient tree (İnkaya Tea Garden)"
    },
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
    merkezDurak: "Üniversite (BursaRay) + Otobüs Aktarması",
    hatlar: ["BursaRay (Üniversite yönü)", "Güncel otobüs için Google Maps / BURULAŞ"],
    aktarmaNotu: "BursaRay ile Üniversite yönüne gidip Gölyazı yönlü otobüs aktarması yapabilirsiniz. Güncel hat ve saatler için Google Maps veya BURULAŞ'ı kontrol edin.",
    yemekOneri: {
      tr: "Göl kenarında taze turna balığı / balık ekmek & gözleme (Ağlayan Çınar Kıyısı Restoranları)",
      en: "Fresh lake fish sandwich & gözleme by the lake (Weeping Plane Tree Shore Restaurants)"
    },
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
    merkezDurak: "Muradiye / Osmangazi (BursaRay)",
    hatlar: ["BursaRay (Osmangazi)", "Güncel otobüs için Google Maps / BURULAŞ"],
    aktarmaNotu: "Osmangazi istasyonundan yürüyüşle veya Muradiye yönlü otobüslerle ulaşabilirsiniz. Güncel hatlar için Google Maps'i kontrol edin.",
    yemekOneri: {
      tr: "Tarihi konak bahçesinde kahve veya ev yemeği (Muradiye Kültür Parkı / Çevredeki Konak Kafeler)",
      en: "Coffee or home-style meal in historic mansion gardens (Muradiye Cafes)"
    },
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
    aktarmaNotu: "T1 tramvayı ile Heykel durağında inin veya Şehreküstü istasyonundan yürüyün.",
    yemekOneri: {
      tr: "İskender Kebap (Uludağ Kebapçısı / Cemal & Cemil Usta – Heykel) veya Bursa süt helvası",
      en: "Iskender Kebab (Uludağ Kebapçısı – Heykel) or Bursa milk halva"
    },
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
    merkezDurak: "Emek (BursaRay) + Mudanya Aktarması",
    hatlar: ["BursaRay (Emek yönü)", "Güncel otobüs için Google Maps / BURULAŞ"],
    aktarmaNotu: "BursaRay ile Emek son durağa gidip Mudanya yönlü otobüs aktarması yapabilirsiniz. Güncel hat ve saatler için Google Maps veya BURULAŞ'ı kontrol edin.",
    yemekOneri: {
      tr: "Deniz kenarında taze balık / meze (Mudanya Sahil Balıkçıları) & sahilde çay/dondurma",
      en: "Fresh seafood by the sea (Mudanya Coastal Fish Restaurants) & seaside tea"
    },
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
    aktarmaNotu: "Şehreküstü istasyonunda inip kısa yürüyüşle çarşıya ulaşabilirsiniz.",
    yemekOneri: {
      tr: "Çarşı içi Cantık & Pide (Tarihi Çarşı Fırınları) veya geleneksel şıra/boza molası",
      en: "Local Cantık & Pide (Historical Bazaar Bakeries) or traditional boza/shira"
    },
    mahalle: "Osmangazi",
    aciklama: {
      tr: "Yerel lezzetler, peynir-zeytin tezgâhları ve geleneksel çarşı atmosferi.",
      en: "Traditional market street with regional cheeses, olives, and sweets."
    }
  }
].map((m) => ({ ...m, lng: Number(m.lng) }));
