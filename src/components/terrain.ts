// The shader reads its arrays as vec4s; pack the 21 ridge heights four to one.
export function packRidge(values: number[]) {
  const packed = new Float32Array(24);
  packed.set(values);
  return packed;
}
