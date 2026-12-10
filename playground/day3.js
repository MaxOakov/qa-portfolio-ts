console.log('Task 1 ------------------------');


const Errors = {
  LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
  USERNAME_REQUIRED: 'Epic sadface: Username is required',
  PASSWORD_REQUIRED: 'Epic sadface: Password is required',
};

console.log(Errors.USERNAME_REQUIRED) // 'Epic sadface: Username is required'
const key = 'PASSWORD_REQUIRED'
console.log(Errors[key]) // 'Epic sadface: Password is required'

const pairs = Object.entries(Errors);
for(const [key, message] of pairs) {
  console.log(`${key}: ${message}`)
}



console.log('')
console.log('Task 2 ------------------------')

const response = {
  products: [{ id: 1, title: 'iPhone 9', price: 549 }, { id: 2, title: 'iPhone X', price: 899 }],
  total: 194,
  skip: 0,
  limit: 30,
};

const { products, total } = response;
const { total: count } = response;
const { page = 1} = response;
const { products: [{ id: firstId, title: firstTitle }] } = response;

console.log({products, total }); // [{ id: 1, title: 'iPhone 9', price: 549 }, { id: 2, title: 'iPhone X', price: 899 }]
console.log({count}); // 194
console.log({page}); // 1
console.log({firstId, firstTitle});




console.log('')
console.log('Task 3 ------------------------')

function makeCustomer(overrides = {}) {
  return {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
    ...overrides,
  };
}

function makeCustomerBroken(overrides = {}) {
  return {
    ...overrides,
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345',
  };
}

console.log(makeCustomer()); // { firstName: 'John', lastName: 'Doe', postalCode: '12345' }
console.log(makeCustomer({ firstName: '' })); // { firstName: '', lastName: 'Doe', postalCode: '12345' }
console.log(makeCustomer({ postalCode: '999' })); // { firstName: 'John', lastName: 'Doe', postalCode: '999' }
console.log('broken version:');
console.log(makeCustomerBroken({ firstName: '', postalCode: '999' })); // { firstName: 'John', lastName: 'Doe', postalCode: '12345' }


console.log('')
console.log('Task 4 ------------------------')

const user = { username: 'max', password: 'secret', role: 'qa' };

function withoutPassword(user) {
    const { password, ...safeUser } = user;
    return safeUser;
}

console.log(withoutPassword(user)); // { username: 'max', role: 'qa' }
console.log(user); // { username: 'max', password: 'secret', role: 'qa' }


console.log('')
console.log('Task 5 ------------------------')

const config = { workers: 4, use: { baseURL: 'https://prod.example.com' } };

// const stagingConfig = { ...config }
// stagingConfig.use.baseURL = 'staging';

// console.log(stagingConfig.use.baseURL); // 'staging'
// console.log(config.use.baseURL); // also 'staging' because the nested object is shared between the two configs

// const correctStagingConfig = structuredClone(config);
// correctStagingConfig.use.baseURL = 'staging';

const correctStagingConfig = { ...config, use: { ...config.use, baseURL: 'staging' } };



console.log('Correct staging config:'); // 'staging'
console.log(correctStagingConfig.use.baseURL); 
console.log(config.use.baseURL); 



console.log('')
console.log('Task 6 ------------------------')

// const toSummary = ({ name, price }) => { name, isCheap: price < 20 }; //SyntaxError: Unexpected token ':'
const toSummary = ({ name, price }) => ({ name, isCheap: price < 20 });

console.log(toSummary({ name: 'iPhone 9', price: 549 })); // { name: 'iPhone 9', isCheap: false }
