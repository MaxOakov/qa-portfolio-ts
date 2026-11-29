console.log(1,  '5' === 5);
console.log(2,  '5' == 5);
console.log(3,  null ?? 'default');
console.log(4,  0 ?? 'default');
console.log(5,  0 || 'default');
console.log(6,  '' ?? 'default');
console.log(7,  !!'0');
console.log(8,  !!'');
console.log(9,  Number(''));
console.log(10, Number.parseFloat('12.5kg'));
console.log(11, 'a b c'.replace(' ', '_'));
const o = {};
console.log(12, o.user?.name);
try { console.log(13, o.user.name); } catch (e) { console.log(13, 'ERROR:', e.message); }
console.log(14, `Total: ${2 + 3}`);
console.log(15, NaN === NaN);