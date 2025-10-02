// Räkna ut medelvärdet av en lista med tal.

const numbers = [2, 4, 6];
const avarage = numbers.reduce((a, b) => a + b, 0) / numbers.length;
console.log(avarage);