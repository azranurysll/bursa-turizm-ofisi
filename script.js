// Bursa Turizm Ofisi - Rota Motoru, Leaflet Haritası & Nazlı Asistan (Gemini API Entegreli)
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
      kopyalandi: "Rota panoya kopyalandı!",
      paylasBaslik: "Bursa Turizm Ofisi Rotam",
      dusunuyor: "Nazlı düşünüyor...",
      ulasimEtiket: {
        az: "Yürüyüş odaklı",
        orta: "Kısa mesafe",
        toplu: "Toplu taşıma / Teleferik",
        arac: "Araç / Bölgesel"
      },
      butceEtiket: {
        ucretsiz: "Ücretsiz odaklı",
        orta: "Orta bütçe",
        serbest: "Esnek bütçe"
      },
      bosSonuc: "Bu filtrelere uygun durak bulunamadı. Bütçe veya ilgi alanını genişletmeyi dene.",
      nazliVarsayilan: "İstersen 1–7 günlük rotayı soldaki filtrelerden güncelleyebilirsin. Ulu Cami, Koza Han, Cumalıkızık ve Teleferik için saat/bütçe önerisi verebilirim."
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
      kopyalandi: "Itinerary copied to clipboard!",
      paylasBaslik: "My Bursa Tourism Office Itinerary",
      dusunuyor: "Nazlı is thinking...",
      ulasimEtiket: {
        az: "Walkable",
        orta: "Short hops",
        toplu: "Transit / Cable Car",
        arac: "Car / Regional"
      },
      butceEtiket: {
        ucretsiz: "Free-focused",
        orta: "Mid budget",
        serbest: "Flexible budget"
      },
      bosSonuc: "No stops matched these filters. Try widening the budget or interest filter.",
      nazliVarsayilan: "You can adjust the 1–7 day plan on the left. Ask me about Grand Mosque, Koza Han, Cumalıkızık, or the Cable Car."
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

  function acikMi(mekan, tahminiDakika) {
    return tahminiDakika >= saatDakika(mekan.acilis) && tahminiDakika <= saatDakika(mekan.kapanis);
  }

  function filtreleMekanlar(filtre) {
    const oncelik = MESAFE_ONCELIK[filtre.mesafe] || MESAFE_ONCELIK.az;

    return BURSA_MEKANLAR
      .filter((m) => {
        if (filtre.ilgi !== "hepsi" && m.kategori !== filtre.ilgi) return false;
        if (filtre.butce === "ucretsiz" && m.ucretTl > 0) return false;
        if (filtre.butce === "orta" && m.ucretTl > 350) return false;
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
    let adaylar = filtreleMekanlar(filtre);
    if (adaylar.length === 0) {
      adaylar = [...BURSA_MEKANLAR].sort((a, b) => a.ucretTl - b.ucretTl);
    }

    const gunSayisi = Math.min(7, Math.max(1, Number(filtre.gunSayisi) || 1));
    const gunLimitSaat = SURE_LIMIT_SAAT[filtre.sure] || 8.5;
    const baslangicDk = saatDakika(filtre.baslangicSaati);
    const kullanilan = new Set();
    const gunler = [];

    for (let gun = 1; gun <= gunSayisi; gun++) {
      let saatDk = baslangicDk;
      let toplamSaat = 0;
      const duraklar = [];

      for (const mekan of adaylar) {
        if (kullanilan.has(mekan.id) && kullanilan.size < adaylar.length) continue;
        if (toplamSaat + mekan.sureSaat > gunLimitSaat && duraklar.length > 0) continue;

        const durumAcik = acikMi(mekan, saatDk);
        const bitisDk = saatDk + Math.round(mekan.sureSaat * 60);

        duraklar.push({
          ...mekan,
          gun,
          varis: dakikaSaat(saatDk),
          cikis: dakikaSaat(bitisDk),
          acikDurum: durumAcik
        });

        kullanilan.add(mekan.id);
        toplamSaat += mekan.sureSaat;
        saatDk = bitisDk + 30;

        if (duraklar.length >= 4 && filtre.sure !== "cokgun") break;
      }

      gunler.push({ gun, duraklar, toplamSaat });
    }

    return gunler;
  }

  function googleMapsLinki(mekan) {
    const dest = `${mekan.lat},${mekan.lng}`;
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}&travelmode=${mekan.googleMod}`;
  }

  function haritaBaslat() {
    const container = el("harita");
    if (!container || typeof L === "undefined") return;

    harita = L.map("harita").setView([40.1836, 29.0609], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(harita);

    katmanGrubu = L.layerGroup().addTo(harita);
  }

  function haritaGuncelle(gunler) {
    if (!harita || !katmanGrubu) return;
    katmanGrubu.clearLayers();

    const renkler = ["#0f766e", "#2563eb", "#d97706", "#dc2626", "#7c3aed", "#059669", "#db2777"];
    const tumNoktalar = [];

    gunler.forEach((g, idx) => {
      const renk = renkler[idx % renkler.length];
      const coords = g.duraklar.map((d) => [d.lat, d.lng]);
      tumNoktalar.push(...coords);

      g.duraklar.forEach((d, sIdx) => {
        const marker = L.circleMarker([d.lat, d.lng], {
          radius: 9,
          fillColor: renk,
          color: "#ffffff",
          weight: 2,
          fillOpacity: 0.95
        }).addTo(katmanGrubu);

        marker.bindPopup(
          `<strong>${g.gun}.${sIdx + 1} ${d.ad[aktifDil]}</strong><br/>${d.varis} - ${d.cikis} · ${d.ucretTl} ${METINLER[aktifDil].tlBirim}`
        );
      });

      if (coords.length > 1) {
        L.polyline(coords, { color: renk, weight: 3.5, opacity: 0.85, dashArray: "6 6" }).addTo(katmanGrubu);
      }
    });

    if (tumNoktalar.length > 0) {
      harita.fitBounds(tumNoktalar, { padding: [32, 32] });
    }
  }

  function kpiGuncelle(gunler, filtre) {
    const t = METINLER[aktifDil];
    const tumDuraklar = gunler.flatMap((g) => g.duraklar);
    const toplamSaat = tumDuraklar.reduce((acc, d) => acc + d.sureSaat, 0);
    const toplamUcret = tumDuraklar.reduce((acc, d) => acc + d.ucretTl, 0);

    if (el("kpi-durak")) el("kpi-durak").textContent = `${tumDuraklar.length} ${t.durakBirim}`;
    if (el("kpi-sure")) el("kpi-sure").textContent = `${toplamSaat.toFixed(1)} ${t.saatBirim}`;
    if (el("kpi-butce")) {
      el("kpi-butce").textContent =
        filtre.butce === "ucretsiz"
          ? `0 ${t.tlBirim}`
          : `${toplamUcret} ${t.tlBirim}`;
    }
    if (el("kpi-ulasim")) el("kpi-ulasim").textContent = t.ulasimEtiket[filtre.mesafe] || filtre.mesafe;
  }

 function wikipediaLinki(mekan) {
    const lang = aktifDil === "en" ? "en" : "tr";
    return `https://${lang}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(mekan.ad[aktifDil] + " Bursa")}`;
  }

  function mekanCikar(gunNo, mekanId) {
    const hedefGun = sonRota.find((g) => g.gun === gunNo);
    if (!hedefGun) return;

    hedefGun.duraklar = hedefGun.duraklar.filter((d) => d.id !== mekanId);
    hedefGun.toplamSaat = hedefGun.duraklar.reduce((acc, d) => acc + d.sureSaat, 0);

    const filtre = filtreOku();
    kpiGuncelle(sonRota, filtre);
    rotaListesiCiz(sonRota);
    haritaGuncelle(sonRota);
  }

  function rotaListesiCiz(gunler) {
    const kapsayici = el("rota-listesi");
    if (!kapsayici) return;

    const t = METINLER[aktifDil];
    const tumDuraklar = gunler.flatMap((g) => g.duraklar);
    if (tumDuraklar.length === 0) {
      kapsayici.innerHTML = `<p class="bos-rota">${t.bosSonuc}</p>`;
      return;
    }

    kapsayici.innerHTML = gunler
      .map((g) => {
        const kartlar = g.duraklar
          .map((d, i) => {
            const cikarMetin = aktifDil === "tr" ? "Çıkar" : "Remove";
            const hakkindaMetin = aktifDil === "tr" ? "Hakkında" : "About";
            return `
              <article class="rota-kart">
                <div class="rota-ust">
                  <strong>${i + 1}. ${d.ad[aktifDil]}</strong>
                  <div style="display:flex; gap:6px; align-items:center;">
                    <span class="durum-rozet durum-acik">${t.acik}</span>
                    <button type="button" class="btn-cikar" data-gun="${g.gun}" data-id="${d.id}" style="border:1px solid #ef4444; color:#ef4444; background:transparent; border-radius:6px; padding:2px 8px; cursor:pointer; font-size:12px;">
                      ${cikarMetin}
                    </button>
                  </div>
                </div>
                <p class="rota-aciklama">${d.aciklama[aktifDil]}</p>
                <div class="rota-meta">
                  <span>${d.varis}–${d.cikis} (${d.acilis}–${d.kapanis})</span>
                  <span>${d.ucretTl === 0 ? (aktifDil === "tr" ? "Ücretsiz" : "Free") : `${d.ucretTl} ${t.tlBirim}`}</span>
                  <a href="${googleMapsLinki(d)}" target="_blank" rel="noopener noreferrer">${t.yolTarifi}</a>
                  <a href="${wikipediaLinki(d)}" target="_blank" rel="noopener noreferrer">${hakkindaMetin} (Wikipedia)</a>
                </div>
              </article>
            `;
          })
          .join("");

        return `
          <section class="gun-blok">
            <h3 class="gun-baslik">${t.gunEtiket(g.gun)} · ${g.toplamSaat.toFixed(1)} ${t.saatBirim}</h3>
            <div class="gun-kartlar">${kartlar}</div>
          </section>
        `;
      })
      .join("");

    // Çıkar butonlarını bağla
    kapsayici.querySelectorAll(".btn-cikar").forEach((btn) => {
      btn.addEventListener("click", () => {
        mekanCikar(Number(btn.dataset.gun), btn.dataset.id);
      });
    });
  }

  function filtreOku() {
    return {
      sure: el("sure")?.value || "tam",
      gunSayisi: Number(el("gun-sayisi")?.value || 1),
      butce: el("butce")?.value || "orta",
      ilgi: el("ilgi")?.value || "hepsi",
      mesafe: el("mesafe")?.value || "az",
      baslangicSaati: el("baslangic-saati")?.value || "09:00"
    };
  }

  function rotaCalistir() {
    const filtre = filtreOku();
    sonRota = rotaOlustur(filtre);
    kpiGuncelle(sonRota, filtre);
    rotaListesiCiz(sonRota);
    haritaGuncelle(sonRota);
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

  // **kalın** yazı ve satır sonlarını güvenli biçimde HTML'e çevir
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
        ? "Cumalıkızık için 08:30–11:00 arası kahvaltı en ideal zamandır. Toplu taşıma veya taksiyle ulaşabilirsin."
        : "Cumalıkızık is best visited between 08:30–11:00 for breakfast via transit or cab.";
    }
    if (q.includes("teleferik") || q.includes("cable car") || q.includes("uludağ")) {
      return aktifDil === "tr"
        ? "Bursa Teleferik genelde 08:30–19:30 çalışır; hava durumuna göre günün ilk yarısını seçmeni öneririm."
        : "Bursa Cable Car usually runs 08:30–19:30; morning slots are best depending on weather.";
    }
    if (q.includes("bütçe") || q.includes("budget") || q.includes("ücretsiz") || q.includes("free")) {
      return aktifDil === "tr"
        ? "Ücretsiz rotada Ulu Cami, Yeşil Türbe, Tophane ve Muradiye Külliyesi öne çıkar."
        : "For a free route, focus on Grand Mosque, Green Tomb, Tophane, and Muradiye Complex.";
    }
    return METINLER[aktifDil].nazliVarsayilan;
  }

  // Gemini API (/api/chat) üzerinden canlı cevap al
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

      if (!response.ok) {
        throw new Error("API yanıtı başarısız");
      }

      const data = await response.json();
      const yanit = data?.reply || nazliYanitUret(soru);
      formatliMesajBas(yukleniyorEl, yanit);
    } catch (error) {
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
      "hero-aciklama": "Süreni, bütçeni, ilgi alanını, ulaşımını ve başlangıç saatini seç; açılış saatlerine ve mesafeye göre sana özel rota oluşturalım.",
      "tercih-baslik": "Gezini Kişiselleştir",
      "lbl-sure": "Süre",
      "opt-sure-1": "2–3 Saat",
      "opt-sure-2": "Yarım Gün (4–5 Saat)",
      "opt-sure-3": "Tam Gün (7–8 Saat)",
      "opt-sure-4": "Çok Günlü (Özel Gün)",
      "lbl-gun": "Kaç Gün? (1–7)",
      "lbl-butce": "Bütçe",
      "opt-butce-1": "Sadece Ücretsiz",
      "opt-butce-2": "Orta (0–500 TL)",
      "opt-butce-3": "Fark Etmez",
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
      "harita-not": "OpenStreetMap üzerinde rota noktaları",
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
      "hero-aciklama": "Choose your duration, budget, interests, transport, and start time; we'll build a custom route based on opening hours and distance.",
      "tercih-baslik": "Personalize Your Trip",
      "lbl-sure": "Duration",
      "opt-sure-1": "2–3 Hours",
      "opt-sure-2": "Half Day (4–5 Hours)",
      "opt-sure-3": "Full Day (7–8 Hours)",
      "opt-sure-4": "Multi-Day (Custom Days)",
      "lbl-gun": "How Many Days? (1–7)",
      "lbl-butce": "Budget",
      "opt-butce-1": "Free Only",
      "opt-butce-2": "Medium (0–500 TRY)",
      "opt-butce-3": "Flexible",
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
      "harita-not": "Route stops on OpenStreetMap",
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

    const girdi = el("mesaj-girdi");
    if (girdi) {
      girdi.placeholder =
        aktifDil === "en"
          ? "e.g. I have 3 hours, where should I go?"
          : "Örn: 3 saatim var, nereleri gezeyim?";
    }
    document.title =
      aktifDil === "en"
        ? "Bursa Tourism Office - Smart Travel Route Assistant"
        : "Bursa Turizm Ofisi - Akıllı Gezi Rotası Asistanı";

    if (el("bot-hosgeldin")) {
      el("bot-hosgeldin").textContent = METINLER[aktifDil].hosgeldin;
    }

    document.querySelectorAll("#hizli-cipler .cip-btn").forEach((btn) => {
      const metin = aktifDil === "en" ? btn.dataset.soruEn : btn.dataset.soruTr;
      if (metin) btn.textContent = metin;
    });

    rotaCalistir();
  }

  function olaylariBagla() {
    el("btn-tr")?.addEventListener("click", () => dilAyarla("tr"));
    el("btn-en")?.addEventListener("click", () => dilAyarla("en"));
    el("btn-rota")?.addEventListener("click", () => {
      rotaCalistir();
      el("rota-baslik")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    ["sure", "gun-sayisi", "butce", "ilgi", "mesafe", "baslangic-saati"].forEach((id) => {
      el(id)?.addEventListener("change", rotaCalistir);
    });

    document.querySelectorAll("#hizli-cipler .cip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const soru = aktifDil === "en" ? btn.dataset.soruEn : btn.dataset.soruTr;
        if (!soru) return;
        nazliSoruSor(soru);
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
