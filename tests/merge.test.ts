import { describe, expect, it } from "vitest";
import { merge } from "../src/merge.js";

describe("merge", () => {
  it("merges three interleaved collections in ascending order", () => {
    expect(merge([1, 4, 7], [9, 5, 2], [0, 3, 8])).toEqual([
      0, 1, 2, 3, 4, 5, 7, 8, 9,
    ]);
  });

  it("returns an empty array when every collection is empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("returns collection_1 as is when the others are empty", () => {
    expect(merge([0, 1, 2], [], [])).toEqual([0, 1, 2]);
  });

  it("reverses the descending collection_2 when the others are empty", () => {
    expect(merge([], [2, 1, 0], [])).toEqual([0, 1, 2]);
  });

  it("returns collection_3 as is when the others are empty", () => {
    expect(merge([], [], [0, 1, 2])).toEqual([0, 1, 2]);
  });

  it("keeps duplicates within and across collections", () => {
    expect(merge([0, 1, 1], [1, 1, 0], [0, 1, 2])).toEqual([
      0, 0, 0, 1, 1, 1, 1, 1, 2,
    ]);
  });

  it("handles collections of different lengths", () => {
    expect(merge([5], [10, 8, 6, 4, 2, 0], [1, 9])).toEqual([
      0, 1, 2, 4, 5, 6, 8, 9, 10,
    ]);
  });

  it("handles collections whose ranges do not overlap", () => {
    expect(merge([7, 8], [5, 4], [0, 1])).toEqual([0, 1, 4, 5, 7, 8]);
  });

  it("orders multi-digit numbers numerically", () => {
    expect(merge([2, 100], [30, 1], [10, 200])).toEqual([
      1, 2, 10, 30, 100, 200,
    ]);
  });

  it("does not modify its inputs", () => {
    const collection_1 = [1, 4];
    const collection_2 = [5, 2];
    const collection_3 = [0, 3];

    const result = merge(collection_1, collection_2, collection_3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5]);
    expect(collection_1).toEqual([1, 4]);
    expect(collection_2).toEqual([5, 2]);
    expect(collection_3).toEqual([0, 3]);
  });
});
