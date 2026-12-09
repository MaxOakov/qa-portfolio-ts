console.log('task 1 -----------------------');

const slug = (name) => name.trim().toLowerCase().replaceAll(/\s+/g, '-');

console.log(slug('Sauce Labs Backpack'));                 // sauce-labs-backpack
console.log(slug('Sauce Labs Bolt T-Shirt'));             // sauce-labs-bolt-t-shirt
console.log(slug('Test.allTheThings() T-Shirt (Red)'));   // test.allthethings()-t-shirt-(red)
console.log(slug('Sauce  Labs'));   // sauce-labs
console.log(slug(' Backpack '));    // backpack


console.log('');
console.log('task 2 -----------------------');

function parsePrice(priceText) {
  // 1. Очистити рядок і покласти результат у змінну
  const price = parseFloat(priceText.replaceAll(' ', '').replaceAll(',', '').replace('$', ''));

  // 3. Якщо не число, кинути помилку (звичайний if)
  if (priceText === '' || Number.isNaN(price)) {
    throw new Error(`Invalid price: '${priceText}'`);
  }

  // 4. Повернути результат
  return price;
}

console.log(parsePrice('$29.99'));     // 29.99
console.log(parsePrice('  $9.99 '));   // 9.99
console.log(parsePrice('$1,299.00'));  // 1299

for (const bad of ['', 'abc']) {
  try {
    parsePrice(bad);
    console.log(`❌ BUG: no error for '${bad}'`);   // ❌ BUG: no error for '';
  } catch (e) {
    console.log('✅', e.message);
  }
}



console.log('');
console.log('task 3 -----------------------');

function stepName(action, item, qty) {
    return `${action} ${qty ?? 1} × '${item}'`;
}

console.log(stepName('Add', 'Backpack', 2));   // "Add 2 × 'Backpack'"
console.log(stepName('Add', 'Backpack'));      // "Add 1 × 'Backpack'"   ← qty не передано
console.log(stepName('Add', 'Backpack', 0));   // "Add 0 × 'Backpack'"   ← нуль теж валідний!
 


console.log('');
console.log('task 4 -----------------------');

function getWorkers(env) {
    if (env.WORKERS){ 
        const workers = Number(env.WORKERS, 10)
        if (!Number.isInteger(workers) || workers < 1) {
            throw new Error(`Invalid WORKERS: '${env.WORKERS}'`);
        }
        return workers;
    }
    if (env.CI === 'true') return 4;
    return undefined;
}
    
    

console.log(getWorkers({ CI: 'true' }));                 // 4
console.log(getWorkers({ CI: 'false' }));                // undefined
console.log(getWorkers({}));                             // undefined
console.log(getWorkers({ CI: 'true', WORKERS: '8' }));   // 8


for (const bad of [{ WORKERS: '0' }, { WORKERS: 'abc' }, { WORKERS: '-1' }, { WORKERS: '2.5' }]) {
  try {
    getWorkers(bad);
    console.log(`❌ BUG: no error for '${bad}'`);   // ❌ BUG: no error for '';
  } catch (e) {
    console.log('✅', e.message);
  }
}
