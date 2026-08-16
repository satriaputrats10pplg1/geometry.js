const prompt = require("prompt-sync")({ sigint: true });
console.log('================')
console.log("KALKULATOR KUBUS");
console.log("================");
let s = Number(prompt("Sisi : "))
let Lp = (s ** 3)
let V = 6 * (s ** 2)
console.log(`
Luas     : ${Lp} cm2
Volume   : ${V} cm3`)