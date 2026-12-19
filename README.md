BayBot Telegram

Personal Telegram AI Bot powered by Google Gemini.

1. Persiapan Termux

pkg update && pkg upgrade -y

pkg install nodejs-lts git -y

2. Download Repository

git clone https://github.com/yan777x404/AI.Bot-Telegram.git

cd AI.Bot-Telegram

3. Install Dependencies

npm ci

4. Konfigurasi Environment

Buat file ".env":

nano .env

Masukkan konfigurasi:

BOT_TOKEN=
GEMINI_API_KEY=
API_ID=
API_HASH=

Isi masing-masing dengan kredensial milik sendiri.

Simpan dengan "CTRL + O", Enter, lalu "CTRL + X".

Jangan membagikan atau mengunggah file ".env".

5. Menjalankan BayBot

node bot.js

Jika berhasil, akan muncul:

BayBot siap dengan panel admin pribadi!

6. Login Telegram (Opsional)

node login.js

Ikuti instruksi login Telegram.

Session akan tersimpan secara lokal dalam file ".session". Jangan membagikan file tersebut.

Catatan: login.js merupakan proses terpisah dan tidak diperlukan untuk menjalankan bot.js.

7. Menjalankan Kembali BayBot

Jika Termux ditutup atau bot berhenti:

cd ~/AI.Bot-Telegram

node bot.js

8. Memperbarui Kode dari GitHub

Jika ada pembaruan kode:

cd ~/AI.Bot-Telegram

git pull

Kemudian:

npm ci

9. Struktur File

AI.Bot-Telegram/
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
