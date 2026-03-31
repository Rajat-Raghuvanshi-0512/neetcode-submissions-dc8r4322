class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        let dp = Array.from({ length: nums.length }, () => Array(nums.length + 1).fill(-1))
        function traverse(start, prev) {
            if (start == nums.length) return 0
            if (dp[start][prev + 1] !== -1) return dp[start][prev + 1]
            let skip = traverse(start + 1, prev)
            let take = 0
            if (prev == -1 || nums[start] > nums[prev]) {
                take = 1 + traverse(start + 1, start)
            }
            return dp[start][prev + 1] = Math.max(skip, take)
        }
        return traverse(0, -1)
    }
}
