// makeData.ts

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  state: string;
};

export const usStates = [
  "California",
  "Texas",
  "New York",
  "Florida",
  "Illinois",
];

export const fakeData: User[] = Array.from({ length: 25 }, (_, i) => ({
  id: `${i + 1}`,
  firstName: `firstName ${i + 1}`,
  lastName: `lastName ${i + 1}`,
  email: `user${i + 1}@example.com`,
  state: usStates[i % usStates.length],
}));
