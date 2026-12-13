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

describe('Транспонування та множення', () => {
  const a = [[1, 2, 3], [4, 5, 6]];

  it('міняє місцями рядки та стовпці', () => {
    expect(matrix.transpose(a)).to.deep.equal([[1, 4], [2, 5], [3, 6]]);
  });

  it('множить матриці 2×3 і 3×2', () => {
    const b = [[7, 8], [9, 10], [11, 12]];
    expect(matrix.multiply(a, b)).to.deep.equal([[58, 64], [139, 154]]);
  });

  it('відхиляє несумісні розміри', () => {
    expect(() => matrix.multiply(a, a)).to.throw(RangeError);
  });

  it('множить на число без зміни аргументу', () => {
    const input = [[-2, 4]];
    expect(matrix.scale(input, 0.5)).to.deep.equal([[-1, 2]]);
    expect(input).to.deep.equal([[-2, 4]]);
  });
});

describe('Перевірка вхідних даних', () => {
  for (const invalid of [[], [[]], [[1], [2, 3]], [['2']], [[NaN]], [[Infinity]]]) {
    it('відхиляє ' + String(JSON.stringify(invalid, (_, v) =>
      typeof v === 'number' && !Number.isFinite(v) ? String(v) : v)), () => {
      expect(() => matrix.transpose(invalid)).to.throw(TypeError, 'матриця');
    });
  }

  it('перевіряє другий аргумент додавання', () => {
    expect(() => matrix.add([[1]], [[null]])).to.throw(TypeError);
  });

  it('перевіряє перший множник', () => {
    expect(() => matrix.multiply([[false]], [[1]])).to.throw(TypeError);
  });

  it('відхиляє рядок замість числа', () => {
    expect(() => matrix.scale([[1]], '2')).to.throw(TypeError);
  });
});
