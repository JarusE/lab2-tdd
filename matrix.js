exports.add = (a, b) => {
  if (a.length !== b.length || a[0].length !== b[0].length) {
    throw new RangeError('Розміри матриць мають збігатися');
  }
  return a.map((row, i) => row.map((x, j) => x + b[i][j]));
};

exports.subtract = (a, b) => {
  if (a.length !== b.length || a[0].length !== b[0].length) {
    throw new RangeError('Розміри матриць мають збігатися');
  }
  return a.map((row, i) => row.map((x, j) => x - b[i][j]));
};
