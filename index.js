import calc from './src/calculator.js';

console.log('=== Kalkulator Demo ===');
console.log('2 + 3 =', calc.add(2, 3));
console.log('10 - 4 =', calc.subtract(10, 4));
console.log('6 × 7 =', calc.multiply(6, 7));
console.log('20 ÷ 5 =', calc.divide(20, 5));
console.log('10 mod 3 =', calc.mod(10, 3));
console.log('2^5 =', calc.pow(2, 5));
