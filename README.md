BayBot Telegram

Personal Telegram AI Bot powered by Google Gemini.

1. Persiapan Termux

Jalankan perintah berikut:

pkg update && pkg upgrade -y
pkg install nodejs-lts git -y

2. Download Repository

git clone https://github.com/yan777x404/AI.Bot-Telegram.git
cd AI.Bot-Telegram

Repository ini bersifat private. Pastikan sudah memiliki akses GitHub.

3. Install Dependencies

npm ci

4. Konfigurasi Environment

Buat file ".env":

nano .env

Isi dengan konfigurasi berikut:

BOT_TOKEN=
GEMINI_API_KEY=
API_ID=
API_HASH=

Masukkan kredensial masing-masing pada bagian yang kosong.

Simpan file dengan "CTRL + O", Enter, lalu "CTRL + X".

Jangan membagikan atau mengunggah file ".env".

5. Menjalankan BayBot

Jalankan:

node bot.js

Jika berhasil, akan muncul:

BayBot siap dengan panel admin pribadi!

6. Login Telegram (Opsional)

Untuk menjalankan proses login Telegram melalui teleproto:

node login.js

Ikuti instruksi nomor telepon, kode login, dan verifikasi dua langkah.

Session disimpan secara lokal dalam file ".session". Jangan membagikan file tersebut.

Catatan: login.js merupakan proses terpisah dan tidak diperlukan untuk menjalankan bot.js.

7. Menjalankan Kembali

Jika Termux ditutup atau proses bot berhenti:

cd ~/baybot
node bot.js

8. Struktur File

baybot/
├── .env
├── .gitignore
├── app.js
├── bot.js
├── config.json
├── login.js
├── package.json
├── package-lock.json
└── README.md

Repository

https://github.com/yan777x404/AI.Bot-Telegram

BayBot Telegram — Personal Project
