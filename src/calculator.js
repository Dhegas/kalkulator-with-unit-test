/**
* Simple calculator module (ESM)
* Exports: add, subtract, multiply, divide, mod, pow
*/


function _assertNumber(value, name = 'value') {
if (typeof value !== 'number' || Number.isNaN(value)) {
throw new TypeError(`${name} must be a valid number`);
}
}


export function add(a, b) {
_assertNumber(a, 'a');
_assertNumber(b, 'b');
return a + b;
}


export function subtract(a, b) {
_assertNumber(a, 'a');
_assertNumber(b, 'b');
return a - b;
}


export function multiply(a, b) {
_assertNumber(a, 'a');
_assertNumber(b, 'b');
return a * b;
}


export function divide(a, b) {
_assertNumber(a, 'a');
_assertNumber(b, 'b');
if (b === 0) throw new RangeError('division by zero');
return a / b;
}


export function mod(a, b) {
_assertNumber(a, 'a');
_assertNumber(b, 'b');
if (b === 0) throw new RangeError('modulo by zero');
return a % b;
}


export function pow(a, b) {
_assertNumber(a, 'a');
_assertNumber(b, 'b');
return Math.pow(a, b);
}


// default export for convenience (optional)
export default {
add,
subtract,
multiply,
divide,
mod,
pow,
};