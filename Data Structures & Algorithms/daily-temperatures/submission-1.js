class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        let stack = []
        let n = temperatures.length
        let ans = new Array(n).fill(0)
        stack.push([temperatures[n - 1], n - 1])
        for (let i = n - 2; i >= 0; i--) {
            if (stack[stack.length - 1][0] > temperatures[i]) {
                ans[i] = stack[stack.length - 1][1] - i
            } else {
                while (stack.length && stack[stack.length - 1][0] <= temperatures[i]) {
                    stack.pop()
                }
                if (stack.length) {
                    ans[i] = stack[stack.length - 1][1] - i
                }
            }
            stack.push([temperatures[i], i])
        }
        return ans
    }
}
