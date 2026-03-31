class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(arr) {
        let n = arr.length
        if (arr.length == 1) return arr[0]
        let dp = [arr[0], Math.max(arr[0], arr[1])]
        for (let i = 2; i < n; i++) {
            dp[i] = Math.max(dp[i - 1], arr[i] + dp[i - 2])
        }
        return Math.max(dp[n - 1], dp[n - 2])
    }
}
