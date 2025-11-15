function pair<A, B>(first: A, second: B) {
  return { first, second };
}

const result = pair<string, number>("Mahmud", 20);
console.log(result);

function getLength<T extends { length: number }>(value: T) {
  //T extends { length: number } মানে → value এমন টাইপ হতে হবে যার length আছে।
  return value.length;
}

console.log(getLength("Mahmud"));
console.log(getLength([1, 2, 3]));

// API Response Generic
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Suppose user type
interface User {
  id: string;
  name: string;
}

const userResponse: ApiResponse<User> = {
  success: true,
  message: "User fetched successfully",
  data: {
    id: "123",
    name: "Mahmud",
  },
};
