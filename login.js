require("dotenv").config();

const fs = require("fs");
const { createInterface } = require("node:readline/promises");
const { stdin, stdout } = require("node:process");

const { TelegramClient } = require("teleproto");
const { StringSession } = require("teleproto/sessions");

const rl = createInterface({ input: stdin, output: stdout });

const client = new TelegramClient(
  new StringSession(""),
  Number(process.env.API_ID),
  process.env.API_HASH,
  { connectionRetries: 5 }
);

async function main() {
  try {
    await client.start({
      phoneNumber: () => rl.question("Nomor Telegram: "),
      phoneCode: () => rl.question("Kode login Telegram: "),
      password: () => rl.question("Password verifikasi 2 langkah: "),
      onError: (err) => console.error("Login gagal:", err.message),
    });

    const me = await client.getMe();

    fs.writeFileSync(".session", client.session.save(), {
      mode: 0o600,
    });

    console.log("Berhasil terhubung!");
    console.log("Nama akun:", me.firstName);
    console.log("Session tersimpan secara lokal.");
  } catch (error) {
    console.error("Terjadi kesalahan:", error.message);
  } finally {
    rl.close();
    await client.disconnect();
  }
}

main();
