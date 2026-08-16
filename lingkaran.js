const prompt = require("prompt-sync")({ sigint: true });
console.log('====================')
console.log("KALKULATOR LINGKARAN");
console.log("====================");
let phi = 3.14
let r = Number(prompt("Jari-jari    : "))
let luas = phi * r * r
let keliling = 2 * phi * r
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)