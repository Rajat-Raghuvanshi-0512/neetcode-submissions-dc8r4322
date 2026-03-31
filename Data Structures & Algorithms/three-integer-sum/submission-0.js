let ans = []
class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    twoSum(curr, left, right, nums) {
        while (left < right) {
            let sum = nums[curr] + nums[left] + nums[right]
            if (sum === 0) {
                ans.push([nums[curr], nums[left], nums[right]])
                left++
                right--
                while (left < right && nums[left] === nums[left - 1]) left++
                while (left < right && nums[right] === nums[right + 1]) right--
            } else if (sum < 0) {
                left++
            } else {
                right--
            }
        }
    }
    threeSum(nums) {
        ans = []
        nums.sort((a, b) => a - b)
        let n = nums.length
        for (let i = 0; i < n - 2; i++) {
            if (i > 0 && nums[i] === nums[i - 1]) continue
            this.twoSum(i, i + 1, n - 1, nums)
        }
        return ans
    }
}
