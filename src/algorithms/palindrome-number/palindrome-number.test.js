const palindromeNumber = require("./palindrome-number");

test("Palindrome Number Example 1", () => {
  expect(palindromeNumber(121)).toEqual(true);
});

test("Palindrome Number Example 2", () => {
  expect(palindromeNumber(-121)).toEqual(false);
});
