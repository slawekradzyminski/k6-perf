// Remote jslib modules ship no types, so declare the functions used here.
declare module 'https://jslib.k6.io/k6-utils/*' {
  export function randomIntBetween(min: number, max: number): number;
}
