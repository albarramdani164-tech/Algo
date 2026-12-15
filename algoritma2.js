const prompt = require("prompt-sync")({ sigint : true })
let angka = Number(prompt('angka : '))

let hasil = angka % 2 == 0 ? 'Genap' : 'Ganjil'
console.log(hasil)

// if (angka % 2 == 0)
//  console.log('genap')
// else
//  console.log('Ganjil')