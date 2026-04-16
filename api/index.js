const { GoogleGenerativeAI } = require("@google-ai/generativelp");

module.exports = async (req, res) => {
  // Manejar solo peticiones POST
  if (req.method !== 'POST') {
    return res.status(200).send("Ariman Online. Esperando señal de Roblox...");
  }

  try {
    const { mensaje } = req.body;
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(mensaje || "Hola Ariman");
    const response = await result.response;
    const text = response.text();

    res.status(200).json({ respuesta: text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ respuesta: "Error interno: " + error.message });
  }
};
