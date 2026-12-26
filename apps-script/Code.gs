/**
 * Duel Robot Kira: pelayan bilik untuk main banyak peranti.
 * © 2026 mathsyafiq.com
 *
 * Cara pasang:
 * 1. Buka script.google.com, cipta projek baharu.
 * 2. Tampal fail ini ke dalam Code.gs.
 * 3. Tambah fail HTML bernama Index (tanpa .html), tampal kandungan Index.html.
 * 4. Deploy > New deployment > Web app.
 *    Execute as: Me. Who has access: Anyone.
 * 5. Buka URL web app pada komputer yang disambung ke projektor,
 *    pilih "Banyak peranti", kemudian "Buka bilik".
 *
 * Nama pemain dan markah hanya disimpan dalam CacheService (paling lama 6 jam).
 * Tiada data ditulis ke Google Sheet.
 */
var TEMPOH = 21600;
var MAKS_PEMAIN = 40;

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Duel Robot Kira')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/** Skrin besar buka bilik baharu. */
function bukaBilik() {
  var c = CacheService.getScriptCache(), huruf = 'ABCDEFGHJKMNPQRSTUVWXYZ', kod;
  do {
    kod = '';
    for (var i = 0; i < 4; i++) kod += huruf.charAt(Math.floor(Math.random() * huruf.length));
  } while (c.get('K_' + kod));
  var kunci = Utilities.getUuid();
  var isi = {};
  isi['K_' + kod] = kunci;
  isi['R_' + kod] = '[]';
  isi['S_' + kod] = JSON.stringify({ g: 1, st: 'lobi' });
  c.putAll(isi, TEMPOH);
  return { kod: kod, kunci: kunci, url: ScriptApp.getService().getUrl() };
}

/** Pemain masuk bilik. */
function sertaiBilik(kod, nama, kumpulan) {
  kod = bersihKod_(kod);
  var c = CacheService.getScriptCache(), kunci = LockService.getScriptLock();
  nama = String(nama || '').replace(/\s+/g, ' ').trim().slice(0, 14);
  if (!nama) return { ralat: 'nama' };
  kunci.waitLock(15000);
  try {
    var r = c.get('R_' + kod);
    if (!r) return { ralat: 'tiada' };
    r = JSON.parse(r);
    if (r.length >= MAKS_PEMAIN) return { ralat: 'penuh' };
    var asal = nama, n = 2;
    while (r.some(function (p) { return p.n.toLowerCase() === nama.toLowerCase(); })) nama = asal.slice(0, 11) + ' ' + n++;
    var id = 'p' + Utilities.getUuid().slice(0, 8);
    r.push({ id: id, n: nama, t: kumpulan ? 1 : 0 });
    c.put('R_' + kod, JSON.stringify(r), TEMPOH);
    return { id: id, n: nama };
  } finally {
    kunci.releaseLock();
  }
}

/** Telefon pemain: hantar jawapan, terima keadaan pertempuran. */
function hantar(kod, id, ev) {
  kod = bersihKod_(kod);
  var c = CacheService.getScriptCache();
  ev = String(ev || '[]');
  if (/^p[0-9a-f]{8}$/.test(id) && ev !== '[]' && ev.length < 5000) c.put('E_' + kod + '_' + id, ev, TEMPOH);
  return c.get('S_' + kod);
}

/** Skrin besar: hantar keadaan, terima senarai pemain dan semua jawapan. */
function hos(kod, kunci, keadaan) {
  kod = bersihKod_(kod);
  var c = CacheService.getScriptCache();
  if (c.get('K_' + kod) !== kunci) throw new Error('Kunci bilik tidak sah');
  c.put('S_' + kod, String(keadaan), TEMPOH);
  var ros = JSON.parse(c.get('R_' + kod) || '[]'), ev = {};
  if (ros.length) {
    var semua = c.getAll(ros.map(function (p) { return 'E_' + kod + '_' + p.id; }));
    ros.forEach(function (p) { var e = semua['E_' + kod + '_' + p.id]; if (e) ev[p.id] = e; });
  }
  return JSON.stringify({ ros: ros, ev: ev });
}

function tutupBilik(kod, kunci) {
  kod = bersihKod_(kod);
  var c = CacheService.getScriptCache();
  if (c.get('K_' + kod) === kunci) c.removeAll(['K_' + kod, 'R_' + kod, 'S_' + kod]);
}

function bersihKod_(k) {
  return String(k || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
}
