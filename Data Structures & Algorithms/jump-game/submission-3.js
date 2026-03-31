class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums) {
        let n = nums.length
        let target = n - 1
        for (let i = n - 2; i >= 0; i--) {
            if (target - i <= nums[i]) {
                target = i
            }
        }
        console.log(target)
        return target == 0 || nums[0] - target >= 0
    }
}
