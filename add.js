function add(a, b) {
    if (a < 0 && b < 0) {
        throw new Error("cannot add negative numbers.");
    }
    return a + b;
}
// function subtract(a, b) {
//     return a - b;
//   }
module.exports= add;