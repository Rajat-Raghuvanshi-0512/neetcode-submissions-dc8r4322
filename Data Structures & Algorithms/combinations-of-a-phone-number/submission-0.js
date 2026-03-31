class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        let map = {
            "2": 'abc',
            "3": 'def',
            "4": 'ghi',
            "5": 'jkl',
            "6": 'mno',
            "7": 'pqrs',
            "8": 'tuv',
            "9": 'wxyz'
        }
        let ans = []

        if (!digits.length) return ans;
        function backtrack(start, str) {
            if (str.length == digits.length) {
                ans.push(str)
                return
            }
            let curr = map[digits[start]]
            for (let i = 0; i < curr.length; i++) {
                str += curr[i]
                backtrack(start + 1, str)
                str = str.substring(0, str.length - 1)
            }
        }

        backtrack(0, '')
        return ans;
    }
}
