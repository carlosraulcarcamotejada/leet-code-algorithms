const romanToInteger = require("./roman-to-integer");

test("Roman To Integer Example 1", () => {
  expect(romanToInteger("III")).toEqual(3);
});

test("Roman To Integer Example 1", () => {
  expect(romanToInteger("MCMXCIV")).toEqual(1994);
});
