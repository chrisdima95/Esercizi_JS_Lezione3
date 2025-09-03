function dividi(a, b) {
  return {
    risultato: Math.floor(a / b),
    resto: a % b
  };
}
console.log(dividi(7, 2));  // Stampa: { risultato: 3, resto: 1 }
