export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new TypeError("subtract expects finite numbers");
  }
  return a - b;
}
