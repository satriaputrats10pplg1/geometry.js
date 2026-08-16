const prompt = require("prompt-sync")({ sigint: true });
console.log('================')
console.log("KALKULATOR BALOK");
console.log("================");
let p = Number(prompt("panjang : "))
let l = Number(prompt("lebar   : "))
let t = Number(prompt("tinggi  : "))
let Lp = 2 * ((p*l) + (p*t) + (l*t))
let V = p * l * t
console.log(`
Luas     : ${Lp} cm2
Volume   : ${V} cm3`)