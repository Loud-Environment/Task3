function countGCD(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);

  while (b !== 0) {
    const remainder = a % b;

    a = b;
    b = remainder;
  }

  return a;
}

export function countLCM(a, b) {
  const GCD = countGCD(a, b);
  return (a * b) / GCD;
}
