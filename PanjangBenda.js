const prompt = require('prompt-sync')({sigint: true});

// Input panjang benda
let meter = parseInt(prompt('Masukkan panjang benda (meter): '));

// Konversi satuan
const METER_KE_INCH = 39.3701;
const METER_KE_FEET = 3.28084;
const METER_KE_YARD = 1.09361;

// Menghitung konversi
let inch = meter * METER_KE_INCH;
let feet = meter * METER_KE_FEET;
let yard = meter * METER_KE_YARD;

// Output
console.log(`${inch} inch`);
console.log(`${feet} feet`);
console.log(`${yard} yard`);