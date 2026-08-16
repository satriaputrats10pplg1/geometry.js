const prompt = require("prompt-sync")({ sigint: true });
console.log("================")
console.log("KALKULATOR BOLA")
console.log("================")
let r = Number(prompt("Jari-jari : "))
let phi = 22 / 7
let Lp = 4 * phi * (r ** 2)
let V = (4 / 3) * phi * (r ** 3)
console.log(`
Luas permukaan : ${Lp} cm2
Volume         : ${V} cm3
`)