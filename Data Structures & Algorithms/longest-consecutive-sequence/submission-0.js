class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if (nums.length <= 1) {
            return nums.length
        }
        let arr = nums.sort((a, b) => a - b)
        let max = 0
        let currMax = 0
        for (let i = 1; i < arr.length; i++) {
            // skip duplicates
            if (arr[i] == arr[i - 1]) {
                continue
            }
            if (arr[i] - arr[i - 1] == 1) {
                currMax++
            } else {
                currMax = 0
            }
            max = Math.max(currMax, max)
        }
        return max + 1
    }
}
