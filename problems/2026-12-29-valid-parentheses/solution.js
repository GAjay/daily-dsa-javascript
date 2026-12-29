/**
 * @param {string} s
 * @returns {boolean}
 */
export function isValid(s) {
  const pairs = { ")": "(", "}": "{", "]": "[" };
  const stack = [];
  for (const c of s) {
    if (c === "(" || c === "{" || c === "[") stack.push(c);
    else if (stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}