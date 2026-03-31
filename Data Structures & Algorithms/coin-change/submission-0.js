class Solution {
    coinChange(coins, amount) {
        let dp = []
        function traverse(remAmount) {
            if (remAmount < 0) return -1;
            if (remAmount == 0) {
                return 0
            }
            if (dp[remAmount]) return dp[remAmount]
            let count = 0
            let min = Infinity
            for (let i = 0; i < coins.length; i++) {
                let amt = traverse(remAmount - coins[i])
                if (amt != -1) {
                    count = amt + 1
                    min = Math.min(min, count)
                }
            }
            return dp[remAmount] = min == Infinity ? -1 : min;
        }
        return traverse(amount)
    }
}
