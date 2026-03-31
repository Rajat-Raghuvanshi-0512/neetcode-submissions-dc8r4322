class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */


    rob(nums) {
        let n = nums.length
        if (n == 1) return nums[0]
        if (n == 2) return Math.max(nums[0], nums[1])
        let dp = [nums[0], Math.max(nums[0], nums[1])]
        for (let i = 2; i < n - 1; i++) {
            dp[i] = Math.max(dp[i - 1], nums[i] + dp[i - 2])
        }
        let possibleMax = Math.max(dp[n - 2], dp[n - 3])

        let dp1 = [0, nums[1], Math.max(nums[1], nums[2])]
        for (let i = 3; i < n; i++) {
            dp1[i] = Math.max(dp1[i - 1], nums[i] + dp1[i - 2])
        }
        let anotherMax = Math.max(dp1[n - 1], dp1[n - 2])
        return Math.max(possibleMax, anotherMax)
    }
}
