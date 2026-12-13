const { expect } = require('chai');
const matrix = require('../matrix');

describe('Поелементні операції', () => {
  const a = [[1, -2, 3], [4, 5, 6]];
  const b = [[2, 0, 1], [3, 2, 1]];

  it('додає відповідні елементи', () => {
    expect(matrix.add(a, b)).to.deep.equal([[3, -2, 4], [7, 7, 7]]);
  });

  it('віднімає другу матрицю від першої', () => {
    expect(matrix.subtract(a, b)).to.deep.equal([[-1, -2, 2], [1, 3, 5]]);
  });

  for (const op of ['add', 'subtract']) {
    it(op + ' відхиляє різні розміри', () => {
      expect(() => matrix[op](a, [[1]])).to.throw(RangeError);
    });
  }
});
