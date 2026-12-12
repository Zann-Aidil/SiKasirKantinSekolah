const test = require("node:test");
const assert = require("node:assert/strict");
const { terjemahkanKodeMenu, hitungTotalBayar } = require("../src/polaMenuKantin");

test("memetakan kode KNT-MKN-01 ke kategori Makanan Berat", () => {
  const info = terjemahkanKodeMenu("KNT-MKN-01");
  assert.equal(info.kategori, "Makanan Berat");
  assert.equal(info.persenDiskon, 5);
});

test("menghitung diskon paket untuk jajanan ringan >= 10 bungkus", () => {
  const hasil = hitungTotalBayar(5000, 10, "KNT-SNK-01");
  assert.equal(hasil.subtotal, 50000);
  assert.equal(hasil.diskon, 4000);
  assert.equal(hasil.totalAkhir, 46000);
});

test("menolak format kode menu yang tidak diawali KNT", () => {
  assert.throws(() => terjemahkanKodeMenu("MENU-01"), /KNT-KATEGORI-NOMOR/);
});

test("tidak memberi diskon bila jumlah beli di bawah batas paket", () => {
  const hasil = hitungTotalBayar(4000, 3, "KNT-MNM-01");
  assert.equal(hasil.subtotal, 12000);
  assert.equal(hasil.diskon, 0);
  assert.equal(hasil.totalAkhir, 12000);
});
