<h2 align="center">
    ──「 BXY.AI ダ ROBOT 」──
</h2>

<p align="center">
  <img src="https://graph.org/file/8987ff6799fbe86c3b0e4-c25b351f91c58d5b06.jpg">
</p>

<p align="center">
<a

<h2 align="center">
    「 TELEGRAM BOT AI 」
</h2>

Personal Telegram AI Bot powered by Google Gemini.

## 1. Persiapan Termux

Update Termux:

```bash
pkg update && pkg upgrade -y
```

Install Node.js dan Git:

```bash
pkg install nodejs-lts git -y
```

## 2. Download Repository

```bash
git clone https://github.com/yan777x404/AI.Bot-Telegram.git
cd AI.Bot-Telegram
```

## 3. Install Dependencies

```bash
npm ci
```

## 4. Konfigurasi Environment

Buat file `.env`:

```bash
nano .env
```

Isi:

```env
BOT_TOKEN=
GEMINI_API_KEY=
API_ID=
API_HASH=
```

Jangan bagikan file `.env`.

## 5. Menjalankan BayBot

```bash
node bot.js
```

## 6. Login Telegram (Opsional)

```bash
node login.js
```

## 7. Menjalankan Kembali

```bash
cd ~/AI.Bot-Telegram
node bot.js
```

## 8. Memperbarui Kode

```bash
cd ~/AI.Bot-Telegram
git pull
npm ci
```

## Repository

https://github.com/yan777x404/AI.Bot-Telegram