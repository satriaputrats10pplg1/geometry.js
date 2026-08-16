const prompt = require("prompt-sync")({ sigint: true });
console.log('========================')
console.log("KALKULATOR JAJAR_GENJANG");
console.log("========================");
let phi = 3.14
let a = Number(prompt("Alas         : "))
let t = Number(prompt("Tinggi       : "))
let b = Number(prompt("Sisi miring  : "))
let luas = a * t
let keliling = 2 * (a + b)
console.log(`
Luas     : ${luas} cm2
Keliling : ${keliling} cm`)