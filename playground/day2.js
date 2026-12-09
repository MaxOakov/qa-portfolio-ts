const products = [
  { name: 'Sauce Labs Backpack', price: 29.99 },
  { name: 'Sauce Labs Bike Light', price: 9.99 },
  { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
  { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
  { name: 'Sauce Labs Onesie', price: 7.99 },
  { name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99 },
];

console.log('task 1 -----------------------');

const names = products.map(p => p.name);
const prices = products.map(p => p.price);

console.log(names.join(', '));   // "Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red)"
console.log(prices.join(', '));   // "29.99, 9.99, 15.99, 49.99, 7.99, 15.99"


console.log('');
console.log('task 2 -----------------------');

console.log(products.filter(p =>p.price < 20).map(p => p.name).join(', ')); // "Sauce Labs Backpack, Sauce Labs Fleece Jacket"


console.log('');
console.log('task 3 (find + ?. + ??).  getPrice(name) -----------------------');

function getPrice(name){
    const product = products.find(p => p.name === name);
    return product?.price ?? null;
}
console.log(getPrice('Sauce Labs Onesie')); // 7.99
console.log(getPrice('Unknown Hat')); // null


console.log('');
console.log('task 4 (every / some)  -----------------------');

console.log('All prices > 0: ' + products.every(p => p.price > 0));
console.log('Some prices > 40: ' + products.some(p => p.price > 40));
console.log('All names starts with "Sauce Labs": ' + products.every(p => p.name.startsWith('Sauce Labs')));


console.log('');
console.log('task 5 (sort)  -----------------------');

function sortByPrice(products, ascending = true) {
    const sorted = [...products].sort((a, b) => a.price - b.price);
    return ascending ? sorted : sorted.reverse();
}

console.log(products[0].name)
console.log('Sort by price (ascending): ' + sortByPrice(products, true).map(p => p.name).join(', '));
console.log('Sort by price (descending): ' + sortByPrice(products, false).map(p => p.name).join(', '));
console.log(products[0].name)
console.log([10, 9, 1, 100].sort() + ': method sort() change integers into stringsq and compare by character, so 10<9 because 1<9 ')


console.log('');
console.log('task 6  isSortedAsc(arr) -----------------------');

// function isSortedAsc(arr) {
//     const sorted = [...arr].sort((a, b) => a - b);
//     return arr.join(',') === sorted.join(',');
// }

function isSortedAsc(arr) {
    return arr.every((value, index) => index === 0 || arr[index - 1] <= value);
}

console.log(isSortedAsc([1, 2, 2, 5]));   // true
console.log(isSortedAsc([1, 5, 2]));      // false
console.log(isSortedAsc([]));             // true


console.log('');
console.log('task 7  (reduce) -----------------------');

const Cart = [
  { name: 'Sauce Labs Backpack', price: 29.99, quantity: 1 },
  { name: 'Sauce Labs Bike Light', price: 9.99, quantity: 2 }
];

function calculateTotal(cart) {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}
const total = calculateTotal(Cart);
console.log(total);
console.log(`Total cart value: $${total.toFixed(2)}`);
console.log(0.1 + 0.2)
