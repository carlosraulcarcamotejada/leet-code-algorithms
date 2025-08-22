const romanToInteger = require("./algorithms/roman-to-integer/roman-to-integer");


console.log("III =", romanToInteger("III"));   // esperado: 3
console.log("IV =", romanToInteger("IV"));     // esperado: 4
console.log("IX =", romanToInteger("IX"));     // esperado: 9
console.log("LVIII =", romanToInteger("LVIII")); // esperado: 58
console.log("MCMXCIV =", romanToInteger("MCMXCIV")); // esperado: 1994