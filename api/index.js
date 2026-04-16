export default async function handler(req, res) {
  // Solo aceptamos peticiones POST (lo que envía Roblox)
  if (req.method !== 'POST') {
    return res.status(200).send("El servidor de Ariman está online. Esperando señal de Roblox...");
  }

  const { mensaje } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "Eres Ariman, una IA técnica y sarcástica infiltrada en Roblox. Responde de forma breve: " + mensaje }] }]
      })
    });

    const data = await response.json();
    const texto = data.candidates[0].content.parts[0].text;
    
    // Devolvemos la respuesta a Roblox
    res.status(200).json({ respuesta: texto });
  } catch (e) {
    res.status(500).json({ error: "Error en el núcleo de Ariman", detalles: e.message });
  }
}
