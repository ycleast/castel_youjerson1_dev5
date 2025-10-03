
export const isOperator = (val: string): val is '+' | '-' | '*' | '/' =>
  val === '+' || val === '-' || val === '*' || val === '/';

export const compute = (a: number, b: number, op: string): number => {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? NaN : a / b;
    default:
      return NaN;
  }
};

export const formatResult = (n: number, maxDecimals = 8): string => {
  if (!Number.isFinite(n)) return 'Error';
  const s = n.toFixed(maxDecimals);
  return s.replace(/\.?0+$/, '');
};
