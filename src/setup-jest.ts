import 'jest-preset-angular/setup-jest'; 

jest.mock('uuid', () => ({
  v4: () => 'TEST_ID',
}));