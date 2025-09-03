function somma(...numeri) {
  return numeri.reduce((accum, val) => accum + val, 0);
}
console.log(somma(2, 3, 5));  // Stampa: 10
