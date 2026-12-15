const prompt = require('prompt-sync')({sigint: true});
let x = parseInt(prompt('Hari: '));

// Konversi waktu
const TAHUN_KE_HARI = 365;
const BULAN_KE_HARI = 30;

// Inisialisasi
let tahun = 0;
let bulan = 0;
let hari = 0;
let sisa = 0;

tahun = parseInt(x / TAHUN_KE_HARI);
sisa = x % TAHUN_KE_HARI;

bulan = parseInt(sisa / BULAN_KE_HARI);
sisa = sisa % BULAN_KE_HARI;

hari = sisa;

console.log(`
    ${tahun} tahun ${bulan} bulan ${hari} hari
`);