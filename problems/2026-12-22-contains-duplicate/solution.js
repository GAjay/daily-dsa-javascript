/**
 * @param {number[]} nums
 * @returns {boolean}
 */
export function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}