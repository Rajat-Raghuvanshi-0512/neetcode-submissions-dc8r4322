class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        let n = s.length
        let max = ''
        function expand(start, end) {
            while (start >= 0 && end < n) {
                if (s[start] == s[end]) {
                    if (max.length < end - start + 1) {
                        max = s.substring(start, end + 1)
                    }
                    start--
                    end++
                } else {
                    break;
                }
            }
        }
        for (let i = 0; i < s.length; i++) {
            expand(i, i)
            expand(i, i + 1)
        }
        return max
    }
}
