const prompt = require("prompt-sync")({ sigint: true });
console.log("================");
console.log("KALKULATOR TABUNG");
console.log("================");
let r = Number(prompt("Jari-jari   : "))
let t = Number(prompt("Tinggi      : "))
let phi = 22 / 7;
let Lp = 2 * phi * r * (r + t)
let V = phi * (r ** 2) * t
console.log(`
Luas permukaan : ${Lp} cm2
Volume         : ${V} cm3
`)