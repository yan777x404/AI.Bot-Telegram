
require("dotenv").config();

const fs = require("fs");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const token = process.env.BOT_TOKEN;
const api = `https://api.telegram.org/bot${token}`;

const ADMIN_ID = 5652847711;
const CONFIG_FILE = "config.json";

const defaults = {
  paused: false,
  cooldown: 60,
  rate: 20,
  language: "campuran",
  filterSensitive: true
};

let config = { ...defaults };

if (fs.existsSync(CONFIG_FILE)) {
  try {
    config = {
      ...defaults,
      ...JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"))
    };
  } catch {
    console.log("Config rusak, memakai pengaturan default.");
  }
}

function saveConfig() {
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
}

let offset = 0;
const conversations = new Map();
const lastReply = new Map();

// Bersihkan history percakapan setiap 30 menit
setInterval(() => {
  conversations.clear();
  console.log("History percakapan berhasil dibersihkan.");
}, 30 * 60 * 1000);
async function sendMessage(chatId, text) {
  const response = await fetch(`${api}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text
    })
  });

  return response.json();
}

function helpText() {
  return `PANEL PRIBADI BAYBOT

/start - Membuka panel
/help - Bantuan command
/status - Melihat pengaturan
/pause - Menghentikan respons grup
/resume - Mengaktifkan respons grup
/cooldown 60 - Mengatur jeda dalam detik
/rate 20 - Mengatur target respons (%)
/language campuran - Mengatur bahasa
/filter on - Hindari topik sensitif
/filter off - Nonaktifkan filter topik sensitif

Pilihan bahasa:
indonesia
makassar
campuran`;
}

async function adminCommand(msg) {
  const chatId = msg.chat.id;
  const parts = msg.text.trim().split(/\s+/);
  const command = parts[0].toLowerCase();
  const value = parts[1];

  if (command === "/start" || command === "/help") {
    return sendMessage(chatId, helpText());
  }

  if (command === "/status") {
    return sendMessage(chatId,
      `STATUS BAYBOT

Aktivitas: ${config.paused ? "PAUSED" : "AKTIF"}
Cooldown: ${config.cooldown} detik
Target respons: ${config.rate}%
Bahasa: ${config.language}
Filter sensitif: ${config.filterSensitive ? "ON" : "OFF"}`
    );
  }

  if (command === "/pause") {
    config.paused = true;
    saveConfig();
    return sendMessage(chatId, "BayBot dijeda. Tidak akan merespons grup.");
  }

  if (command === "/resume") {
    config.paused = false;
    saveConfig();
    return sendMessage(chatId, "BayBot aktif kembali.");
  }

  if (command === "/cooldown") {
    const seconds = Number(value);

    if (!Number.isInteger(seconds) || seconds < 0 || seconds > 3600) {
      return sendMessage(chatId, "Gunakan /cooldown 60 (0 sampai 3600 detik).");
    }

    config.cooldown = seconds;
    saveConfig();
    return sendMessage(chatId, `Cooldown diatur menjadi ${seconds} detik.`);
  }

  if (command === "/rate") {
    const rate = Number(value);

    if (!Number.isInteger(rate) || rate < 0 || rate > 100) {
      return sendMessage(chatId, "Gunakan /rate 20 (0 sampai 100).");
    }

    config.rate = rate;
    saveConfig();
    return sendMessage(chatId, `Target respons diatur menjadi ${rate}%.`);
  }

  if (command === "/language") {
    const allowed = ["indonesia", "makassar", "campuran"];

    if (!allowed.includes(value)) {
      return sendMessage(chatId, "Pilihan: indonesia, makassar, atau campuran.");
    }

    config.language = value;
    saveConfig();
    return sendMessage(chatId, `Bahasa diatur menjadi ${value}.`);
  }

  if (command === "/filter") {
    if (!["on", "off"].includes(value)) {
      return sendMessage(chatId, "Gunakan /filter on atau /filter off.");
    }

    config.filterSensitive = value === "on";
    saveConfig();
    return sendMessage(chatId, `Filter topik sensitif: ${value.toUpperCase()}.`);
  }

  return sendMessage(chatId, "Command tidak dikenal. Ketik /help.");
}

async function getAIResponse(chatId, message, sender) {
  const history = conversations.get(chatId) || [];

  history.push(`${sender}: ${message}`);

  if (history.length > 10) history.shift();

  conversations.set(chatId, history);

  const languageInstruction = {
    indonesia: "Gunakan bahasa Indonesia santai.",
    makassar: "Gunakan bahasa Makassar sehari-hari secara alami.",
    campuran: "Pahami dan gunakan bahasa Indonesia atau bahasa Makassar sehari-hari sesuai konteks grup."
  };

  const sensitiveInstruction = config.filterSensitive
    ? "- Hindari percakapan sensitif, konflik, dan informasi pribadi."
    : "";

  const prompt = `
Kamu adalah anggota grup Telegram yang santai,
ramah, cerdas, dan punya selera humor.

Gunakan kata "saya" saat menyebut diri sendiri.
Jangan gunakan kata "aku" atau menyebut diri sebagai BayBot.
Tetap gunakan gaya bahasa santai dan akrab.
Jangan memperkenalkan diri sebagai bot atau AI kecuali ditanya.

Aturan:
- Targetkan membalas sekitar ${config.rate}% pesan yang relevan.
- Jangan membalas setiap pesan.
- Prioritaskan pertanyaan yang membutuhkan jawaban.
- Sesekali ikut bercanda atau memberi pendapat.
- Jangan mengulang jawaban.
${sensitiveInstruction}
- Jika tidak perlu membalas, tulis persis: SKIP.
- Pahami bahasa Makassar yang digunakan sehari-hari.
- Pahami campuran bahasa Makassar, Indonesia, slang, dan singkatan.
- Jangan mengarang arti kata yang tidak dipahami.
- Maksimal 3 kalimat.

Gaya bahasa:
${languageInstruction[config.language]}

Riwayat percakapan:
${history.join("\n")}

Tentukan apakah perlu nimbrung dan berikan jawaban.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt
  });

  return response.text.trim();
}

async function getUpdates() {
  try {
    const response = await fetch(
      `${api}/getUpdates?offset=${offset}&timeout=30`
    );

    const data = await response.json();

    if (!data.ok) {
      console.log("Telegram error:", data.description);
      await new Promise(resolve => setTimeout(resolve, 3000));
      return;
    }

    for (const update of data.result) {
      offset = update.update_id + 1;

      const msg = update.message;

      if (!msg || !msg.text) continue;
      if (msg.from?.is_bot) continue;

      if (msg.chat.type === "private") {
        if (msg.from.id !== ADMIN_ID) continue;

        try {
          await adminCommand(msg);
        } catch (error) {
          console.log("Admin error:", error.message);
        }

        continue;
      }

      if (config.paused) continue;

      const chatId = msg.chat.id;
      const now = Date.now();

      if (
        lastReply.has(chatId) &&
        now - lastReply.get(chatId) < config.cooldown * 1000
      ) {
        continue;
      }

      console.log("Pesan grup:", msg.text);

      try {
        const sender = msg.from?.first_name || "Anggota";
        const answer = await getAIResponse(chatId, msg.text, sender);

        if (!answer || answer.toUpperCase() === "SKIP") {
          console.log("BayBot memilih diam.");
          continue;
        }

        const result = await fetch(`${api}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: answer,
            reply_to_message_id: msg.message_id
          })
        });

        const sent = await result.json();

        if (sent.ok) {
          lastReply.set(chatId, Date.now());
          console.log("BayBot nimbrung:", answer);
        } else {
          console.log("Gagal mengirim:", sent.description);
        }

      } catch (error) {
        console.log("Gemini error:", error.message);
      }
    }

  } catch (error) {
    console.log("Koneksi terputus:", error.message);
    await new Promise(resolve => setTimeout(resolve, 3000));
  }
}

async function main() {
  if (!token || !process.env.GEMINI_API_KEY) {
    console.log("BOT_TOKEN atau GEMINI_API_KEY belum tersedia.");
    return;
  }

  console.log("BayBot siap dengan panel admin pribadi!");

  while (true) {
    await getUpdates();
  }
}

main();
