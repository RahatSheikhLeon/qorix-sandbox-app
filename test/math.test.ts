import { describe, expect, it } from "vitest";
import { add, subtract } from "../src/math.js";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("handles negatives and zero", () => {
    expect(add(-2, 2)).toBe(0);
    expect(add(0, 0)).toBe(0);
  });
});

describe("subtract", () => {
  it("performs normal subtraction", () => {
    expect(subtract(5, 3)).toBe(2);
    expect(subtract(10, 4)).toBe(6);
  });

  it("returns a negative result when b is greater than a", () => {
    expect(subtract(3, 5)).toBe(-2);
    expect(subtract(0, 7)).toBe(-7);
  });

  it("throws TypeError for NaN arguments", () => {
    expect(() => subtract(NaN, 5)).toThrowError(
      new TypeError("subtract expects finite numbers")
    );
    expect(() => subtract(5, NaN)).toThrowError(
      new TypeError("subtract expects finite numbers")
    );
    expect(() => subtract(NaN, NaN)).toThrowError(TypeError);
  });

  it("throws TypeError for Infinity and -Infinity arguments", () => {
    expect(() => subtract(Infinity, 5)).toThrowError(
      new TypeError("subtract expects finite numbers")
    );
    expect(() => subtract(5, Infinity)).toThrowError(
      new TypeError("subtract expects finite numbers")
    );
    expect(() => subtract(-Infinity, 5)).toThrowError(
      new TypeError("subtract expects finite numbers")
    );
    expect(() => subtract(5, -Infinity)).toThrowError(
      new TypeError("subtract expects finite numbers")
    );
    expect(() => subtract(Infinity, Infinity)).toThrowError(
      new TypeError("subtract expects finite numbers")
    );
  });
});
