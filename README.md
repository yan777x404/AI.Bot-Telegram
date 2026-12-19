🤖 BayBot Telegram

Personal Telegram AI Bot powered by Google Gemini.

Repository pribadi untuk menyimpan source code dan dokumentasi instalasi BxyBot.

---

1. Persiapan Termux

Update package Termux:

pkg update && pkg upgrade -y

Install Node.js dan Git:

pkg install nodejs-lts git -y

Periksa instalasi:

node -v
npm -v
git --version

2. Download Repository

Clone repository:

git clone https://github.com/yan777x404/AI.Bot-Telegram.git

Masuk ke folder project:

cd AI.Bot-Telegram

«Repository bersifat private. Pastikan akun GitHub lo memiliki akses.»

3. Install Dependencies

Install semua dependency berdasarkan "package-lock.json":

npm ci

4. Konfigurasi Environment

Buat file ".env":

nano .env

Masukkan konfigurasi berikut:

BOT_TOKEN=
GEMINI_API_KEY=
API_ID=
API_HASH=

Isi setiap variabel dengan kredensial masing-masing:

Variabel| Fungsi
"BOT_TOKEN"| Token Telegram Bot
"GEMINI_API_KEY"| API Key Google Gemini
"API_ID"| Telegram API ID
"API_HASH"| Telegram API Hash

Simpan file dengan:

- "CTRL + O"
- Tekan "Enter"
- "CTRL + X"

PENTING: Jangan mengunggah atau membagikan ".env", token, API key, maupun file ".session".

5. Menjalankan BayBot

Jalankan bot:

node bot.js

Jika berhasil, akan muncul:

BayBot siap dengan panel admin pribadi!

Biarkan proses berjalan selama bot digunakan.

6. Login Telegram (Opsional)

Untuk menjalankan proses login Telegram melalui Teleproto:

node login.js

Ikuti instruksi yang muncul:

1. Masukkan nomor Telegram.
2. Masukkan kode login.
3. Masukkan password verifikasi dua langkah jika diminta.

Session akan tersimpan secara lokal dalam file ".session".

Login ini merupakan proses terpisah dan tidak diperlukan untuk menjalankan "bot.js".

7. Menjalankan Kembali BayBot

Jika Termux ditutup atau proses bot berhenti, masuk kembali ke folder project:

cd ~/AI.Bot-Telegram

Jalankan:

node bot.js

8. Memperbarui BayBot

Jika ada perubahan source code di GitHub:

cd ~/AI.Bot-Telegram

Ambil pembaruan:

git pull

Perbarui dependencies jika diperlukan:

npm ci

Jalankan kembali:

node bot.js

9. Panel Admin

BayBot memiliki beberapa perintah pengaturan:

Perintah| Fungsi
"/start"| Memulai panel
"/help"| Melihat bantuan
"/status"| Melihat status bot
"/pause"| Menjeda respons
"/resume"| Mengaktifkan respons
"/cooldown N"| Mengatur jeda respons
"/rate N"| Mengatur target respons
"/language"| Mengatur bahasa
"/filter on/off"| Mengatur filter sensitif

10. Struktur Project

AI.Bot-Telegram/
├── .gitignore
├── README.md
├── app.js
├── bot.js
├── config.json
├── login.js
├── package.json
└── package-lock.json

File lokal yang tidak diunggah:

.env
.session
node_modules/

---

Repository

"AI.Bot-Telegram - GitHub" (https://github.com/yan777x404/AI.Bot-Telegram)

BayBot Telegram — Personal Project

Documentation for future installation and recovery.