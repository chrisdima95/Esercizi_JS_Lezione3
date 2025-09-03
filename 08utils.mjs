export function calcolaMedia(arr) {
  let somma = arr.reduce((acc, val) => acc + val, 0);
  return somma / arr.length;
}
