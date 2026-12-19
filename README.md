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

Masukkan:

BOT_TOKEN=
GEMINI_API_KEY=
API_ID=
API_HASH=

Isi dengan kredensial masing-masing.

Simpan dengan "CTRL + O", Enter, lalu "CTRL + X".

Jangan membagikan file ".env" kepada siapa pun.

5. Menjalankan BayBot

node bot.js

Jika berhasil, muncul:

BayBot siap dengan panel admin pribadi!

6. Login Telegram (Opsional)

node login.js

Ikuti instruksi login. Session disimpan secara lokal dalam ".session".

Login ini merupakan proses terpisah dan tidak diperlukan untuk menjalankan "bot.js".

7. Menjalankan Kembali

cd ~/AI.Bot-Telegram
node bot.js

8. Memperbarui Kode

cd ~/AI.Bot-Telegram
git pull
npm ci

Repository

https://github.com/yan777x404/AI.Bot-Telegram

BayBot Telegram — Personal Project
