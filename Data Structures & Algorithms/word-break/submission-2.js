class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        let memo = {}
        function traverse(str) {
            if (!str) {
                return true;
            }
            if (memo[str] !== undefined) return memo[str]
            for (let word of wordDict) {
                if (str.startsWith(word) && traverse(str.substring(word.length))) {

                    return memo[str] = true
                }
            }
            return memo[str] = false
        }
        return traverse(s)
    }
}
