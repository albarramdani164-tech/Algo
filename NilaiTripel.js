const prompt = require('prompt-sync')({sigint: true});

// Input nilai uang
let uang = parseInt(prompt('Masukkan nilai uang: Rp'));

// Inisialisasi pecahan
const SERIBU = 1000;
const LIMA_RATUS = 500;
const SERATUS = 100;
const LIMA_PULUH = 50;
const DUA_PULUH_LIMA = 25;

// Menghitung pecahan uang
let ribuan = parseInt(uang / SERIBU);
uang = uang % SERIBU;

let limaRatus = parseInt(uang / LIMA_RATUS);
uang = uang % LIMA_RATUS;

let seratus = parseInt(uang / SERATUS);
uang = uang % SERATUS;

let limaPuluh = parseInt(uang / LIMA_PULUH);
uang = uang % LIMA_PULUH;

let duaPuluhLima = parseInt(uang / DUA_PULUH_LIMA);
uang = uang % DUA_PULUH_LIMA;

// Output
console.log(`${ribuan} buah pecahan Rp1000`);
console.log(`${limaRatus} buah pecahan Rp500`);
console.log(`${seratus} buah pecahan Rp100`);
console.log(`${limaPuluh} buah pecahan Rp50`);
console.log(`${duaPuluhLima} buah pecahan Rp25`);