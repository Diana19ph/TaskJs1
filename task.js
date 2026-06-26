const netice = (bal) => {
  if (bal >= 51) {
    return "kecdiniz";
  }
  return "kecmediniz";
};
console.log(netice(100));
