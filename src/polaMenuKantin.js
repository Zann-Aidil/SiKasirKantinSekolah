const PETA_KATEGORI = {
  MKN: { kategori: "Makanan Berat", batasDiskonPaket: 5, persenDiskon: 5 },
  MNM: { kategori: "Minuman Segar", batasDiskonPaket: 6, persenDiskon: 5 },
  SNK: { kategori: "Jajanan Ringan", batasDiskonPaket: 10, persenDiskon: 8 },
};

function terjemahkanKodeMenu(kodeMenu) {
  const bagian = String(kodeMenu || "").trim().toUpperCase().split("-");
  if (bagian.length !== 3 || bagian[0] !== "KNT") {
    throw new Error("Format kode menu harus KNT-KATEGORI-NOMOR");
  }
  const info = PETA_KATEGORI[bagian[1]];
  if (!info) {
    throw new Error("Kategori menu tidak dikenali: " + bagian[1]);
  }
  return {
    kode: bagian.join("-"),
    kategori: info.kategori,
    batasDiskonPaket: info.batasDiskonPaket,
    persenDiskon: info.persenDiskon,
  };
}

function hitungTotalBayar(hargaSatuan, jumlah, kodeMenu) {
  if (!Number.isFinite(hargaSatuan) || hargaSatuan <= 0) {
    throw new Error("Harga satuan harus lebih besar dari nol");
  }
  if (!Number.isInteger(jumlah) || jumlah <= 0) {
    throw new Error("Jumlah beli harus bilangan bulat positif");
  }
  const info = terjemahkanKodeMenu(kodeMenu);
  const subtotal = hargaSatuan * jumlah;
  const diskon = jumlah >= info.batasDiskonPaket ? Math.round((subtotal * info.persenDiskon) / 100) : 0;
  return {
    kategori: info.kategori,
    subtotal,
    diskon,
    totalAkhir: subtotal - diskon,
  };
}

module.exports = { terjemahkanKodeMenu, hitungTotalBayar };
