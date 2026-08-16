const prompt = require("prompt-sync")({ sigint: true });
console.log("================");
console.log("KALKULATOR KERUCUT");
console.log("================");
let r = Number(prompt("Jari-jari       : "))
let t = Number(prompt("Tinggi          : "))
let s = Number(prompt("Garis pelukis   : "))
let phi = 22 / 7
let Lp = phi * r * (r + s)
let V = (1 / 3) * phi * (r ** 2) * t
console.log(`
Luas permukaan : ${Lp} cm2
Volume         : ${V} cm3
`);