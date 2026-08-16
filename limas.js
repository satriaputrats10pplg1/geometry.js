const prompt = require("prompt-sync")({ sigint: true });
console.log('================')
console.log("KALKULATOR LIMAS");
console.log("================");
let s = Number(prompt("sisi alas    : "))
let ts = Number(prompt("tinggi segitiga   : "))
let T = Number(prompt("tinggi  : "))
let Lp = (s ** 2) + (2 * s * ts)
let V = 1/3 * (s**2) * T
console.log(`
Luas     : ${Lp} cm2
Volume   : ${V} cm3`)