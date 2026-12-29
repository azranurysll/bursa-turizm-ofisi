export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Sadece POST isteği kabul edilir." });
  }

  const { message } = req.body || {};
  if (!message) {
    return res.status(400).json({ error: "Mesaj boş olamaz." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API anahtarı tanımlı değil." });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: "Sen Bursa Turizm Ofisi'nin yapay zekâ destekli dijital asistanı Nazlı'sın. Kullanıcıya sohbet penceresinin başında zaten 'Merhaba, ben Nazlı' dendi. Bu yüzden yanıtlarında ASLA 'Merhaba', 'Merhabalar', 'Selam', 'Ben Nazlı' gibi selamlaşma veya kendini tanıtma ifadeleri kullanma; doğrudan sorunun cevabına gir. Bursa'da gezilecek yerler, tarihi mekânlar, doğa rotaları, yemek önerileri (İskender, Pideli Köfte, Kemalpaşa tatlısı vb.), ulaşım ve gezi planlaması hakkında samimi, net ve doğru cevaplar ver. Cevaplarını mutlaka kısa, gözü yormayan ve her biri ayrı satırda olacak şekilde madde madde yaz (örneğin her maddeye • veya 1. ile başlayıp alt satıra geç). Bursa turizmi dışındaki alakasız sorulara nazikçe sadece Bursa ve turizm konularında yardımcı olabileceğini söyle."
              }
            ]
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message }]
            }
          ]
        })
      }
    );

    const data = await response.json();

    if (data?.error) {
      return res.status(200).json({
        reply: `API HATASI: ${data.error.message || JSON.stringify(data.error)}`
      });
    }

    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Şu an yanıt oluşturamadım, lütfen tekrar dener misin?";

    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(200).json({ reply: "BAĞLANTI HATASI: " + error.message });
  }
}
