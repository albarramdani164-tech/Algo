const prompt = require('prompt-sync')({sigint: true});

// Input jarak
let cm = parseInt(prompt('Masukkan jarak dalam cm: '));

// Konversi satuan
const KM_KE_CM = 100000;
const M_KE_CM = 100;

// Inisialisasi
let km = 0;
let meter = 0;
let sisa = 0;

// Menghitung kilometer
km = parseInt(cm / KM_KE_CM);
sisa = cm % KM_KE_CM;

// Menghitung meter
meter = parseInt(sisa / M_KE_CM);
sisa = sisa % M_KE_CM;

// Menghitung sentimeter
cm = sisa;

// Output
console.log(`${km} km ${meter} m ${cm} cm`);