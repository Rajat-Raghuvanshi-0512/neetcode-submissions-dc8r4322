class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let leftMaxArr = new Array(height.length).fill(0)
        let rightMaxArr = new Array(height.length).fill(0)
        let sumArr = new Array(height.length).fill(0)
        for (let i = 1; i < height.length; i++) {
            leftMaxArr[i] = Math.max(height[i], height[i - 1], leftMaxArr[i - 1])
        }
        for (let i = height.length - 2; i >= 0; i--) {
            rightMaxArr[i] = Math.max(height[i], height[i + 1], rightMaxArr[i + 1])
        }
        for (let i = 0; i < height.length; i++) {
            sumArr[i] = height[i] > Math.min(leftMaxArr[i], rightMaxArr[i]) ? 0: Math.abs(height[i] - Math.min(leftMaxArr[i], rightMaxArr[i]))
        }
        let final = sumArr.reduce((prev, curr) => {
            return prev + curr
        }, 0)
        return final
    }
}
