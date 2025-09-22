import { describe, it, expect } from 'vitest';
import * as calc from '../src/calculator.js';


describe('calculator', () => {
it('adds numbers', () => {
expect(calc.add(1, 2)).toBe(3);
expect(calc.add(-1, -2)).toBe(-3);
expect(calc.add(1.5, 2.25)).toBeCloseTo(3.75);
});


it('subtracts numbers', () => {
expect(calc.subtract(5, 3)).toBe(2);
expect(calc.subtract(3, 5)).toBe(-2);
});


it('multiplies numbers', () => {
expect(calc.multiply(3, 4)).toBe(12);
expect(calc.multiply(-2, 4)).toBe(-8);
});


it('divides numbers', () => {
expect(calc.divide(10, 2)).toBe(5);
expect(calc.divide(5, 2)).toBeCloseTo(2.5);
});


it('throws on division by zero', () => {
expect(() => calc.divide(1, 0)).toThrow();
});


it('modulo', () => {
expect(calc.mod(10, 3)).toBe(1);
expect(() => calc.mod(1, 0)).toThrow();
});


it('power', () => {
expect(calc.pow(2, 3)).toBe(8);
expect(calc.pow(4, 0.5)).toBe(2);
});


it('validates inputs', () => {
expect(() => calc.add('a', 1)).toThrow();
expect(() => calc.subtract(1, NaN)).toThrow();
});
});