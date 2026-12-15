const prompt = require('prompt-sync')({sigint: true});

// Input tanggal
let tanggal1 = prompt('Masukkan tanggal pertama (dd:mm:yy): ');
let tanggal2 = prompt('Masukkan tanggal kedua (dd:mm:yy): ');

// Memisahkan tanggal
let tgl1 = tanggal1.split(':').map(Number);
let tgl2 = tanggal2.split(':').map(Number);

// Menghitung total hari
let total1 = tgl1[0] + (tgl1[1] * 30) + (tgl1[2] * 365);
let total2 = tgl2[0] + (tgl2[1] * 30) + (tgl2[2] * 365);

// Menghitung selisih
let selisih = Math.abs(total1 - total2);

// Konversi ke tahun, bulan, hari
let tahun = parseInt(selisih / 365);
let sisa = selisih % 365;

let bulan = parseInt(sisa / 30);
let hari = sisa % 30;

// Output
console.log(`
    ${tahun} tahun ${bulan} bulan ${hari} hari
`);