// Bursa Turizm Ofisi - Rota Motoru, Opsiyonel Başlangıç/Bitiş & GPS Yönlendirme, Aktarmalı Detay, Gerçekçi Bütçe & Nazlı Asistan
(() => {
  const METINLER = {
    tr: {
      hosgeldin: "Merhaba! Ben Nazlı. Bütçene, sürene ve ilgi alanına göre Bursa rotanı planlayabilirim.",
      durakBirim: "durak",
      saatBirim: "saat",
      tlBirim: "₺",
      acik: "Açık",
      kapali: "Kapalı / Saat dışı",
      gunEtiket: (g) => `${g}. Gün`,
      yolTarifi: "Google Maps Yol Tarifi",
      googleBilgi: "Google'da İncele",
      cikar: "Çıkar",
      yukari: "Yukarı taşı",
      asagi: "Aşağı taşı",
      kopyalandi: "Rota panoya kopyalandı!",
      paylasBaslik: "Bursa Turizm Ofisi Rotam",
      dusunuyor: "Nazlı düşünüyor...",
      otomatikBas: "Önerilen Rota (Otomatik)",
      otomatikBit: "Fark etmez (Otomatik)",
      konumum: "Mevcut Konumum (GPS)",
      gpsHata: "Konum alınamadı. Tarayıcı konum iznini kontrol edin.",
      haritaNot: "Numaralı pinlere veya üstteki duraklara tıklayarak detay görebilirsin",
      ulasimEtiket: {
        az: "Yürüyüş odaklı",
        orta: "Kısa mesafe",
        toplu: "Toplu taşıma / Teleferik",
        arac: "Araç / Bölgesel"
      },
      bosSonuc: "Bu filtrelere uygun durak bulunamadı. Bütçe veya ilgi alanını genişletmeyi dene.",
      nazliVarsayilan: "İstersen 1–7 günlük rotayı yukarıdaki filtrelerden güncelleyebilirsin. Ulu Cami, Koza Han, Cumalıkızık ve Teleferik için saat/bütçe önerisi verebilirim."
    },
    en: {
      hosgeldin: "Hi! I'm Nazlı. I can help plan your Bursa itinerary based on budget, duration, and interests.",
      durakBirim: "stops",
      saatBirim: "hrs",
      tlBirim: "TRY",
      acik: "Open",
      kapali: "Closed / Outside hours",
      gunEtiket: (g) => `Day ${g}`,
      yolTarifi: "Google Maps Directions",
      googleBilgi: "Search on Google",
      cikar: "Remove",
      yukari: "Move up",
      asagi: "Move down",
      kopyalandi: "Itinerary copied to clipboard!",
      paylasBaslik: "My Bursa Tourism Office Itinerary",
      dusunuyor: "Nazlı is thinking...",
      otomatikBas: "Suggested Route (Auto)",
      otomatikBit: "Any (Auto)",
      konumum: "My Location (GPS)",
      gpsHata: "Could not get location. Check browser permission.",
      haritaNot: "Click numbered pins or stops above for details",
      ulasimEtiket: {
        az: "Walkable",
        orta: "Short hops",
        toplu: "Transit / Cable Car",
        arac: "Car / Regional"
      },
      bosSonuc: "No stops matched these filters. Try widening the budget or interest filter.",
      nazliVarsayilan: "You can adjust the 1–7 day plan above. Ask me about Grand Mosque, Koza Han, Cumalıkızık, or the Cable Car."
    }
  };

  const SURE_LIMIT_SAAT = {
    "2saat": 2.5,
    yarim: 4.5,
    tam: 8.5,
    cokgun: 10.0
  };

  const MESAFE_ONCELIK = {
    az: ["az", "orta", "toplu", "arac"],
    orta: ["orta", "az", "toplu", "arac"],
    toplu: ["toplu", "orta", "az", "arac"],
    arac: ["arac", "toplu", "orta", "az"]
  };

  let aktifDil = "tr";
  let harita = null;
  let katmanGrubu = null;
  let sonRota = [];
  let cikarilanIds = new Set();
  let markerMap = new Map();
  let gpsBas = null;
  let gpsBit = null;

  const el = (id) => document.getElementById(id);

  function saatDakika(hhmm) {
    const [h, m] = (hhmm || "09:00").split(":").map(Number);
    return (Number.isFinite(h) ? h : 9) * 60 + (Number.isFinite(m) ? m : 0);
  }

  function dakikaSaat(dk) {
    const norm = ((dk % 1440) + 1440) % 1440;
    const h = String(Math.floor(norm / 60)).padStart(2, "0");
    const m = String(norm % 60).padStart(2, "0");
    return `${h}:${m}`;
  }

  function mesafeKm(a, b) {
    const R = 6371;
    const dLat = ((b.lat - a.lat) * Math.PI) / 180;
    const dLng = ((b.lng - a.lng) * Math.PI) / 180;
    const lat1 = (a.lat * Math.PI) / 180;
    const lat2 = (b.lat * Math.PI) / 180;
    const x =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }

  function tarihEkleGun(isoTarih, gunFarki) {
    const [y, m, d] = (isoTarih || "").split("-").map(Number);
    const dt = new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1));
    dt.setUTCDate(dt.getUTCDate() + gunFarki);
    return dt.toISOString().slice(0, 10);
  }

  function mekanBul(id, tip) {
    if (!id || id === "__auto__") return null;
    if (id === "__gps__") {
      if (tip === "bas" && gpsBas) return gpsBas;
      if (tip === "bit" && gpsBit) return gpsBit;
      return null;
    }
    return BURSA_MEKANLAR.find((m) => m.id === id) || null;
  }

  function baslangicBitisDoldur() {
    const basSel = el("baslangic-noktasi");
    const bitSel = el("bitis-noktasi");
    if (!basSel || !bitSel) return;

    const oncekiBas = basSel.value || "__auto__";
    const oncekiBit = bitSel.value || "__auto__";
    const t = METINLER[aktifDil];

    const otoBasOpt = `<option value="__auto__">✨ ${t.otomatikBas}</option>`;
    const otoBitOpt = `<option value="__auto__">✨ ${t.otomatikBit}</option>`;
    const gpsBasOpt = gpsBas ? `<option value="__gps__">📍 ${t.konumum}</option>` : "";
    const gpsBitOpt = gpsBit ? `<option value="__gps__">📍 ${t.konumum}</option>` : "";
    const listeHtml = BURSA_MEKANLAR
      .map((m) => `<option value="${m.id}">${m.ad[aktifDil]}</option>`)
      .join("");

    basSel.innerHTML = otoBasOpt + gpsBasOpt + listeHtml;
    bitSel.innerHTML = otoBitOpt + gpsBitOpt + listeHtml;

    basSel.value = oncekiBas === "__gps__" && gpsBas
      ? "__gps__"
      : (BURSA_MEKANLAR.some((m) => m.id === oncekiBas) ? oncekiBas : "__auto__");
    bitSel.value = oncekiBit === "__gps__" && gpsBit
      ? "__gps__"
      : (BURSA_MEKANLAR.some((m) => m.id === oncekiBit) ? oncekiBit : "__auto__");
  }

  function gpsKonumAl(tip) {
    const t = METINLER[aktifDil];
    if (!navigator.geolocation) {
      alert(t.gpsHata);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nokta = {
          id: "__gps__",
          ad: { tr: t.konumum, en: t.konumum },
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        if (tip === "bas") {
          gpsBas = nokta;
        } else {
          gpsBit = nokta;
        }
        baslangicBitisDoldur();
        const hedef = el(tip === "bas" ? "baslangic-noktasi" : "bitis-noktasi");
        if (hedef) hedef.value = "__gps__";
        rotaCalistir();
      },
      () => alert(t.gpsHata),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function filtreleMekanlar(filtre) {
    const oncelik = MESAFE_ONCELIK[filtre.mesafe] || MESAFE_ONCELIK.az;

    return BURSA_MEKANLAR
      .filter((m) => {
        if (cikarilanIds.has(m.id)) return false;
        if (filtre.ilgi !== "hepsi" && m.kategori !== filtre.ilgi) return false;
        if (filtre.butce === "ucretsiz" && m.ucretTl > 0) return false;
        if (filtre.butce === "az" && m.ucretTl > 500) return false;
        if (filtre.butce === "orta" && m.ucretTl > 1000) return false;
        return true;
      })
      .sort((a, b) => {
        const ia = oncelik.indexOf(a.ulasim);
        const ib = oncelik.indexOf(b.ulasim);
        if (ia !== ib) return ia - ib;
        return a.ucretTl - b.ucretTl;
      });
  }

  function rotaOlustur(filtre) {
    let havuz = filtreleMekanlar(filtre);
    if (havuz.length === 0) {
      havuz = BURSA_MEKANLAR.filter((m) => !cikarilanIds.has(m.id)).sort((a, b) => a.ucretTl - b.ucretTl);
    }

    const basMekan = mekanBul(filtre.baslangicNoktasi, "bas");
    const bitMekan = mekanBul(filtre.bitisNoktasi, "bit");
    const gunSayisi = Math.min(7, Math.max(1, Number(filtre.gunSayisi) || 1));
    const gunLimitSaat = SURE_LIMIT_SAAT[filtre.sure] || 8.5;
    const baslangicDk = saatDakika(filtre.baslangicSaati);
    const gunBitisDk = baslangicDk + Math.round(gunLimitSaat * 60);
    const kullanilan = new Set();
    const gunler = [];

    for (let gun = 1; gun <= gunSayisi; gun++) {
      const gunTarihi = tarihEkleGun(filtre.baslangicTarihi, gun - 1);
      // Başlangıç seçilmediyse Bursa Merkez (Ulu Cami) referans alınır
      let sonKonum = basMekan ? { lat: basMekan.lat, lng: basMekan.lng } : { lat: 40.1836, lng: 29.0609 };
      let saatDk = baslangicDk;
      let toplamSaat = 0;
      const hamDuraklar = [];

      while (true) {
        if (hamDuraklar.length >= 4 && filtre.sure !== "cokgun") break;
        let adaylar = havuz.filter((m) => !kullanilan.has(m.id));
        if (adaylar.length === 0 && kullanilan.size >= havuz.length) {
          adaylar = [...havuz];
        }

        adaylar.sort((a, b) => mesafeKm(sonKonum, a) - mesafeKm(sonKonum, b));

        let secilen = null;
        for (const mekan of adaylar) {
          const acilisDk = saatDakika(mekan.acilis);
          const kapanisDk = saatDakika(mekan.kapanis);
          const is24Saat = acilisDk === 0 && kapanisDk >= 1439;
          const yolDk = hamDuraklar.length === 0 ? 0 : Math.max(10, Math.round(mesafeKm(sonKonum, mekan) * 4));
          let varisDk = saatDk + yolDk;

          const pencereBas = is24Saat ? baslangicDk : Math.max(acilisDk, baslangicDk);
          const pencereBit = is24Saat ? gunBitisDk : Math.min(kapanisDk, gunBitisDk);
          if (pencereBit <= pencereBas) continue;

          if (!is24Saat && varisDk < acilisDk) varisDk = acilisDk;
          const maxSureDk = Math.round(mekan.sureSaat * 60);
          const kalanAcikDk = is24Saat ? maxSureDk : kapanisDk - varisDk;
          if (kalanAcikDk < 30) continue;

          const fiiliSureDk = Math.min(maxSureDk, kalanAcikDk);
          const fiiliSureSaat = fiiliSureDk / 60;
          if (toplamSaat + fiiliSureSaat > gunLimitSaat && hamDuraklar.length > 0) continue;

          secilen = { mekan, varisDk, bitisDk: varisDk + fiiliSureDk, fiiliSureSaat };
          break;
        }

        if (!secilen) break;
        const { mekan, varisDk, bitisDk, fiiliSureSaat } = secilen;
        hamDuraklar.push({
          ...mekan,
          sureSaat: fiiliSureSaat,
          gun,
          onerilenTarih: gunTarihi,
          varis: dakikaSaat(varisDk),
          cikis: dakikaSaat(bitisDk),
          acikDurum: true
        });
        kullanilan.add(mekan.id);
        toplamSaat += fiiliSureSaat;
        sonKonum = { lat: mekan.lat, lng: mekan.lng };
        saatDk = bitisDk + 15;
      }

      // Sadece bitiş noktası özellikle seçildiyse son durağı ona yakın olanla bitir
      if (bitMekan && hamDuraklar.length >= 2) {
        let enYakinIdx = 1;
        let enKisa = mesafeKm(hamDuraklar[1], bitMekan);
        for (let i = 2; i < hamDuraklar.length; i++) {
          const d = mesafeKm(hamDuraklar[i], bitMekan);
          if (d < enKisa) {
            enKisa = d;
            enYakinIdx = i;
          }
        }
        const [sonDurak] = hamDuraklar.splice(enYakinIdx, 1);
        hamDuraklar.push(sonDurak);
      }

      gunler.push({ gun, tarih: gunTarihi, duraklar: hamDuraklar, toplamSaat });
    }

    return gunler;
  }

  function gunSaatleriniYenile(gunObj, baslangicSaati) {
    let saatDk = saatDakika(baslangicSaati);
    gunObj.duraklar.forEach((d, idx) => {
      if (idx > 0) {
        const onceki = gunObj.duraklar[idx - 1];
        const yolDk = Math.max(10, Math.round(mesafeKm(onceki, d) * 4));
        saatDk += yolDk;
      }
      const acilisDk = saatDakika(d.acilis);
      const kapanisDk = saatDakika(d.kapanis);
      const is24Saat = acilisDk === 0 && kapanisDk >= 1439;
      if (!is24Saat && saatDk < acilisDk) saatDk = acilisDk;

      const sureDk = Math.round(d.sureSaat * 60);
      d.varis = dakikaSaat(saatDk);
      d.cikis = dakikaSaat(saatDk + sureDk);
      d.acikDurum = is24Saat || (saatDk >= acilisDk && saatDk <= kapanisDk);
      saatDk += sureDk + 15;
    });
  }

  function durakYerDegistir(gunNo, index, yon) {
    const gunObj = sonRota.find((g) => g.gun === gunNo);
    if (!gunObj) return;
    const hedefIdx = index + yon;
    if (hedefIdx < 0 || hedefIdx >= gunObj.duraklar.length) return;

    const gecici = gunObj.duraklar[index];
    gunObj.duraklar[index] = gunObj.duraklar[hedefIdx];
    gunObj.duraklar[hedefIdx] = gecici;

    const filtre = filtreOku();
    gunSaatleriniYenile(gunObj, filtre.baslangicSaati);
    kpiGuncelle(sonRota, filtre);
    rotaListesiCiz(sonRota, filtre);
    haritaGuncelle(sonRota, filtre);
  }

  function googleMapsLinki(mekan) {
    const yerAdi = `${mekan.ad[aktifDil]} Bursa`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(yerAdi)}&travelmode=${mekan.googleMod}`;
  }

  function ikiDurakGoogleMaps(a, b, mod) {
    const origin = a.id === "__gps__"
      ? `${a.lat},${a.lng}`
      : encodeURIComponent(`${a.ad[aktifDil]} Bursa`);
    const dest = b.id === "__gps__"
      ? `${b.lat},${b.lng}`
      : encodeURIComponent(`${b.ad[aktifDil]} Bursa`);
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}&travelmode=${mod}`;
  }

  function googleBilgiLinki(mekan) {
    const sorgu = aktifDil === "tr"
      ? `${mekan.ad.tr} Bursa tarihçesi ziyaret bilgileri`
      : `${mekan.ad.en} Bursa visiting info history`;
    return `https://www.google.com/search?q=${encodeURIComponent(sorgu)}`;
  }

  function haritaBaslat() {
    const container = el("harita");
    if (!container || typeof L === "undefined") return;

    harita = L.map("harita", { scrollWheelZoom: false }).setView([40.1836, 29.0609], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(harita);

    katmanGrubu = L.layerGroup().addTo(harita);
  }

  function haritaGuncelle(gunler, filtre) {
    if (!harita || !katmanGrubu) return;
    katmanGrubu.clearLayers();
    markerMap.clear();

    const renkler = ["#0f5f37", "#2563eb", "#d97706", "#dc2626", "#7c3aed", "#059669", "#db2777"];
    const tumNoktalar = [];
    const t = METINLER[aktifDil];

    const basMekan = filtre ? mekanBul(filtre.baslangicNoktasi, "bas") : null;
    if (basMekan) {
      const basIcon = L.divIcon({
        className: "bas-pin-wrapper",
        html: `<div style="background:#111827;color:#fff;border:2px solid #fff;border-radius:999px;padding:3px 8px;font-weight:800;font-size:11px;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,0.35);">📍 ${aktifDil === "tr" ? "Başlangıç" : "Start"}</div>`,
        iconSize: [70, 24],
        iconAnchor: [35, 12]
      });
      L.marker([basMekan.lat, basMekan.lng], { icon: basIcon })
        .bindPopup(`<strong>${basMekan.ad[aktifDil]}</strong>`)
        .addTo(katmanGrubu);
      tumNoktalar.push([basMekan.lat, basMekan.lng]);
    }

    gunler.forEach((g, idx) => {
      const renk = renkler[idx % renkler.length];
      const coords = g.duraklar.map((d) => [d.lat, d.lng]);
      tumNoktalar.push(...coords);

      if (basMekan && idx === 0 && coords.length > 0) {
        L.polyline([[basMekan.lat, basMekan.lng], coords[0]], {
          color: "#111827",
          weight: 3,
          opacity: 0.7,
          dashArray: "5 7"
        }).addTo(katmanGrubu);
      }

      if (coords.length > 1) {
        L.polyline(coords, {
          color: renk,
          weight: 4,
          opacity: 0.85,
          dashArray: "8 8"
        }).addTo(katmanGrubu);
      }

      g.duraklar.forEach((d, sIdx) => {
        const numara = sIdx + 1;
        const pinIcon = L.divIcon({
          className: "rota-pin-wrapper",
          html: `<div style="background:${renk};color:#fff;border:2.5px solid #fff;border-radius:50%;width:30px;height:30px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;box-shadow:0 4px 12px rgba(0,0,0,0.3);">${numara}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          popupAnchor: [0, -16]
        });

        const ucretMetin = d.ucretTl === 0 ? (aktifDil === "tr" ? "Ücretsiz" : "Free") : `${d.ucretTl} ${t.tlBirim}`;
        const popupHtml = `
          <div class="harita-popup">
            <div class="popup-baslik" style="font-weight:800;color:#0b4628;font-size:0.94rem;margin-bottom:4px;">${g.gun}. Gün · ${numara}. ${d.ad[aktifDil]}</div>
            <p class="popup-aciklama" style="font-size:0.82rem;color:#1b2a22;margin:0 0 6px;">${d.aciklama[aktifDil]}</p>
            <div class="popup-meta" style="font-size:0.78rem;color:#55665d;font-weight:600;margin-bottom:8px;">${d.varis}–${d.cikis} · ${ucretMetin}</div>
            <div class="popup-linkler" style="display:flex;gap:8px;flex-wrap:wrap;">
              <a href="${googleMapsLinki(d)}" target="_blank" rel="noopener noreferrer" style="font-size:0.76rem;font-weight:700;color:#fff;background:#0f5f37;padding:4px 9px;border-radius:6px;text-decoration:none;">${t.yolTarifi}</a>
              <a href="${googleBilgiLinki(d)}" target="_blank" rel="noopener noreferrer" style="font-size:0.76rem;font-weight:700;color:#fff;background:#2563eb;padding:4px 9px;border-radius:6px;text-decoration:none;">${t.googleBilgi}</a>
            </div>
          </div>
        `;

        const marker = L.marker([d.lat, d.lng], { icon: pinIcon }).addTo(katmanGrubu);
        marker.bindPopup(popupHtml, { maxWidth: 260 });
        markerMap.set(`${g.gun}-${d.id}`, marker);
      });
    });

    if (tumNoktalar.length > 0) {
      harita.fitBounds(tumNoktalar, { padding: [40, 40] });
    }
  }

  function duragaOdaklan(gun, id, lat, lng) {
    if (!harita) return;
    el("harita")?.scrollIntoView({ behavior: "smooth", block: "center" });
    harita.flyTo([lat, lng], 15, { duration: 0.9 });
    const marker = markerMap.get(`${gun}-${id}`);
    if (marker) {
      setTimeout(() => marker.openPopup(), 550);
    }
  }

  function kpiGuncelle(gunler, filtre) {
    const t = METINLER[aktifDil];
    const tumDuraklar = gunler.flatMap((g) => g.duraklar);
    const toplamSaat = tumDuraklar.reduce((acc, d) => acc + d.sureSaat, 0);
    const mekanUcret = tumDuraklar.reduce((acc, d) => acc + d.ucretTl, 0);
    const gunSayisi = Math.max(1, gunler.length);

    let yemekMola = 0;
    let ulasimUcret = 0;

    if (filtre.butce !== "ucretsiz") {
      yemekMola = filtre.butce === "az" ? 350 * gunSayisi : filtre.butce === "orta" ? 950 * gunSayisi : 1500 * gunSayisi;
      ulasimUcret = filtre.mesafe === "az" ? 0 : filtre.mesafe === "arac" ? 450 * gunSayisi : 120 * gunSayisi;
    }

    const genelToplam = mekanUcret + yemekMola + ulasimUcret;

    if (el("kpi-durak")) el("kpi-durak").textContent = `${tumDuraklar.length} ${t.durakBirim}`;
    if (el("kpi-sure")) el("kpi-sure").textContent = `${toplamSaat.toFixed(1)} ${t.saatBirim}`;
    if (el("kpi-butce")) {
      if (filtre.butce === "ucretsiz") {
        el("kpi-butce").textContent = `0 ${t.tlBirim}`;
      } else {
        const kirilim = aktifDil === "tr"
          ? `Mekân ${mekanUcret} + Yemek ${yemekMola} + Ulaşım ${ulasimUcret}`
          : `Entry ${mekanUcret} + Food ${yemekMola} + Transit ${ulasimUcret}`;
        el("kpi-butce").innerHTML = `${genelToplam} ${t.tlBirim}<div style="font-size:0.72rem;font-weight:500;color:#55665d;margin-top:2px;">${kirilim}</div>`;
      }
    }
    if (el("kpi-ulasim")) el("kpi-ulasim").textContent = t.ulasimEtiket[filtre.mesafe] || filtre.mesafe;
  }

  function rotaListesiCiz(gunler, filtre) {
    const kapsayici = el("rota-listesi");
    if (!kapsayici) return;

    const t = METINLER[aktifDil];
    const tumDuraklar = gunler.flatMap((g) => g.duraklar);
    if (tumDuraklar.length === 0) {
      kapsayici.innerHTML = `<p class="bos-rota">${t.bosSonuc}</p>`;
      return;
    }

    const basMekan = filtre ? mekanBul(filtre.baslangicNoktasi, "bas") : null;
    const okStil = "border:1px solid #cbd5e1;background:#fff;color:#0b4628;border-radius:6px;padding:1px 6px;font-size:0.76rem;font-weight:700;cursor:pointer;margin-left:4px;";

    kapsayici.innerHTML = gunler
      .map((g) => {
        const parcalar = [];

        // Kullanıcı özel bir başlangıç noktası / GPS seçtiyse ilk durağa yönlendirme bloğu ekle
        if (basMekan && g.gun === 1 && g.duraklar.length > 0) {
          const ilk = g.duraklar[0];
          const km = mesafeKm(basMekan, ilk);
          const yurunur = km < 1.6;
          const mod = yurunur ? "walking" : "transit";
          const ikon = yurunur ? "🚶" : "🚌";
          const dk = yurunur ? Math.max(5, Math.round(km * 13)) : Math.max(10, Math.round(km * 4 + 8));
          const detayId = `ulasim-baslangic`;

          parcalar.push(`
            <div class="ulasim-baglanti" style="display:flex;flex-direction:column;align-items:center;margin:2px 0 8px;">
              <button type="button" class="ulasim-btn" data-hedef="${detayId}" style="background:#111827;border:1px solid #111827;color:#fff;border-radius:999px;padding:6px 14px;font-size:0.82rem;font-weight:700;cursor:pointer;">
                📍 ${basMekan.ad[aktifDil]} → 1. ${ilk.ad[aktifDil]} (${ikon} ~${km.toFixed(1)} km, ${dk} dk) ▾
              </button>
              <div class="ulasim-detay" id="${detayId}" style="display:none;width:100%;margin-top:6px;padding:10px 12px;background:#f8fafc;border:1px solid #cbd5e1;border-left:3px solid #111827;border-radius:10px;font-size:0.83rem;color:#1e293b;line-height:1.5;">
                <strong>${basMekan.ad[aktifDil]} → ${ilk.ad[aktifDil]}</strong><br>
                <span>${yurunur ? (aktifDil === "tr" ? `Bulunduğunuz konumdan yürüyerek ~${dk} dk.` : `~${dk} min walk from your starting point.`) : (aktifDil === "tr" ? "Güncel otobüs/metro hattı ve canlı saatler için aşağıdaki Google Maps yol tarifini açabilirsiniz." : "Open Google Maps below for live transit lines and schedules.")}</span><br>
                <a href="${ikiDurakGoogleMaps(basMekan, ilk, mod)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;color:#0f5f37;font-weight:700;text-decoration:underline;">${aktifDil === "tr" ? "Bulunduğum Konumdan Yol Tarifini Başlat ↗" : "Start Directions from My Location ↗"}</a>
              </div>
            </div>
          `);
        }

        g.duraklar.forEach((d, i) => {
          const rozetSinif = d.acikDurum ? "durum-acik" : "durum-kapali";
          const rozetMetin = d.acikDurum ? t.acik : t.kapali;
          const yukariStil = i === 0 ? `disabled style="opacity:0.4;cursor:default;${okStil}"` : `style="${okStil}"`;
          const asagiStil = i === g.duraklar.length - 1 ? `disabled style="opacity:0.4;cursor:default;${okStil}"` : `style="${okStil}"`;

          parcalar.push(`
            <article class="rota-kart" data-gun="${g.gun}" data-id="${d.id}" data-lat="${d.lat}" data-lng="${d.lng}">
              <div class="rota-ust" style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
                <strong>${i + 1}. ${d.ad[aktifDil]}</strong>
                <span class="durum-rozet ${rozetSinif}">${rozetMetin}</span>
                <button type="button" class="btn-sirala" data-gun="${g.gun}" data-idx="${i}" data-yon="-1" title="${t.yukari}" ${yukariStil}>↑</button>
                <button type="button" class="btn-sirala" data-gun="${g.gun}" data-idx="${i}" data-yon="1" title="${t.asagi}" ${asagiStil}>↓</button>
                <button type="button" class="btn-cikar" data-id="${d.id}">${t.cikar}</button>
              </div>
              <p class="rota-aciklama">${d.aciklama[aktifDil]}</p>
              <div class="rota-meta">
                <span>${d.varis}–${d.cikis} (${d.acilis}–${d.kapanis})</span>
                <span>${d.ucretTl === 0 ? (aktifDil === "tr" ? "Ücretsiz" : "Free") : `${d.ucretTl} ${t.tlBirim}`}</span>
                <a href="${googleMapsLinki(d)}" target="_blank" rel="noopener noreferrer">${t.yolTarifi}</a>
                <a href="${googleBilgiLinki(d)}" target="_blank" rel="noopener noreferrer">${t.googleBilgi}</a>
              </div>
            </article>
          `);

          if (i < g.duraklar.length - 1) {
            const sonraki = g.duraklar[i + 1];
            const km = mesafeKm(d, sonraki);
            const yurunur = km < 1.6;
            const mod = yurunur ? "walking" : "transit";
            const ikon = yurunur ? "🚶" : "🚌";
            const tahminiDk = yurunur ? Math.max(5, Math.round(km * 13)) : Math.max(10, Math.round(km * 4 + 8));
            const detayId = `ulasim-${g.gun}-${i}`;
            const tipMetin = yurunur
              ? (aktifDil === "tr" ? `Yürüyüş (~${km.toFixed(1)} km, ${tahminiDk} dk)` : `Walk (~${km.toFixed(1)} km, ${tahminiDk} min)`)
              : (aktifDil === "tr" ? `Toplu Taşıma (~${km.toFixed(1)} km, ${tahminiDk} dk)` : `Transit (~${km.toFixed(1)} km, ${tahminiDk} min)`);

            const binisDurak = d.merkezDurak || d.mahalle;
            const inisDurak = sonraki.merkezDurak || sonraki.mahalle;
            const hatlar = (sonraki.hatlar && sonraki.hatlar.length > 0) ? sonraki.hatlar.join(", ") : "Google Maps / BURULAŞ";
            const aktarma = sonraki.aktarmaNotu || "";

            const detayIcerik = yurunur
              ? (aktifDil === "tr"
                  ? `<strong>${d.ad.tr} → ${sonraki.ad.tr}</strong><br>Doğrudan yürüme mesafesindedir (~${tahminiDk} dk).`
                  : `<strong>${d.ad.en} → ${sonraki.ad.en}</strong><br>Direct walking distance (~${tahminiDk} min).`)
              : (aktifDil === "tr"
                  ? `<strong>${d.ad.tr} → ${sonraki.ad.tr}</strong><br>
                     <span><b>Biniş Durağı:</b> ${binisDurak}</span><br>
                     <span><b>Hat / Raylı Sistem:</b> ${hatlar}</span><br>
                     <span><b>İniş Durağı:</b> ${inisDurak}</span><br>
                     <span><b>Not:</b> ${aktarma}</span>`
                  : `<strong>${d.ad.en} → ${sonraki.ad.en}</strong><br>
                     <span><b>Board at:</b> ${binisDurak}</span><br>
                     <span><b>Line / Rail:</b> ${hatlar}</span><br>
                     <span><b>Get off at:</b> ${inisDurak}</span><br>
                     <span><b>Note:</b> ${aktarma}</span>`);

            parcalar.push(`
              <div class="ulasim-baglanti" style="display:flex;flex-direction:column;align-items:center;margin:-4px 0 8px;">
                <button type="button" class="ulasim-btn" data-hedef="${detayId}" style="background:#f0f9f4;border:1px dashed #146c43;color:#0b4628;border-radius:999px;padding:6px 14px;font-size:0.82rem;font-weight:700;cursor:pointer;">
                  ${ikon} ${tipMetin} · ${aktifDil === "tr" ? "Detay" : "Details"} ▾
                </button>
                <div class="ulasim-detay" id="${detayId}" style="display:none;width:100%;margin-top:6px;padding:10px 12px;background:#f8fafc;border:1px solid #cbd5e1;border-left:3px solid #146c43;border-radius:10px;font-size:0.83rem;color:#1e293b;line-height:1.5;">
                  ${detayIcerik}<br>
                  <a href="${ikiDurakGoogleMaps(d, sonraki, mod)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;color:#0f5f37;font-weight:700;text-decoration:underline;">${aktifDil === "tr" ? "Google Maps'te Bu Geçişi Gör ↗" : "Open This Leg on Google Maps ↗"}</a>
                </div>
              </div>
            `);
          }
        });

        return `
          <section class="gun-blok">
            <h3 class="gun-baslik">${t.gunEtiket(g.gun)} · ${g.toplamSaat.toFixed(1)} ${t.saatBirim}</h3>
            <div class="gun-kartlar">${parcalar.join("")}</div>
          </section>
        `;
      })
      .join("");

    kapsayici.querySelectorAll(".ulasim-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const hedef = el(btn.dataset.hedef);
        if (!hedef) return;
        hedef.style.display = hedef.style.display === "block" ? "none" : "block";
      });
    });

    kapsayici.querySelectorAll(".btn-sirala").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const gunNo = Number(btn.dataset.gun);
        const idx = Number(btn.dataset.idx);
        const yon = Number(btn.dataset.yon);
        durakYerDegistir(gunNo, idx, yon);
      });
    });

    kapsayici.querySelectorAll(".btn-cikar").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        if (id) {
          cikarilanIds.add(id);
          rotaCalistir();
        }
      });
    });

    kapsayici.querySelectorAll(".rota-kart").forEach((kart) => {
      kart.addEventListener("click", (e) => {
        if (e.target.closest("a") || e.target.closest("button")) return;
        const gun = Number(kart.dataset.gun);
        const id = kart.dataset.id;
        const lat = Number(kart.dataset.lat);
        const lng = Number(kart.dataset.lng);
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          duragaOdaklan(gun, id, lat, lng);
        }
      });
    });
  }

  function filtreOku() {
    const bugunISO = new Date().toISOString().slice(0, 10);
    return {
      baslangicNoktasi: el("baslangic-noktasi")?.value || "__auto__",
      bitisNoktasi: el("bitis-noktasi")?.value || "__auto__",
      sure: el("sure")?.value || "tam",
      gunSayisi: Number(el("gun-sayisi")?.value || 1),
      butce: el("butce")?.value || "orta",
      ilgi: el("ilgi")?.value || "hepsi",
      mesafe: el("mesafe")?.value || "az",
      baslangicSaati: el("baslangic-saati")?.value || "09:00",
      baslangicTarihi: el("baslangic-tarihi")?.value || bugunISO
    };
  }

  function rotaCalistir() {
    const filtre = filtreOku();
    sonRota = rotaOlustur(filtre);
    kpiGuncelle(sonRota, filtre);
    rotaListesiCiz(sonRota, filtre);
    haritaGuncelle(sonRota, filtre);
  }

  function rotaMetniOlustur() {
    const t = METINLER[aktifDil];
    const satirlar = [t.paylasBaslik];
    sonRota.forEach((g) => {
      satirlar.push(`\n${t.gunEtiket(g.gun)}:`);
      g.duraklar.forEach((d, idx) => {
        satirlar.push(`${idx + 1}. ${d.ad[aktifDil]} (${d.varis}-${d.cikis}) - ${googleMapsLinki(d)}`);
      });
    });
    return satirlar.join("\n");
  }

  function mesajEkle(kim, metin) {
    const alan = el("mesaj-alani");
    if (!alan) return null;
    const satir = document.createElement("div");
    satir.className = kim === "kullanici" ? "mesaj kullanici" : "mesaj bot";
    satir.textContent = metin;
    alan.appendChild(satir);
    alan.scrollTop = alan.scrollHeight;
    return satir;
  }

  function formatliMesajBas(hedefEl, hamMetin) {
    if (!hedefEl) return;
    const guvenli = String(hamMetin)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
    hedefEl.innerHTML = guvenli;
  }

  function nazliYanitUret(soru) {
    const q = soru.toLowerCase();
    if (q.includes("ulu cami") || q.includes("grand mosque")) {
      return aktifDil === "tr"
        ? "Ulu Cami 05:00–22:00 arası açık ve ücretsizdir; sabah erken saatte Koza Han ile birleştirebilirsin."
        : "Grand Mosque is open 05:00–22:00 and free; pairs well with Koza Han in the morning.";
    }
    if (q.includes("cumalıkızık") || q.includes("cumalikizik")) {
      return aktifDil === "tr"
        ? "Cumalıkızık için 08:30–11:00 arası kahvaltı en ideal zamandır. BursaRay ile Cumalıkızık-Değirmenönü istasyonuna gidip aktarma yapabilirsin."
        : "Cumalıkızık is best visited between 08:30–11:00. Take BursaRay to Cumalıkızık-Değirmenönü and transfer.";
    }
    if (q.includes("teleferik") || q.includes("cable car") || q.includes("uludağ")) {
      return aktifDil === "tr"
        ? "Bursa Teleferik genelde 08:30–19:30 çalışır; güncel ulaşım için rota üzerindeki Google Maps bağlantısını kullanabilirsin."
        : "Bursa Cable Car usually runs 08:30–19:30; use the Google Maps link on the route for live transit options.";
    }
    return METINLER[aktifDil].nazliVarsayilan;
  }

  async function nazliSoruSor(soru) {
    mesajEkle("kullanici", soru);
    const yukleniyorEl = mesajEkle("bot", METINLER[aktifDil].dusunuyor);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: aktifDil === "en" ? `(Reply in English) ${soru}` : soru
        })
      });
      if (!response.ok) throw new Error("API yanıtı başarısız");
      const data = await response.json();
      formatliMesajBas(yukleniyorEl, data?.reply || nazliYanitUret(soru));
    } catch {
      formatliMesajBas(yukleniyorEl, nazliYanitUret(soru));
    }

    const alan = el("mesaj-alani");
    if (alan) alan.scrollTop = alan.scrollHeight;
  }

  const SABIT_CEVIRI = {
    tr: {
      "baslik": "Bursa Turizm Ofisi",
      "alt-baslik": "Akıllı Gezi Rotası Asistanı",
      "hero-rozet": "Yeşil Bursa · Kişisel Rehber",
      "hero-baslik": "Bursa'da vaktini en güzel rotayla değerlendir",
      "hero-aciklama": "Süreni, bütçeni, istersen başlangıç ve bitiş noktanı seç; açılış saatlerine ve mesafeye göre sana özel rota oluşturalım.",
      "tercih-baslik": "Gezini Kişiselleştir",
      "lbl-baslangic": "Başlangıç Noktası (İsteğe Bağlı)",
      "lbl-bitis": "Bitiş Noktası (İsteğe Bağlı)",
      "lbl-sure": "Süre",
      "opt-sure-1": "2–3 Saat",
      "opt-sure-2": "Yarım Gün (4–5 Saat)",
      "opt-sure-3": "Tam Gün (7–8 Saat)",
      "opt-sure-4": "Çok Günlü (Özel Gün)",
      "lbl-gun": "Kaç Gün? (1–7)",
      "lbl-butce": "Bütçe",
      "lbl-ilgi": "İlgi Alanı",
      "opt-ilgi-0": "Karışık (Hepsi)",
      "opt-ilgi-1": "Tarih & Kültür",
      "opt-ilgi-2": "Doğa & Manzara",
      "opt-ilgi-3": "Alışveriş & Yemek",
      "lbl-mesafe": "Ulaşım & Mesafe",
      "opt-mesafe-1": "Yürüme (Merkez)",
      "opt-mesafe-2": "Orta (max 5 km)",
      "opt-mesafe-3": "Toplu Taşıma (Otobüs/Metro)",
      "opt-mesafe-4": "Özel Araç (Uzak Yerler Dahil)",
      "lbl-saat": "Başlangıç Saati",
      "btn-rota": "Rota Öner",
      "kpi-lbl-durak": "Toplam Durak",
      "kpi-lbl-sure": "Tahmini Süre",
      "kpi-lbl-butce": "Tahmini Bütçe",
      "kpi-lbl-ulasim": "Ulaşım Tipi",
      "harita-baslik": "Canlı Rota Haritası",
      "harita-not": "Numaralı pinlere veya üstteki duraklara tıklayarak detay görebilirsin",
      "sohbet-baslik": "Danışmana Sor",
      "btn-gonder": "Gönder",
      "rota-baslik": "Önerilen Bursa Rotası",
      "btn-kopyala": "Kopyala",
      "btn-paylas": "Paylaş",
      "footer-yazi": "© 2026 Bursa Turizm Ofisi · Azranur Uysalol & Elif Berra Öz"
    },
    en: {
      "baslik": "Bursa Tourism Office",
      "alt-baslik": "Smart Travel Route Assistant",
      "hero-rozet": "Green Bursa · Personal Guide",
      "hero-baslik": "Make the most of your time in Bursa with the best route",
      "hero-aciklama": "Choose your duration, budget, and optional start/end points; we'll build a custom route based on opening hours and distance.",
      "tercih-baslik": "Personalize Your Trip",
      "lbl-baslangic": "Start Point (Optional)",
      "lbl-bitis": "End Point (Optional)",
      "lbl-sure": "Duration",
      "opt-sure-1": "2–3 Hours",
      "opt-sure-2": "Half Day (4–5 Hours)",
      "opt-sure-3": "Full Day (7–8 Hours)",
      "opt-sure-4": "Multi-Day (Custom Days)",
      "lbl-gun": "How Many Days? (1–7)",
      "lbl-butce": "Budget",
      "lbl-ilgi": "Interest",
      "opt-ilgi-0": "Mixed (All)",
      "opt-ilgi-1": "History & Culture",
      "opt-ilgi-2": "Nature & Views",
      "opt-ilgi-3": "Shopping & Food",
      "lbl-mesafe": "Transport & Distance",
      "opt-mesafe-1": "Walking (Center)",
      "opt-mesafe-2": "Medium (max 5 km)",
      "opt-mesafe-3": "Public Transit (Bus/Metro)",
      "opt-mesafe-4": "Private Car (Includes Far Stops)",
      "lbl-saat": "Start Time",
      "btn-rota": "Suggest Route",
      "kpi-lbl-durak": "Total Stops",
      "kpi-lbl-sure": "Estimated Time",
      "kpi-lbl-butce": "Estimated Budget",
      "kpi-lbl-ulasim": "Transport Type",
      "harita-baslik": "Live Route Map",
      "harita-not": "Click numbered pins or stops above for details",
      "sohbet-baslik": "Ask the Assistant",
      "btn-gonder": "Send",
      "rota-baslik": "Recommended Bursa Route",
      "btn-kopyala": "Copy",
      "btn-paylas": "Share",
      "footer-yazi": "© 2026 Bursa Tourism Office · Azranur Uysalol & Elif Berra Öz"
    }
  };

  function dilAyarla(dil) {
    aktifDil = dil === "en" ? "en" : "tr";
    document.documentElement.lang = aktifDil;

    el("btn-tr")?.classList.toggle("aktif", aktifDil === "tr");
    el("btn-en")?.classList.toggle("aktif", aktifDil === "en");

    const sozluk = SABIT_CEVIRI[aktifDil];
    Object.entries(sozluk).forEach(([id, metin]) => {
      const hedef = el(id);
      if (hedef) hedef.textContent = metin;
    });

    baslangicBitisDoldur();

    const girdi = el("mesaj-girdi");
    if (girdi) {
      girdi.placeholder =
        aktifDil === "en"
          ? "e.g. I have 3 hours, where should I go?"
          : "Örn: 3 saatim var, nereleri gezeyim?";
    }

    if (el("bot-hosgeldin")) {
      el("bot-hosgeldin").textContent = METINLER[aktifDil].hosgeldin;
    }

    document.querySelectorAll("#hizli-cipler .cip-btn").forEach((btn) => {
      const metin = aktifDil === "en" ? btn.dataset.soruEn : btn.dataset.soruTr;
      if (metin) btn.textContent = metin;
    });

    const butceSelect = el("butce");
    if (butceSelect) {
      const onceki = butceSelect.value || "orta";
      const secenekler = aktifDil === "en"
        ? [
            ["ucretsiz", "Free Only (0 TRY)"],
            ["az", "Low (500–1000 TRY)"],
            ["orta", "Medium (2000–3000 TRY)"],
            ["yuksek", "High (3000+ TRY)"],
            ["serbest", "Unlimited (Flexible)"]
          ]
        : [
            ["ucretsiz", "Sadece Ücretsiz (0 TL)"],
            ["az", "Az (500–1000 TL)"],
            ["orta", "Orta (2000–3000 TL)"],
            ["yuksek", "Yüksek (3000+ TL)"],
            ["serbest", "Sınırsız (Fark Etmez)"]
          ];

      butceSelect.innerHTML = secenekler
        .map(([value, label]) => `<option value="${value}">${label}</option>`)
        .join("");
      butceSelect.value = secenekler.some(([value]) => value === onceki) ? onceki : "orta";
    }

    rotaCalistir();
  }

  function olaylariBagla() {
    el("btn-tr")?.addEventListener("click", () => dilAyarla("tr"));
    el("btn-en")?.addEventListener("click", () => dilAyarla("en"));
    el("btn-gps-bas")?.addEventListener("click", () => gpsKonumAl("bas"));
    el("btn-gps-bit")?.addEventListener("click", () => gpsKonumAl("bit"));
    el("btn-rota")?.addEventListener("click", () => {
      cikarilanIds.clear();
      rotaCalistir();
      el("rota-baslik")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    ["baslangic-noktasi", "bitis-noktasi", "sure", "gun-sayisi", "butce", "ilgi", "mesafe", "baslangic-saati"].forEach((id) => {
      el(id)?.addEventListener("change", () => {
        cikarilanIds.clear();
        rotaCalistir();
      });
    });

    document.querySelectorAll("#hizli-cipler .cip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const soru = aktifDil === "en" ? btn.dataset.soruEn : btn.dataset.soruTr;
        if (soru) nazliSoruSor(soru);
      });
    });

    el("mesaj-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const girdi = el("mesaj-girdi");
      const soru = girdi?.value.trim();
      if (!soru) return;
      girdi.value = "";
      nazliSoruSor(soru);
    });

    el("btn-kopyala")?.addEventListener("click", async () => {
      const metin = rotaMetniOlustur();
      try {
        await navigator.clipboard.writeText(metin);
        mesajEkle("bot", METINLER[aktifDil].kopyalandi);
      } catch {
        mesajEkle("bot", metin);
      }
    });

    el("btn-paylas")?.addEventListener("click", () => {
      const url = `https://wa.me/?text=${encodeURIComponent(rotaMetniOlustur())}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    haritaBaslat();
    olaylariBagla();
    dilAyarla("tr");
  });
})();
