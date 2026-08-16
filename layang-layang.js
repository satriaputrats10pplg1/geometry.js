const prompt = require("prompt-sync")({ sigint: true });
console.log('========================')
console.log("KALKULATOR LAYANG-LAYANG");
console.log("========================");
let phi = 3.14
let d1 = Number(prompt("Diagonal1    : "))
let d2 = Number(prompt("Diagonal2    : "))
let s1 = Number(prompt("Sisi1         : "))
let s2 = Number(prompt("Sisi2         : "))
let luas = 1/2 * d1 * d2
let keliling = 2 * (s1 + s2)
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)
