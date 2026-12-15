const prompt = require('prompt-sync')({sigint: true});

let detik = parseInt(prompt('Masukkan total detik: '));

// Konversi waktu
const HARI_KE_DETIK = 24 * 60 * 60;
const JAM_KE_DETIK = 60 * 60;
const MENIT_KE_DETIK = 60;

// Inisialisasi
let hari = jam = menit = sisa = 0;

hari = parseInt(detik / HARI_KE_DETIK);
sisa %= HARI_KE_DETIK;

jam = parseInt(sisa / JAM_KE_DETIK);
sisa %= JAM_KE_DETIK;

menit = parseInt(sisa / MENIT_KE_DETIK);
sisa %= MENIT_KE_DETIK;

console.log(`
    ${hari} hari ${jam} jam ${menit} menit ${sisa} detik
`);