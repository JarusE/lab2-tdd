function validate(a) {
  if (!Array.isArray(a) || !a.length || !a[0]?.length ||
      !Array.from(a).every(row => Array.isArray(row) &&
        row.length === a[0].length && Array.from(row).every(Number.isFinite))) {
    throw new TypeError('Потрібна непорожня прямокутна матриця скінченних чисел');
  }
}

function combine(a, b, operation) {
  validate(a);
  validate(b);
  if (a.length !== b.length || a[0].length !== b[0].length) {
    throw new RangeError('Розміри матриць мають збігатися');
  }
  return a.map((row, i) => row.map((x, j) => operation(x, b[i][j])));
}

exports.add = (a, b) => combine(a, b, (x, y) => x + y);
exports.subtract = (a, b) => combine(a, b, (x, y) => x - y);

exports.transpose = a => {
  validate(a);
  return a[0].map((_, j) => a.map(row => row[j]));
};

exports.multiply = (a, b) => {
  validate(a);
  const columns = exports.transpose(b);
  if (a[0].length !== b.length) {
    throw new RangeError('Кількість стовпців першої матриці має дорівнювати кількості рядків другої');
  }
  return a.map(row => columns.map(column =>
    row.reduce((sum, x, i) => sum + x * column[i], 0)
  ));
};

exports.scale = (a, factor) => {
  validate(a);
  if (!Number.isFinite(factor)) throw new TypeError('Очікується скінченне число');
  return a.map(row => row.map(x => x * factor));
};
