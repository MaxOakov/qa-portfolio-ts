/** Test data: fixed accounts from the demo apps + generated data via Faker. */
import { faker } from '@faker-js/faker';

export { faker };

export const UI_BASE_URL = 'https://www.saucedemo.com';
export const API_BASE_URL = 'https://dummyjson.com';

export const SAUCE_PASSWORD = 'secret_sauce';

export const SauceUsers = {
  STANDARD: 'standard_user',
  LOCKED_OUT: 'locked_out_user',
} as const;

export const ApiUsers = {
  VALID: { username: 'emilys', password: 'emilyspass' },
} as const;

export const Errors = {
  LOCKED_OUT: 'Epic sadface: Sorry, this user has been locked out.',
  WRONG_CREDENTIALS: 'Epic sadface: Username and password do not match any user in this service',
  USERNAME_REQUIRED: 'Epic sadface: Username is required',
  PASSWORD_REQUIRED: 'Epic sadface: Password is required',
  FIRST_NAME_REQUIRED: 'Error: First Name is required',
  LAST_NAME_REQUIRED: 'Error: Last Name is required',
  POSTAL_CODE_REQUIRED: 'Error: Postal Code is required',
} as const;

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function randomCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode(),
    ...overrides,
  };
}
