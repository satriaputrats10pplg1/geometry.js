const prompt = require("prompt-sync")({ sigint: true });
console.log('=================')
console.log("KALKULATOR PRISMA");
console.log("=================");
let a = Number(prompt("alas    : "))
let ts = Number(prompt("tinggi segitiga   : "))
let T = Number(prompt("tinggi  : "))
let s1 = Number(prompt("sisi1 : "))
let s2 = Number(prompt("sisi2 : "))
let s3 = Number(prompt("sisi3 : "))
let Lp = 2 * (1/2 * a * ts) + (s1*s2*s3)
let V = 1/2 * a * ts * T
console.log(`
Luas     : ${Lp} cm2
Volume   : ${V} cm3`)