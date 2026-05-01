export function plus(a, b) {
  return a + b;
}

export function minus(a, b) {
  return a - b;
}
export function multipy(a, b) {
  return a * b;
}
export function divide(a, b) {
  return a / b;
}

export function daraja(a, b) {
  return Math.pow(a, b);
}

export function progressiya(a, b) {
  let s = 0;
  for (let i = a; i <= b; i++) {
    s += i;
  }
  return s;
}
