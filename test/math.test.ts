import { describe, expect, it } from "vitest";
import { add, multiply } from "../src/math.js";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("handles negatives and zero", () => {
    expect(add(-2, 2)).toBe(0);
    expect(add(0, 0)).toBe(0);
  });
});

describe("multiply", () => {
  it("multiplies positive numbers correctly", () => {
    expect(multiply(2, 3)).toBe(6);
    expect(multiply(4, 5)).toBe(20);
  });

  it("multiplies involving negative numbers correctly", () => {
    expect(multiply(-2, 3)).toBe(-6);
    expect(multiply(2, -3)).toBe(-6);
    expect(multiply(-2, -3)).toBe(6);
  });

  it("multiplies involving zero correctly", () => {
    expect(multiply(5, 0)).toBe(0);
    expect(multiply(0, 5)).toBe(0);
    expect(multiply(0, 0)).toBe(0);
  });
});

