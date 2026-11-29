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
  it("subtracts positive numbers", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  it("handles negative numbers and zero", () => {
    expect(subtract(-2, -3)).toBe(1);
    expect(subtract(0, 0)).toBe(0);
    expect(subtract(5, 0)).toBe(5);
  });
});

