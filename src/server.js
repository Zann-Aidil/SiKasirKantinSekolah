const express = require("express");
const { terjemahkanKodeMenu, hitungTotalBayar } = require("./polaMenuKantin");

const app = express();
app.use(express.json());

const daftarMenu = [
  { id: 1, kode: "KNT-MKN-01", nama: "Nasi Goreng Kantin", harga: 12000, stok: 25 },
  { id: 2, kode: "KNT-MNM-01", nama: "Es Teh Manis", harga: 4000, stok: 40 },
  { id: 3, kode: "KNT-SNK-01", nama: "Keripik Kentang Balado", harga: 5000, stok: 30 },
];
const riwayatNota = [];

app.get("/api/menu", (_req, res) => {
  const hasil = daftarMenu.map((m) => ({ ...m, detail: terjemahkanKodeMenu(m.kode) }));
  res.json({ ok: true, data: hasil });
});

app.post("/api/transaksi", (req, res) => {
  const { menuId, jumlah, uangBayar } = req.body || {};
  const item = daftarMenu.find((m) => m.id === Number(menuId));
  if (!item) return res.status(404).json({ ok: false, pesan: "Menu tidak ditemukan" });
  const qty = Number(jumlah);
  if (qty > item.stok) return res.status(400).json({ ok: false, pesan: "Stok kantin tidak mencukupi" });
  const hitung = hitungTotalBayar(item.harga, qty, item.kode);
  if (Number(uangBayar) < hitung.totalAkhir) {
    return res.status(400).json({ ok: false, pesan: "Uang pembayaran kurang" });
  }
  item.stok -= qty;
  const nota = {
    id: riwayatNota.length + 1,
    menu: item.nama,
    jumlah: qty,
    ...hitung,
    kembalian: Number(uangBayar) - hitung.totalAkhir,
  };
  riwayatNota.push(nota);
  res.status(201).json({ ok: true, data: nota });
});

const port = Number(process.env.PORT || 3035);
if (require.main === module) {
  app.listen(port, () => console.log("Server kasir kantin berjalan di port " + port));
}
module.exports = app;
