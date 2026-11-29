import { describe, expect, it } from "vitest";
import { clamp } from "../src/clamp.js";

describe("clamp", () => {
  it("returns min when value is below min", () => {
    expect(clamp(1, 5, 10)).toBe(5);
    expect(clamp(-10, -5, 0)).toBe(-5);
  });

  it("returns max when value is above max", () => {
    expect(clamp(15, 5, 10)).toBe(10);
    expect(clamp(5, -5, 0)).toBe(0);
  });

  it("returns value when value is inside bounds", () => {
    expect(clamp(7, 5, 10)).toBe(7);
    expect(clamp(-2, -5, 0)).toBe(-2);
  });

  it("returns bound when value is equal to min or max", () => {
    expect(clamp(5, 5, 10)).toBe(5);
    expect(clamp(10, 5, 10)).toBe(10);
    expect(clamp(0, 0, 0)).toBe(0);
  });

  it("throws RangeError when min > max", () => {
    expect(() => clamp(5, 10, 5)).toThrow(RangeError);
    expect(() => clamp(0, 1, -1)).toThrow(RangeError);
  });
});
