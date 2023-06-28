const { isThree } = require("./source.js");

test("should return 3", () => {
  expect(isThree(3)).toBeTruthy();
});

// test("should return not 3", () => {
//   expect(isThree(6)).toBeFalsy();
// });
