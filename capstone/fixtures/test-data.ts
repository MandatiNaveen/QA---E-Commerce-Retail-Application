// Single source of truth — import from here, never hardcode in test files

export const BASE_URL = 'https://practice.hackthestack.in';

export const TEST_USER = {
  email:    'student@test.com',
  password: 'Test@1234',
  name:     'Test Student',
};
export const INVALID_USER = {
  email:    'invalid@test.com',
  password: 'Invalid@123',
};

export const NEW_USER = {
  email:    'newuser@test.com',
  password: 'NewPass@123',
  name:     'New User',
};
