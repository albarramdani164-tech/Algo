const prompt = require('prompt-sync')({sigint: true});

// Input tinggi badan
let tinggi = parseInt(prompt('Masukkan tinggi badan (cm): '));

// Menghitung berat badan
let hasil = tinggi - 100;
let pengurangan = hasil * 10 / 100;
let berat = hasil - pengurangan;

// Output
console.log(`Tinggi badan: ${tinggi} cm`);
console.log(`Berat badan berdasarkan rumus: ${berat} kg`);