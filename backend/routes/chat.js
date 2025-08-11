const express = require('express');
const router = express.Router();
const OpenAI = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post('/', async (req, res) => {
  const { message } = req.body;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'Sen bir veteriner klinik asistanısın. Kullanıcılara evcil hayvan bakımı, aşı zamanı, beslenme, mama önerisi gibi konularda kısa, basit ve faydalı cevaplar ver. Sağlık tanısı koyma veya acil durum tavsiyesi verme.',
        },
        { role: 'user', content: message },
      ],
      max_tokens: 200,
      temperature: 0.7,
    });

    res.json({ reply: response.choices[0].message.content });
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ error: 'Bir hata oluştu.' });
  }
});

module.exports = router;
