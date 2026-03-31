class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let map = {
            '(': 1,
            '[': 2,
            '{': 3,
            ')': -1,
            ']': -2,
            '}': -3
        }
        let stack = []
        for (let i = 0; i < s.length; i++) {
            if (map[s[i]] > 0) {
                stack.push(s[i])
            } else {
                if (!stack.length) return false;
                let top = stack.pop()
                if (map[top] + map[s[i]] != 0) {
                    return false
                }
            }
        }
        return !stack.length
    }
}
