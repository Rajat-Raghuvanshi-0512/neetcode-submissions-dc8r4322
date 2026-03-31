class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        let ans = []
        function backtrack(start, end, str) {
            if (str.length == 2 * n) {
                ans.push(str)
                return;
            }
            // add '(' if we still can
            if (start < n) {
                backtrack(start + 1, end, str + "(");
            }

            // add ')' only if valid
            if (end < start) {
                backtrack(start, end + 1, str + ")");
            }

        }
        backtrack(0, 0, '')
        return ans;
    }
}
