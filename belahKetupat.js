const prompt = require("prompt-sync")({ sigint: true });
console.log('========================')
console.log("KALKULATOR BELAH KETUPAT");
console.log("========================");
let phi = 3.14
let d1 = Number(prompt("Diagonal1    : "))
let d2 = Number(prompt("Diagonal2    : "))
let s = Number(prompt("Sisi          : "))
let luas = 1/2 * d1 * d2
let keliling = 4 * s
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)
