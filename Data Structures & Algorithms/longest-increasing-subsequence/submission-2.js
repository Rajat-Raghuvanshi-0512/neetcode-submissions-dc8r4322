class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        let dp = Array.from({ length: nums.length }, () => Array(nums.length + 1).fill(-1))
        function traverse(start, j) {
            if (start == nums.length) return 0
            if (dp[start][j + 1] !== -1) return dp[start][j + 1]
            let skip = traverse(start + 1, j)
            let take = 0
            if (j == -1 || nums[start] > nums[j]) {
                take = 1 + traverse(start + 1, start)
            }
            return dp[start][j + 1] = Math.max(skip, take)
        }
        return traverse(0, -1)
    }
}
