const prompt = require("prompt-sync")({ sigint: true });
console.log('====================')
console.log("KALKULATOR TRAPESIUM");
console.log("====================");
let phi = 3.14
let a = Number(prompt("Alas      : "))
let t = Number(prompt("tinggi    : "))
let b = Number(prompt("Sisi1     : "))
let c = Number(prompt("Sisi2     : "))
let d = Number(prompt("Sisi3     : "))
let luas = 1/2 * (a + b) * t
let keliling = a + b + c + d
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)