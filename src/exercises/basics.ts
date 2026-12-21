// 18-12-2026

interface User {
  name: string;
  age: number;
}

// use &, because it's type
type Admin = User & { role: "admin" };

const admin: Admin = {
  name: "John",
  age: 27,
  role: "admin",
};

function firstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const nums = firstElement([1, 2, 3]);
const strs = firstElement(["a", "b"]);
const empty = firstElement<number>([]);

console.log(nums, strs, empty);
