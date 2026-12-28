export function merge(
  collection_1: readonly number[],
  collection_2: readonly number[],
  collection_3: readonly number[],
): number[] {
  const total =
    collection_1.length + collection_2.length + collection_3.length;
  const result: number[] = [];

  let i = 0;
  let j = collection_2.length - 1; 
  let k = 0;

  while (result.length < total) {
    const a = collection_1[i] ?? Infinity;
    const b = collection_2[j] ?? Infinity;
    const c = collection_3[k] ?? Infinity;

    if (a <= b && a <= c) {
      result.push(a);
      i++;
    } else if (b <= c) {
      result.push(b);
      j--;
    } else {
      result.push(c);
      k++;
    }
  }

  return result;
}
