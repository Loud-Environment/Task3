function countGCD(a, b) {
  while (b !== 0n) {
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
