const prompt = require("prompt-sync")({ sigint: true });
console.log('===================')
console.log("KALKULATOR SEGITIGA");
console.log("===================");
let a = Number(prompt("Alas     : "))
let t = Number(prompt("Tinggi   : "))
let b = Number(prompt("Sisi1    : "))
let c = Number(prompt("Sisi2    : "))
let luas = 1/2 * a * t
let keliling = a * b * c
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)
