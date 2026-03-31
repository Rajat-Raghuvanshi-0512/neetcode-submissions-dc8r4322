class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    countSubstrings(s) {
        let ans = 0
        let n = s.length
        function expand(start, end) {
            while (start >= 0 && end < n) {
                if (s[start] == s[end]) {
                    ans++
                    start--
                    end++
                } else {
                    break;
                }
            }
        }
        for (let i = 0; i < n; i++) {
            expand(i, i) // For odd
            expand(i, i + 1) // For even
        }
        return ans;
    }
}
