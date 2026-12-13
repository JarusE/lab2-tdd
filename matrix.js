function combine(a, b, operation) {
  if (a.length !== b.length || a[0].length !== b[0].length) {
    throw new RangeError('Розміри матриць мають збігатися');
  }
  return a.map((row, i) => row.map((x, j) => operation(x, b[i][j])));
}

exports.add = (a, b) => combine(a, b, (x, y) => x + y);
exports.subtract = (a, b) => combine(a, b, (x, y) => x - y);
